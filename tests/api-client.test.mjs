import assert from 'node:assert/strict';
import test from 'node:test';
import { apiUrl } from '../src/lib/api-client.ts';

test('select the public API only on production domains unless explicitly configured', (t) => {
  const previous = process.env.NEXT_PUBLIC_API_URL;
  t.after(() => {
    delete globalThis.window;
    if (previous === undefined) delete process.env.NEXT_PUBLIC_API_URL;
    else process.env.NEXT_PUBLIC_API_URL = previous;
  });
  delete process.env.NEXT_PUBLIC_API_URL;
  const local = 'http://localhost:8000/api/v1/';
  assert.equal(apiUrl('api/v1/'), local);
  for (const hostname of ['localhost', 'preview.mendyr.app', 'mendyr.app.example.org']) {
    globalThis.window = { location: { hostname } };
    assert.equal(apiUrl('/api/v1/'), local);
  }
  for (const hostname of ['mendyr.app', 'www.mendyr.app']) {
    globalThis.window = { location: { hostname } };
    assert.equal(apiUrl('/api/v1/'), 'https://mendyr-backend-v1.fastapicloud.dev/api/v1/');
  }
  process.env.NEXT_PUBLIC_API_URL = ' https://api.example.org/// ';
  assert.equal(apiUrl('api/v1/'), 'https://api.example.org/api/v1/');
});
