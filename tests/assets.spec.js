const { test, expect } = require('../fixtures');

test('assets page shows 10 rows per page and the total count', { tag: '@smoke' }, async ({ assetsPage }) => {
  await expect(assetsPage.rows).toHaveCount(10);
  await expect(assetsPage.count).toHaveText('48 assets');
  await expect(assetsPage.pageInfo).toHaveText('Page 1 of 5');
});

test('search by serial narrows the results', { tag: '@regression' }, async ({ assetsPage }) => {
  await assetsPage.search('A1001');
  await expect(assetsPage.rows).toHaveCount(1);
});

test('search is case-insensitive', { tag: '@regression' }, async ({ assetsPage }) => {
  await assetsPage.search('d6');
  const lower = await assetsPage.count.textContent();
  await assetsPage.search('D6');
  await expect(assetsPage.count).toHaveText(lower);
});

test('search with no match shows the empty message', { tag: '@regression' }, async ({ assetsPage }) => {
  await assetsPage.search('zzzz-no-such-asset');
  await expect(assetsPage.noResults).toBeVisible();
  await expect(assetsPage.count).toHaveText('0 assets');
});

test('status filter only returns that status', { tag: '@regression' }, async ({ assetsPage }) => {
  await assetsPage.filterByStatus('Idle');
  const statuses = await assetsPage.rows.locator('.badge').allTextContents();
  expect(statuses.length).toBeGreaterThan(0);
  for (const s of statuses) expect(s).toBe('Idle');
});

test('next and previous move between pages', { tag: '@regression' }, async ({ assetsPage }) => {
  await assetsPage.next.click();
  await expect(assetsPage.pageInfo).toHaveText('Page 2 of 5');
  await assetsPage.prev.click();
  await expect(assetsPage.pageInfo).toHaveText('Page 1 of 5');
  await expect(assetsPage.prev).toBeDisabled();
});

test('reset clears filters', { tag: '@regression' }, async ({ assetsPage }) => {
  await assetsPage.search('D6');
  await assetsPage.reset.click();
  await expect(assetsPage.count).toHaveText('48 assets');
});


test('low fuel filter shows only assets under 25% fuel', { tag: '@regression' }, async ({ assetsPage }) => {
  await assetsPage.lowFuelOnly.check();
  await expect(assetsPage.count).toHaveText('8 assets');
  const fuel = await assetsPage.rows.locator('td:nth-child(8)').allTextContents();
  for (const value of fuel) expect(Number(value)).toBeLessThan(25);
});
