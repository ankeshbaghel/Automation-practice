import { expect } from "@playwright/test";
import { APIClient } from "../../api/apiClient";
import { test } from "../../fixtures/baseTest";

test('Multiple API Calls', async () => {
  const api = new APIClient();
  await api.init('https://reqres.in')

  const [res1, res2] = await Promise.all([
    api.get('/api/users?page=1'),
    api.get('/api/users?page=2')
  ]);

  console.log('Status1:', res1.status());
  console.log('Status2:', res2.status());

  console.log(await res1.text());

  expect(res1.status()).toBe(200);  
  expect(res2.status()).toBe(200);

  await api.dispose();
}); 