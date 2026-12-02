import 'dotenv/config';
import express, { type Request, type Response } from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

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

const PRODUCTION_WEBHOOK_URL = resolveWebhookUrl(
  process.env.N8N_WEBHOOK_PROD_URL,
  DEFAULT_PROD_WEBHOOK
);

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

async function startServer() {
  const app = express();
  const PORT = Number(process.env.PORT) || 3000;
  const isProd = process.env.NODE_ENV === 'production';

  app.use(express.json({ limit: '64kb' }));

  // Proxy endpoint for n8n Chat Assistant Production Webhook (POST + Respond to Webhook)
  app.post('/api/chat', async (req: Request, res: Response) => {
    const body = req.body as Record<string, unknown> | undefined;
    const rawMessage = typeof body?.message === 'string' ? body.message.trim() : '';
    const rawSessionId =
      typeof body?.sessionId === 'string' ? body.sessionId.trim() : '';

    if (!rawMessage) {
      res.status(400).json({
        error: 'Pesan tidak boleh kosong.',
      });
      return;
    }

    if (rawMessage.length > 4000) {
      res.status(400).json({
        error: 'Pesan terlalu panjang (maksimal 4.000 karakter).',
      });
      return;
    }

    const safeSessionId = /^[a-zA-Z0-9_-]{4,120}$/.test(rawSessionId)
      ? rawSessionId
      : 'bumilestari-web-session';

    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 30000);

      const upstreamRes = await fetch(PRODUCTION_WEBHOOK_URL, {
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

        res.status(upstreamRes.status >= 400 && upstreamRes.status < 600 ? upstreamRes.status : 502).json({
          error: upstreamHint,
          statusCode: upstreamRes.status,
        });
        return;
      }

      const reply =
        extractReplyFromPayload(parsedBody) ??
        (rawText.trim().length > 0
          ? rawText.trim()
          : 'Pesan Anda sudah diterima, namun belum ada teks balasan yang tersedia.');

      res.json({
        reply,
        timestamp: new Date().toISOString(),
      });
    } catch (err) {
      const isAbort = err instanceof Error && err.name === 'AbortError';
      res.status(isAbort ? 504 : 502).json({
        error: isAbort
          ? 'Permintaan melebihi batas waktu tunggu. Silakan coba kirim ulang pesan Anda.'
          : 'Tidak dapat terhubung ke layanan asisten saat ini. Periksa koneksi internet Anda lalu coba lagi.',
      });
    }
  });

  if (!isProd) {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      const indexFile = path.join(distPath, 'index.html');
      if (fs.existsSync(indexFile)) {
        res.sendFile(indexFile);
      } else {
        res.status(404).send('Not found');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`BumiLestari server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
