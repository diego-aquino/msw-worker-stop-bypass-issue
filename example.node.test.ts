import { expect, it } from 'vitest';
import { setupServer } from 'msw/node';
import { http, HttpResponse } from 'msw';

const baseURL = 'http://localhost:3000';

const server = setupServer(
  http.get(`${baseURL}/users`, () => {
    return HttpResponse.json([]);
  }),
);

it('bypasses requests made after the server was stopped', async () => {
  server.listen();

  let response = await fetch(`${baseURL}/users`);
  expect(response.status).toBe(200);
  expect(await response.json()).toEqual([]);

  server.close();

  // This expect always passes.
  await expect(async () => {
    await fetch(`${baseURL}/users`);
  }).rejects.toThrowError(TypeError);
});
