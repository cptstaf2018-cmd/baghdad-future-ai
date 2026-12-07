import { authenticateCompany } from '../../_company.js';
import { readProjects } from '../../_content.js';

const APP = 'bfai-site';

function send(res, status, body) {
  res.setHeader('Cache-Control', 'no-store');
  res.status(status).json(body);
}

const routes = {
  /** Public uptime check. */
  health: { scope: null, run: async () => ({ ok: true, app: process.env.COMPANY_APP_ID || APP, version: process.env.VERCEL_GIT_COMMIT_SHA?.slice(0, 7) ?? null, time: new Date().toISOString() }) },
  /** Whether the project list in Blob can be read. */
  status: {
    scope: 'status:read',
    run: async () => {
      let content = 'up';
      try { await readProjects(); } catch { content = 'down'; }
      return { content, version: process.env.VERCEL_GIT_COMMIT_SHA?.slice(0, 7) ?? null };
    },
  },
  /** The public portfolio, as shown on the site. */
  projects: {
    scope: 'stats:read',
    run: async () => {
      const projects = await readProjects();
      return {
        total: projects.length,
        visible: projects.filter((p) => !p.hidden).length,
        items: projects.map((p) => ({ nameEn: p.nameEn, nameAr: p.nameAr, href: p.href, category: p.catEn, hidden: Boolean(p.hidden) })),
      };
    },
  },
};

export default async function handler(req, res) {
  const route = routes[req.query.route];
  if (!route) return send(res, 404, { ok: false, error: { code: 'not_found', message: 'Unknown endpoint.' } });
  if (req.method !== 'GET') return send(res, 405, { ok: false, error: { code: 'method_not_allowed', message: 'GET only.' } });

  if (!route.scope) return send(res, 200, await route.run());
  const auth = authenticateCompany(req.headers.authorization, route.scope);
  if (!auth.keyId) return send(res, auth.status, { ok: false, error: { code: auth.code, message: auth.message } });

  try {
    console.info('[company-api] call', { keyId: auth.keyId, route: req.query.route });
    return send(res, 200, { ok: true, data: await route.run() });
  } catch (error) {
    console.error('[company-api] failed', { keyId: auth.keyId, error });
    return send(res, 500, { ok: false, error: { code: 'internal', message: 'The request could not be completed.' } });
  }
}
