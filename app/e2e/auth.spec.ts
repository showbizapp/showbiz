import { test, expect } from '@playwright/test';
import path from 'path';
import fs from 'fs';

const email = process.env.E2E_EMAIL;
const password = process.env.E2E_PASSWORD;

test.describe('fluxo autenticado (requer E2E_EMAIL/E2E_PASSWORD)', () => {
  test.skip(!email || !password, 'Defina E2E_EMAIL e E2E_PASSWORD para correr este fluxo.');

  test('login -> dashboard -> artist-dna -> onboarding (retoma/upload) -> logout', async ({ page }) => {
    await page.goto('/login');
    await page.getByLabel('Email').fill(email!);
    await page.getByLabel('Palavra-passe').fill(password!);
    await page.getByRole('button', { name: /entrar/i }).click();

    await expect(page).toHaveURL(/\/dashboard/, { timeout: 15000 });
    await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeVisible();

    await page.goto('/artist-dna');
    await expect(page.getByRole('heading', { name: 'Artist DNA' })).toBeVisible();

    await page.getByRole('link', { name: /editar perfil|criar artist dna/i }).click();
    await expect(page).toHaveURL(/\/onboarding/);
    await expect(page.getByRole('heading', { name: /onboarding do artist dna/i })).toBeVisible();

    // Preenche mínimos obrigatórios se estiver vazio
    const stageName = page.getByLabel('Nome artístico *');
    await expect(stageName).toBeVisible();
    if ((await stageName.inputValue()).trim() === '') {
      await stageName.fill('Emichel');
    }
    await page.getByRole('button', { name: /^Próximo$/i }).click(); // -> Música

    const genre = page.getByLabel('Género principal *');
    await expect(genre).toBeVisible();
    if ((await genre.inputValue()).trim() === '') {
      await genre.fill('Kizomba');
    }
    for (let i = 0; i < 6; i++) {
      if (await page.getByRole('heading', { name: 'Media' }).isVisible().catch(() => false)) break;
      await page.getByRole('button', { name: /^Próximo$/i }).click();
    }
    await expect(page.getByRole('button', { name: /carregar foto/i })).toBeVisible();

    // cria fixture png pequena
    const fixturesDir = path.join(process.cwd(), 'e2e', '.fixtures');
    fs.mkdirSync(fixturesDir, { recursive: true });
    const filePath = path.join(fixturesDir, 'avatar.png');
    const png = Buffer.from([
      137,80,78,71,13,10,26,10,0,0,0,13,73,72,68,82,0,0,0,1,0,0,0,1,8,2,0,0,0,144,119,83,222,
      0,0,0,12,73,68,65,84,8,215,99,248,207,192,0,0,3,1,1,0,24,221,139,179,0,0,0,0,73,69,78,68,174,66,96,130
    ]);
    fs.writeFileSync(filePath, png);

    const [fileChooser] = await Promise.all([
      page.waitForEvent('filechooser'),
      page.getByRole('button', { name: /carregar foto/i }).click(),
    ]);
    await fileChooser.setFiles(filePath);
    await expect(page.getByText('Foto carregada com sucesso.')).toBeVisible({ timeout: 20000 });

    // ir até ao fim e guardar
    await page.getByRole('button', { name: /^Próximo$/i }).click(); // Comercial
    await page.getByRole('button', { name: /^Próximo$/i }).click(); // Revisão
    await page.getByRole('button', { name: /guardar artist dna/i }).click();
    await expect(page).toHaveURL(/\/artist-dna/, { timeout: 20000 });
    await expect(page.getByRole('heading', { name: 'Artist DNA' })).toBeVisible();

    // conteúdos: adicionar link de vídeo
    await page.goto('/content');
    await expect(page.getByRole('heading', { name: 'Conteúdos' })).toBeVisible();
    await page.getByLabel('Título').fill('Vídeo teste');
    await page.getByLabel('URL').fill('https://www.youtube.com/watch?v=dQw4w9WgXcQ');
    await page.getByRole('button', { name: /adicionar/i }).click();
    await expect(page.getByText('Vídeo teste').first()).toBeVisible({ timeout: 10000 });

    // oportunidades/leads
    await page.goto('/leads');
    await expect(page.getByRole('heading', { name: 'Oportunidades' })).toBeVisible();
    await page.getByLabel('Nome do contacto *').fill('Promotor Teste');
    await page.getByLabel('Origem').fill('Instagram');
    await page.getByLabel('Telefone').fill('+244 923 000 111');
    await page.getByRole('button', { name: /adicionar oportunidade/i }).click();
    await expect(page.getByText('Promotor Teste').first()).toBeVisible({ timeout: 10000 });
    await page.getByLabel('Estado de Promotor Teste').first().selectOption('contactado');
    await expect(page.getByText('Estado actualizado.')).toBeVisible({ timeout: 10000 });

    // agenda/bookings
    await page.goto('/bookings');
    await expect(page.getByRole('heading', { name: 'Agenda & Bookings' })).toBeVisible();
    await page.getByLabel('Título *').fill('Show Luanda');
    await page.getByLabel('Data *').fill('2026-12-31');
    await page.getByLabel('Local').fill('Luanda');
    await page.getByLabel('Valor (AOA)').fill('250000');
    await page.getByRole('button', { name: /adicionar booking/i }).click();
    await expect(page.getByText('Show Luanda').first()).toBeVisible({ timeout: 10000 });
    await page.getByLabel('Estado Show Luanda').first().selectOption('confirmado');
    await page.getByRole('button', { name: /gerar referência/i }).first().click();
    await expect(page.getByText(/Ref: SB-/).first()).toBeVisible({ timeout: 10000 });
    await page.getByRole('button', { name: /marcar pago/i }).first().click();
    await expect(page.getByText('Actualizado.').first()).toBeVisible({ timeout: 10000 });

    // publicar e abrir perfil público
    await page.goto('/artist-dna');
    const makePublic = page.getByRole('button', { name: /tornar público/i });
    if (await makePublic.isVisible().catch(() => false)) {
      await makePublic.click();
      await expect(page.getByText(/perfil público activo/i)).toBeVisible({ timeout: 10000 });
      const publicLink = page.locator('a[href*="/p/"]').first();
      const href = await publicLink.getAttribute('href');
      if (href) {
        const publicPage = await page.context().newPage();
        await publicPage.goto(href);
        await expect(publicPage.getByRole('heading', { level: 1 })).toBeVisible();
        await expect(publicPage.getByText('Vídeo teste').first()).toBeVisible();
        // pedido de booking público
        await publicPage.getByLabel('Nome *').fill('Promotor Público');
        await publicPage.getByLabel('Telefone').fill('+244 900 111 222');
        await publicPage.getByLabel('Email').fill('promotor@exemplo.com');
        await publicPage.getByLabel('Mensagem').fill('Quero booking para evento.');
        await publicPage.getByRole('button', { name: /enviar pedido/i }).click();
        await expect(publicPage.getByText('Pedido enviado')).toBeVisible({ timeout: 10000 });
        await publicPage.close();

        // confirmar lead criado no dashboard
        await page.goto('/leads');
        await expect(page.getByText('Promotor Público')).toBeVisible({ timeout: 10000 });
      }
    }

    // logout
    await page.getByRole('button', { name: /sair/i }).click();
    await expect(page).toHaveURL(/\/login/);
  });
});















