import assert from 'node:assert/strict';

const baseUrl = 'http://localhost:5000';
const title = `Smoke test ${Date.now()}`;
let bugId;
let deleted = false;

async function request(path, options = {}) {
  const response = await fetch(`${baseUrl}${path}`, options);
  const contentType = response.headers.get('content-type') || '';
  const body = contentType.includes('application/json')
    ? await response.json()
    : await response.text();

  if (!response.ok) {
    throw new Error(
      `${options.method || 'GET'} ${path} returned ${response.status}: ${
        typeof body === 'string' ? body : JSON.stringify(body)
      }`
    );
  }

  return { response, body };
}

async function run() {
  const { body: bugs } = await request('/api/bugs');
  assert.ok(Array.isArray(bugs.items), 'GET /api/bugs should return an items array');
  console.log('PASS GET /api/bugs');

  const { response: createResponse, body: created } = await request('/api/bugs', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      title,
      stack: 'Smoke test',
      errorSignature: `Smoke test ${Date.now()}`,
      rootCause: 'Created by the API smoke test',
      fixSummary: 'Deleted by the API smoke test',
    }),
  });
  assert.equal(createResponse.status, 201);
  assert.ok(created._id, 'POST /api/bugs should return the created record ID');
  bugId = created._id;
  console.log('PASS POST /api/bugs');

  const { body: hit } = await request(`/api/bugs/${bugId}/hit`, { method: 'POST' });
  assert.equal(hit.hitCount, created.hitCount + 1, 'Hit count should increment by one');
  console.log('PASS POST /api/bugs/:id/hit');

  const updatedTitle = `${title} updated`;
  const { body: updated } = await request(`/api/bugs/${bugId}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ title: updatedTitle }),
  });
  assert.equal(updated.title, updatedTitle, 'PATCH should update the title');
  console.log('PASS PATCH /api/bugs/:id');

  const { response: deleteResponse } = await request(`/api/bugs/${bugId}`, {
    method: 'DELETE',
  });
  assert.equal(deleteResponse.status, 204);
  deleted = true;
  console.log('PASS DELETE /api/bugs/:id');
}

try {
  await run();
} finally {
  if (bugId && !deleted) {
    const response = await fetch(`${baseUrl}/api/bugs/${bugId}`, { method: 'DELETE' });
    if (!response.ok && response.status !== 404) {
      throw new Error(`Failed to clean up smoke-test record: DELETE returned ${response.status}`);
    }
    console.log('Cleaned up smoke-test record');
  }
}
