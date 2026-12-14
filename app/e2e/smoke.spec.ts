import { test, expect } from '@playwright/test';

test('home carrega', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveTitle(/ShowBiz/i);
});

test('login carrega', async ({ page }) => {
  await page.goto('/login');
  await expect(page.getByLabel('Email')).toBeVisible();
  await expect(page.getByLabel('Palavra-passe')).toBeVisible();
  await expect(page.getByRole('button', { name: /entrar/i })).toBeVisible();
});

test('registo carrega', async ({ page }) => {
  await page.goto('/registo');
  await expect(page.getByLabel('Nome artístico')).toBeVisible();
  await expect(page.getByRole('button', { name: /criar conta/i })).toBeVisible();
});

test('artist-dna redirecciona para login sem sessão', async ({ page }) => {
  await page.goto('/artist-dna');
  await expect(page).toHaveURL(/\/login/);
  await expect(page.getByLabel('Email')).toBeVisible();
});

test('perfil público inexistente não redirecciona para login', async ({ page }) => {
  await page.goto('/p/00000000-0000-0000-0000-000000000000');
  await expect(page).not.toHaveURL(/\/login/);
});

test('conteúdos redirecciona para login sem sessão', async ({ page }) => {
  await page.goto('/content');
  await expect(page).toHaveURL(/\/login/);
});

test('oportunidades redirecciona para login sem sessão', async ({ page }) => {
  await page.goto('/leads');
  await expect(page).toHaveURL(/\/login/);
});

test('agenda redirecciona para login sem sessão', async ({ page }) => {
  await page.goto('/bookings');
  await expect(page).toHaveURL(/\/login/);
});




