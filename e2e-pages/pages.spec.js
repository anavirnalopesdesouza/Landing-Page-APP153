import { test, expect } from '@playwright/test';

test.beforeEach(async ({page}) => {
  // Public content must work without the Python API or external image servers.
  await page.route('**/*', route => route.request().url().startsWith('http://127.0.0.1:4175') ? route.continue() : route.abort());
});

for (const width of [390, 1280]) {
  test(`public pages, catalog filters, details and reload at ${width}px`, async ({page, baseURL}) => {
    await page.setViewportSize({width, height:850});
    const errors = [], apiRequests = [];
    page.on('pageerror', error => errors.push(error.message));
    page.on('request', request => { if (request.url().startsWith('http://127.0.0.1:4175/api/')) apiRequests.push(request.url()); });
    await page.goto(baseURL);
    await expect(page.locator('h1')).toContainText('Seu negócio.');
    await expect.poll(() => page.locator('.logo img').first().evaluate(image => image.naturalWidth)).toBeGreaterThan(0);
    await expect(page.locator('.content-load-warning')).toHaveCount(0);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBeTruthy();
    if (width < 800) await page.getByRole('button', {name:'Abrir menu', exact:true}).click();
    await page.getByRole('navigation', {name:'Navegação principal'}).getByRole('link', {name:'Equipamentos', exact:true}).click();
    await expect(page).toHaveURL(`${baseURL}#/equipamentos`);
    await expect(page.locator('.product-card')).toHaveCount(13);
    await page.reload();
    await expect(page.locator('.product-card')).toHaveCount(13);
    await page.getByRole('searchbox').fill('Gabinete TCN');
    await expect(page.locator('.product-card')).toHaveCount(1);
    await page.getByRole('button', {name:'Ver detalhes de Gabinete TCN C5012', exact:true}).click();
    await expect(page.getByRole('dialog').getByRole('heading', {name:'Gabinete TCN C5012'})).toBeVisible();
    await expect(page.getByRole('dialog').getByRole('link', {name:'Consultar pelo WhatsApp'})).toHaveAttribute('href', /^https:\/\/wa\.me\//);
    await page.getByRole('button', {name:'Fechar', exact:true}).click();
    await page.getByRole('button', {name:'Limpar busca'}).click();
    await page.getByRole('button', {name:/Impressoras/}).click();
    await expect(page.locator('.product-card')).not.toHaveCount(13);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBeTruthy();
    expect(errors).toEqual([]);
    expect(apiRequests).toEqual([]);
  });
}

test('system guides persist progress and private administration has no login in Pages', async ({page, baseURL}) => {
  await page.goto(`${baseURL}#/sistemas?sistema=food`);
  await expect(page.locator('h1')).toContainText('153.FOOD');
  await page.getByRole('link', {name:'Começar o tutorial', exact:true}).click();
  await expect(page).toHaveURL(`${baseURL}#/sistemas?sistema=food#tutorial`);
  await page.getByRole('button', {name:'Marcar como concluída', exact:true}).click();
  await expect(page.getByRole('button', {name:'Etapa concluída', exact:true})).toBeVisible();
  await page.reload();
  await expect(page.getByRole('button', {name:'Etapa concluída', exact:true})).toBeVisible();
  await page.goto(`${baseURL}#/boraaqui`);
  await expect(page.locator('h1')).toContainText('BoraAqui!');
  await page.getByLabel('Cidade da demonstração').fill('Sobral');
  await page.getByRole('button', {name:'Buscar cidade na demonstração'}).click();
  await expect(page.locator('.demo-result')).toContainText('Sobral');
  await page.goto(`${baseURL}#/admin`);
  await expect(page.locator('h1')).toContainText('Administração');
  await expect(page.locator('input[type="password"]')).toHaveCount(0);
  await page.getByRole('link', {name:'Ver catálogo público'}).click();
  await expect(page.locator('.product-card')).toHaveCount(13);
});
