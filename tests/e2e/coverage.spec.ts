import { expect, test } from '@playwright/test';
import { captureStep } from '@uilo/test-utils/playwright';

test('桌面 · 覆盖：CSS 主题与元数据', async ({ page }, testInfo) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));

  await page.goto('/');
  await expect(page.locator('#lab-title')).toBeVisible();
  await captureStep(page, testInfo, '01-entry', { selector: '#lab-title', kind: 'focus' });

  await page.locator('#check-meta').click();
  await expect(page.locator('#result-meta')).toHaveText(
    'true|true|true|true|true|true|true|true|true|--uilo-color-brand-600|1000|2000|3000|4000|1000',
  );
  await page.locator('#result-meta').scrollIntoViewIfNeeded();
  await captureStep(page, testInfo, '02-result', { selector: '#result-meta', kind: 'after' });

  expect(errors).toEqual([]);
});

test('桌面 · 覆盖：主题、品牌与系统偏好', async ({ page }, testInfo) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));

  await page.goto('/');
  await expect(page.locator('#lab-title')).toBeVisible();
  await captureStep(page, testInfo, '01-entry', { selector: '#lab-title', kind: 'focus' });

  await page.locator('#run-theme').click();
  await expect(page.locator('#result-theme')).toHaveText(
    'dark|dark|dark|dark|dark|light|light|dark,light|light|light|dark|dark|dark|acme|false|default-brand|false',
  );

  await page.emulateMedia({ colorScheme: 'dark' });
  await page.locator('#run-system-theme').click();
  await expect(page.locator('#result-system')).toHaveText('dark|dark|dark');
  await page.emulateMedia({ colorScheme: 'light' });
  await expect(page.locator('#result-system')).toHaveText('light|light|dark,light');
  await page.locator('#dispose-system-theme').click();
  await expect(page.locator('#result-system')).toHaveText(
    'light|light|dark,light|disposed',
  );
  await page.locator('#result-system').scrollIntoViewIfNeeded();
  await captureStep(page, testInfo, '02-result', { selector: '#result-system', kind: 'after' });

  expect(errors).toEqual([]);
});

test('桌面 · 覆盖：token 覆盖与恢复', async ({ page }, testInfo) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));

  await page.goto('/');
  await expect(page.locator('#lab-title')).toBeVisible();
  await captureStep(page, testInfo, '01-entry', { selector: '#lab-title', kind: 'focus' });

  await page.locator('#run-tokens').click();
  await expect(page.locator('#result-tokens')).toHaveText(
    'red|4px|empty|empty|empty|empty|1px|2px|green|blue|6px|empty|5px|5px',
  );
  await page.locator('#result-tokens').scrollIntoViewIfNeeded();
  await captureStep(page, testInfo, '02-result', { selector: '#result-tokens', kind: 'after' });

  expect(errors).toEqual([]);
});
