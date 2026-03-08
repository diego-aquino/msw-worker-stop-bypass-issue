import { expect, it } from 'vitest';
import { setupWorker } from 'msw/browser';
import { http, HttpResponse } from 'msw';

const baseURL = 'http://localhost:3000';

const worker = setupWorker(
  http.get(`${baseURL}/users`, () => {
    return HttpResponse.json([]);
  }),
);

// Repeat test to make it more likely to identify flakyness.
for (let testNumber = 1; testNumber <= 100; testNumber++) {
  it(`bypasses requests made after the worker was stopped (test ${testNumber})`, async () => {
    await worker.start({ quiet: true });

    let response = await fetch(`${baseURL}/users`);
    expect(response.status).toBe(200);
    expect(await response.json()).toEqual([]);

    worker.stop();

    // This expect sometimes passes, sometimes fails.
    await expect(async () => {
      await fetch(`${baseURL}/users`);
    }).rejects.toThrowError(TypeError);
  });
}
