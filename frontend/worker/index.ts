export interface Env {
  ASSETS: Fetcher;
  DB: D1Database;
}

// Initialize database schema
async function initDatabase(db: D1Database) {
  await db.prepare(`
    CREATE TABLE IF NOT EXISTS settings (
      key TEXT PRIMARY KEY,
      value TEXT NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `).run();
}

// Get all settings
async function getAllSettings(db: D1Database) {
  const result = await db.prepare('SELECT key, value FROM settings').all();
  const settings: Record<string, string> = {};
  for (const row of result.results) {
    settings[row.key as string] = row.value as string;
  }
  return settings;
}

// Get a single setting
async function getSetting(db: D1Database, key: string) {
  const result = await db.prepare('SELECT value FROM settings WHERE key = ?')
    .bind(key)
    .first();
  return result?.value as string | null;
}

// Set a setting
async function setSetting(db: D1Database, key: string, value: string) {
  await db.prepare(`
    INSERT INTO settings (key, value, updated_at)
    VALUES (?, ?, CURRENT_TIMESTAMP)
    ON CONFLICT(key) DO UPDATE SET
      value = excluded.value,
      updated_at = CURRENT_TIMESTAMP
  `).bind(key, value).run();
}

// Delete a setting
async function deleteSetting(db: D1Database, key: string) {
  await db.prepare('DELETE FROM settings WHERE key = ?').bind(key).run();
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    // Handle API routes
    if (url.pathname.startsWith("/api/")) {
      // Initialize database on first request
      await initDatabase(env.DB);

      const path = url.pathname.replace('/api/', '');

      try {
        // GET /api/settings - Get all settings
        if (path === 'settings' && request.method === 'GET') {
          const settings = await getAllSettings(env.DB);
          return Response.json(settings);
        }

        // GET /api/settings/:key - Get a specific setting
        if (path.startsWith('settings/') && request.method === 'GET') {
          const key = path.replace('settings/', '');
          const value = await getSetting(env.DB, key);
          if (value === null) {
            return new Response(JSON.stringify({ error: 'Setting not found' }), {
              status: 404,
              headers: { 'Content-Type': 'application/json' }
            });
          }
          return Response.json({ key, value });
        }

        // POST /api/settings - Create/update a setting
        if (path === 'settings' && request.method === 'POST') {
          const body = await request.json() as { key: string; value: string };
          if (!body.key || body.value === undefined) {
            return new Response(JSON.stringify({ error: 'Key and value are required' }), {
              status: 400,
              headers: { 'Content-Type': 'application/json' }
            });
          }
          await setSetting(env.DB, body.key, body.value);
          return Response.json({ success: true, key: body.key });
        }

        // PUT /api/settings/:key - Update a specific setting
        if (path.startsWith('settings/') && request.method === 'PUT') {
          const key = path.replace('settings/', '');
          const body = await request.json() as { value: string };
          if (body.value === undefined) {
            return new Response(JSON.stringify({ error: 'Value is required' }), {
              status: 400,
              headers: { 'Content-Type': 'application/json' }
            });
          }
          await setSetting(env.DB, key, body.value);
          return Response.json({ success: true, key });
        }

        // DELETE /api/settings/:key - Delete a setting
        if (path.startsWith('settings/') && request.method === 'DELETE') {
          const key = path.replace('settings/', '');
          await deleteSetting(env.DB, key);
          return Response.json({ success: true, key });
        }

        // Unknown API route
        return new Response(JSON.stringify({ error: 'Not found' }), {
          status: 404,
          headers: { 'Content-Type': 'application/json' }
        });
      } catch (error) {
        console.error('API Error:', error);
        return new Response(JSON.stringify({ error: 'Internal server error' }), {
          status: 500,
          headers: { 'Content-Type': 'application/json' }
        });
      }
    }

    // Serve static assets for non-API routes
    return env.ASSETS.fetch(request);
  },
} satisfies ExportedHandler<Env>;
