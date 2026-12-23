// @ts-check
import { test, expect } from '@playwright/test';

// The preview page bypasses CodeFlowManager, so no API mocking is needed.

test.describe('Minigame Preview Page', () => {
  test('should show all categories and open a minigame', async ({ page }) => {
    await page.goto('/#/preview-minigames');

    // Header is visible
    await expect(page.getByText('Minigame Overzicht')).toBeVisible();

    // All 9 category headers are present
    const categories = [
      'Rekenen', 'Geld', 'Klokkijken', 'Tijdsbesef',
      'Rekenen met tijd', 'Spelling', 'Woordenschat',
      'Begrijpend lezen', 'Engels',
    ];
    for (const name of categories) {
      await expect(page.getByRole('heading', { name, exact: true })).toBeVisible();
    }

    // Click a game button in the Rekenen category
    await page.getByRole('button', { name: 'Kies het antwoord' }).first().click();

    // The minigame modal opens with a header
    await expect(page.getByText('Preview modus')).toBeVisible({ timeout: 5000 });

    // The reload button is present
    await expect(page.getByTitle('Opnieuw laden')).toBeVisible();

    // Close the modal
    await page.getByText('✕').click();
    await expect(page.getByText('Preview modus')).not.toBeVisible();
  });

  test('should have settings controls for configurable categories', async ({ page }) => {
    await page.goto('/#/preview-minigames');

    // Rekenen has a "Plus/min tot" dropdown
    await expect(page.getByText('Plus/min tot:')).toBeVisible();

    // Geld has a "Met centen" toggle
    await expect(page.getByText('Met centen')).toBeVisible();

    // Engels has a direction selector
    await expect(page.getByText('Richting:')).toBeVisible();
  });

  test('accepts a rhyming word for the boom family', async ({ page }) => {
    await page.goto('/#/preview-minigames');
    await page.evaluate(() => { Math.random = () => 0.15; });

    await page.getByRole('button', { name: 'Welk woord rijmt?' }).click();
    await expect(page.getByText('room', { exact: true })).toBeVisible();
    await page.getByRole('button', { name: 'droom', exact: true }).click();
    await expect(page.getByText(/Goed! "room" rijmt op "droom"!/)).toBeVisible();
  });

  test('explains which word to write when speech is available', async ({ page }) => {
    await page.addInitScript(() => {
      Object.defineProperty(window, 'speechSynthesis', {
        value: { getVoices: () => [], cancel: () => {} }, configurable: true,
      });
    });
    await page.goto('/#/preview-minigames');
    await page.getByRole('button', { name: 'Luister en schrijf' }).click();
    await expect(page.getByText('Luister naar de zin. Daarna hoor je welk woord je moet schrijven.')).toBeVisible();
  });

  test('offers a visual alternative when speech is unavailable', async ({ page }) => {
    await page.addInitScript(() => {
      Object.defineProperty(window, 'speechSynthesis', { value: undefined, configurable: true });
    });
    await page.goto('/#/preview-minigames');
    await page.evaluate(() => { Math.random = () => 0; });
    await page.getByRole('button', { name: 'Luister en schrijf' }).click();

    await expect(page.getByText('Voorlezen is niet beschikbaar. Typ het woord over.')).toBeVisible();
    await expect(page.getByText('kat', { exact: true })).toBeVisible();
    await page.getByRole('textbox', { name: 'Typ het woord' }).fill('kat');
    await page.getByRole('button', { name: 'Controleer ✓' }).click();
    await expect(page.getByText('🎉 Goed zo!')).toBeVisible();
  });

  test('opens the spelling reference card with groups collapsed', async ({ page }) => {
    await page.goto('/#/preview-minigames');
    await page.getByRole('button', { name: 'Luister en schrijf' }).click();
    await page.getByRole('button', { name: '📋 Categoriekaart' }).click();
    const card = page.locator('div.fixed').filter({ has: page.getByRole('heading', { name: 'Categoriekaart' }) });
    await expect(card.locator('details')).toHaveCount(6);
    await expect(card.locator('details[open]')).toHaveCount(0);
    await card.locator('summary').filter({ hasText: 'Luisteren naar klanken' }).click();
    await expect(card.getByRole('heading', { name: 'Hakwoord' })).toBeVisible();
    await card.getByRole('button', { name: 'Sluiten', exact: true }).first().click();
    await page.getByRole('button', { name: '📋 Categoriekaart' }).click();
    await expect(card.locator('details[open]')).toHaveCount(0);
  });

  test('does not combine overlapping spelling topics in category games', async ({ page }) => {
    await page.goto('/#/preview-minigames');
    const buttons = page.getByText('Categorieën:', { exact: true })
      .locator('..').getByRole('button');
    for (const button of await buttons.all()) {
      const label = await button.innerText();
      if (!label.includes('Meervoud') && !label.includes('Korte klank in een langer woord')) {
        await button.click();
      }
    }

    for (const game of ['Spellingcategorie', 'Verbind de categorie']) {
      await page.getByRole('button', { name: game, exact: true }).click();
      await expect(page.getByText('Kies minstens twee spellingonderwerpen die niet overlappen voor dit spel.')).toBeVisible();
      await page.getByText('✕', { exact: true }).click();
    }

    await buttons.filter({ hasText: 'Hakwoord' }).click();
    await page.getByRole('button', { name: 'Verbind de categorie', exact: true }).click();
    const modal = page.locator('div.fixed').filter({ has: page.getByText('Preview modus') });
    await expect(modal.getByText(/Verbonden: 0\/2/)).toBeVisible();
    const categories = modal.getByRole('heading', { name: 'Categorieën' }).locator('..');
    const categoryLabels = await categories.getByRole('button').allTextContents();
    expect(categoryLabels.filter((label) => label.includes('Meervoud') || label.includes('Korte klank'))).toHaveLength(1);
    const words = modal.getByRole('heading', { name: 'Woorden' }).locator('..').getByRole('button', { name: /^((?!Lees voor).)*$/ });
    const displayedWords = await words.allTextContents();
    expect(new Set(displayedWords).size).toBe(displayedWords.length);
  });

  test('lets a child retry a spelling choice without revealing the answer', async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 640 });
    await page.goto('/#/preview-minigames');
    await page.evaluate(() => { Math.random = () => 0; });
    await page.getByRole('button', { name: 'Kies de schrijfwijze' }).click();

    await expect(page.getByText('De ____ slaapt op de bank.')).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
    await page.getByRole('button', { name: 'kaat', exact: true }).click();
    await expect(page.getByText('💪 Bijna! Probeer nog eens!')).toBeVisible();
    await expect(page.getByRole('button', { name: 'kat', exact: true })).not.toHaveClass(/bg-green/);
    await page.getByRole('button', { name: 'kat', exact: true }).click();
    await expect(page.getByText('🎉 Goed zo!')).toBeVisible();
  });

  test('practices a teit word in dictation and spelling choices', async ({ page }) => {
    await page.addInitScript(() => {
      Object.defineProperty(window, 'speechSynthesis', { value: undefined, configurable: true });
    });
    await page.goto('/#/preview-minigames');
    const categoryButtons = page.getByText('Categorieën:', { exact: true })
      .locator('..').getByRole('button');
    for (const button of await categoryButtons.all()) {
      if (!(await button.innerText()).includes('Heid en teit')) await button.click();
    }
    await page.evaluate(() => { Math.random = () => 0.6; });

    await page.getByRole('button', { name: 'Luister en schrijf' }).click();
    await expect(page.getByText('kwaliteit', { exact: true })).toBeVisible();
    await page.getByRole('textbox', { name: 'Typ het woord' }).fill('kwaliteit');
    await page.getByRole('button', { name: 'Controleer ✓' }).click();
    await expect(page.getByText('🎉 Goed zo!')).toBeVisible();
    await page.getByText('✕').click();

    await page.getByRole('button', { name: 'Kies de schrijfwijze' }).click();
    await expect(page.getByText('Deze stevige rugzak is van goede ____.')).toBeVisible();
    await page.getByRole('button', { name: 'kwaliteit', exact: true }).click();
    await expect(page.getByText('🎉 Goed zo!')).toBeVisible();
  });

  test('practices an apostrophe in the morning expression', async ({ page }) => {
    await page.addInitScript(() => {
      Object.defineProperty(window, 'speechSynthesis', { value: undefined, configurable: true });
    });
    await page.goto('/#/preview-minigames');
    const categoryButtons = page.getByText('Categorieën:', { exact: true })
      .locator('..').getByRole('button');
    for (const button of await categoryButtons.all()) {
      if (!(await button.innerText()).includes('Apostrof')) await button.click();
    }
    await page.evaluate(() => { Math.random = () => 0; });

    await page.getByRole('button', { name: 'Luister en schrijf' }).click();
    await expect(page.getByText("'s ochtends", { exact: true })).toBeVisible();
    await page.getByRole('textbox', { name: 'Typ het woord' }).fill("'s ochtends");
    await page.getByRole('button', { name: 'Controleer ✓' }).click();
    await expect(page.getByText('🎉 Goed zo!')).toBeVisible();
    await page.getByText('✕').click();

    await page.getByRole('button', { name: 'Kies de schrijfwijze' }).click();
    await expect(page.getByText('Ik poets ____ mijn tanden.')).toBeVisible();
    await page.getByRole('button', { name: "'s ochtends", exact: true }).click();
    await expect(page.getByText('🎉 Goed zo!')).toBeVisible();
  });

  test('practices punctuation with a retry', async ({ page }) => {
    await page.goto('/#/preview-minigames');
    await page.evaluate(() => { Math.random = () => 0; });
    await page.getByRole('button', { name: 'Punt of uitroepteken' }).click();

    await expect(page.getByText('De kat ligt op de bank ___')).toBeVisible();
    await page.getByRole('button', { name: 'Uitroepteken !' }).click();
    await expect(page.getByText('💪 Bijna! Probeer nog eens!')).toBeVisible();
    await page.getByRole('button', { name: 'Punt .', exact: true }).click();
    await expect(page.getByText('🎉 Goed zo!')).toBeVisible();
  });

  test('practices the past tense without revealing the answer after a mistake', async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 640 });
    await page.goto('/#/preview-minigames');
    await page.evaluate(() => { Math.random = () => 0; });
    await page.getByRole('button', { name: 'Maak de verleden tijd' }).click();

    await expect(page.getByText('Sam bakt een taart.')).toBeVisible();
    await expect(page.getByText('Wat is de verleden tijd van "bakt" in deze zin?')).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
    await page.getByRole('button', { name: 'baktte', exact: true }).click();
    await expect(page.getByText('💪 Bijna! Probeer nog eens!')).toBeVisible();
    await expect(page.getByRole('button', { name: 'bakte', exact: true })).not.toHaveClass(/bg-green/);
    await page.getByRole('button', { name: 'bakte', exact: true }).click();
    await expect(page.getByText('🎉 Goed zo!')).toBeVisible();
  });

  test('practices irregular and plural past tense forms', async ({ page }) => {
    await page.goto('/#/preview-minigames');
    await page.evaluate(() => { Math.random = () => 0.05; });
    await page.getByRole('button', { name: 'Maak de verleden tijd' }).click();
    await expect(page.getByText('De bal valt op de grond.')).toBeVisible();
    await page.getByRole('button', { name: 'viel', exact: true }).click();
    await expect(page.getByText('🎉 Goed zo!')).toBeVisible();
    await page.getByText('✕', { exact: true }).click();

    await page.evaluate(() => { Math.random = () => 0.53; });
    await page.getByRole('button', { name: 'Maak de verleden tijd' }).click();
    await expect(page.getByText('Wij spelen op het plein.')).toBeVisible();
    await page.getByRole('button', { name: 'speelden', exact: true }).click();
    await expect(page.getByText('🎉 Goed zo!')).toBeVisible();
  });

  test('should open both story problem formats', async ({ page }) => {
    await page.goto('/#/preview-minigames');

    await page.getByRole('button', { name: 'Verhaaltjessom: kies het antwoord' }).click();
    await expect(
      page.getByText('Lees het verhaaltje en kies het antwoord.'),
    ).toBeVisible();
    await expect(page.getByText(/Hoeveel/)).toBeVisible();
    await page.getByText('✕').click();

    await page.getByRole('button', { name: 'Verhaaltjessom: vul het antwoord in' }).click();
    await expect(
      page.getByText('Lees het verhaaltje en vul het antwoord in.'),
    ).toBeVisible();
    await expect(page.getByRole('spinbutton', { name: 'Jouw antwoord' })).toBeVisible();
  });
});
