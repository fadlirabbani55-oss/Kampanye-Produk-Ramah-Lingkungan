const DEFAULT_PROD_WEBHOOK =
  'https://automation-n8n.ayt7rd.easypanel.host/webhook/4dd06f97-441b-4523-976a-52ceda1c6e02';

function isBlockedHost(hostname: string): boolean {
  const lower = hostname.toLowerCase();
  return (
    lower === 'localhost' ||
    lower === '::1' ||
    lower.endsWith('.local') ||
    /^127\./.test(lower) ||
    /^10\./.test(lower) ||
    /^192\.168\./.test(lower) ||
    /^169\.254\./.test(lower) ||
    /^172\.(1[6-9]|2\d|3[01])\./.test(lower)
  );
}

function resolveWebhookUrl(envValue: string | undefined, fallback: string): string {
  const candidate = (envValue ?? '').trim();
  if (!candidate) return fallback;
  try {
    const parsed = new URL(candidate);
    if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') {
      return fallback;
    }
    if (isBlockedHost(parsed.hostname)) {
      return fallback;
    }
    return parsed.toString();
  } catch {
    return fallback;
  }
}

function extractReplyFromPayload(payload: unknown): string | null {
  if (typeof payload === 'string') {
    const trimmed = payload.trim();
    return trimmed.length > 0 ? trimmed : null;
  }

  if (Array.isArray(payload)) {
    for (const item of payload) {
      const extracted = extractReplyFromPayload(item);
      if (extracted) return extracted;
    }
    return null;
  }

  if (payload && typeof payload === 'object') {
    const record = payload as Record<string, unknown>;
    const priorityKeys = [
      'output',
      'reply',
      'response',
      'message',
      'text',
      'answer',
      'content',
      'result',
    ];

    for (const key of priorityKeys) {
      if (key in record) {
        const extracted = extractReplyFromPayload(record[key]);
        if (extracted) return extracted;
      }
    }

    if ('json' in record) {
      const extracted = extractReplyFromPayload(record.json);
      if (extracted) return extracted;
    }

    if ('data' in record) {
      const extracted = extractReplyFromPayload(record.data);
      if (extracted) return extracted;
    }
  }

  return null;
}

export async function POST(request: Request): Promise<Response> {
  const envUrl =
    typeof process !== 'undefined' ? process.env.N8N_WEBHOOK_PROD_URL : undefined;
  const targetUrl = resolveWebhookUrl(envUrl, DEFAULT_PROD_WEBHOOK);

  let body: Record<string, unknown> | null = null;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return Response.json(
      { error: 'Format permintaan tidak valid.' },
      { status: 400 }
    );
  }

  const rawMessage =
    typeof body?.message === 'string' ? body.message.trim() : '';
  const rawSessionId =
    typeof body?.sessionId === 'string' ? body.sessionId.trim() : '';

  if (!rawMessage) {
    return Response.json(
      { error: 'Pesan tidak boleh kosong.' },
      { status: 400 }
    );
  }

  if (rawMessage.length > 4000) {
    return Response.json(
      { error: 'Pesan terlalu panjang (maksimal 4.000 karakter).' },
      { status: 400 }
    );
  }

  const safeSessionId = /^[a-zA-Z0-9_-]{4,120}$/.test(rawSessionId)
    ? rawSessionId
    : 'bumilestari-web-session';

  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 30000);

    const upstreamRes = await fetch(targetUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json, text/plain, */*',
      },
      body: JSON.stringify({
        chatInput: rawMessage,
        message: rawMessage,
        sessionId: safeSessionId,
        source: 'BumiLestari',
        timestamp: new Date().toISOString(),
      }),
      signal: controller.signal,
    });

    clearTimeout(timeoutId);

    const rawText = await upstreamRes.text();
    let parsedBody: unknown = null;

    if (rawText) {
      try {
        parsedBody = JSON.parse(rawText);
      } catch {
        parsedBody = rawText;
      }
    }

    if (!upstreamRes.ok) {
      const upstreamHint =
        upstreamRes.status === 404
          ? 'Layanan asisten sedang tidak tersedia saat ini. Mohon coba beberapa saat lagi.'
          : `Layanan asisten mengalami kendala sementara (kode ${upstreamRes.status}).`;

      return Response.json(
        { error: upstreamHint, statusCode: upstreamRes.status },
        {
          status:
            upstreamRes.status >= 400 && upstreamRes.status < 600
              ? upstreamRes.status
              : 502,
        }
      );
    }

    const reply =
      extractReplyFromPayload(parsedBody) ??
      (rawText.trim().length > 0
        ? rawText.trim()
        : 'Pesan Anda sudah diterima, namun belum ada teks balasan yang tersedia.');

    return Response.json({
      reply,
      timestamp: new Date().toISOString(),
    });
  } catch (err) {
    const isAbort = err instanceof Error && err.name === 'AbortError';
    return Response.json(
      {
        error: isAbort
          ? 'Permintaan melebihi batas waktu tunggu. Silakan coba kirim ulang pesan Anda.'
          : 'Tidak dapat terhubung ke layanan asisten saat ini. Periksa koneksi internet Anda lalu coba lagi.',
      },
      { status: isAbort ? 504 : 502 }
    );
  }
}
