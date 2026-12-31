import { expect, test } from '@playwright/test'

test('画面からDBまでつながる', async ({ page }) => {
  await page.goto('/')

  await expect(page.getByRole('heading', { name: '旅行アプリ' })).toBeVisible()
  await expect(page.getByText('API: ok')).toBeVisible()
})