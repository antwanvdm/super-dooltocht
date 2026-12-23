// @ts-check
import { test, expect } from '@playwright/test';
import { navigateToHome } from './helpers.js';

/** Click a category tab button, scoped to the tab grid to avoid theme collisions. */
const TAB_LABELS = {
  Rekenen: '🔢 Rekenen',
  Tijd: '⏰ Tijd',
  Taal: '📝 Taal',
  Puzzels: '🧠 Puzzels',
  Meten: '📐 Meten',
  Digitaal: '💻 Digitaal',
  Topo: '🗺️ Topo',
  Verkeer: '🚲 Verkeer',
};
function categoryTab(page, name) {
  return page
    .getByTestId('category-tabs')
    .getByRole('button', { name: TAB_LABELS[name] ?? name, exact: true });
}

test.describe('Home – Settings flow', () => {
  test.beforeEach(async ({ page }) => {
    await navigateToHome(page);
  });

  // ─── Category tabs ────────────────────────────────────────────────────────

  test('shows Rekenen category by default', async ({ page }) => {
    await expect(
      page.locator('label').filter({ hasText: 'Plussommen' }),
    ).toBeVisible();
    await expect(
      page.locator('label').filter({ hasText: 'Minsommen' }),
    ).toBeVisible();
    await expect(
      page.locator('label').filter({ hasText: 'Keersommen' }),
    ).toBeVisible();
  });

  test('can switch to Tijd category', async ({ page }) => {
    await categoryTab(page, 'Tijd').click();

    await expect(
      page.locator('label').filter({ hasText: 'Klokkijken' }),
    ).toBeVisible();
    await expect(
      page.locator('label').filter({ hasText: 'Tijdsbesef' }),
    ).toBeVisible();
    await expect(
      page.locator('label').filter({ hasText: 'Rekenen met tijd' }),
    ).toBeVisible();
  });

  test('can switch to Taal category', async ({ page }) => {
    await categoryTab(page, 'Taal').click();

    await expect(
      page.locator('label').filter({ hasText: 'Spelling' }).first(),
    ).toBeVisible();
    await expect(
      page.locator('label').filter({ hasText: 'Woordenschat' }),
    ).toBeVisible();
    await expect(
      page.locator('label').filter({ hasText: 'Begrijpend lezen' }),
    ).toBeVisible();
    await expect(
      page.locator('label').filter({ hasText: 'Engels' }),
    ).toBeVisible();
  });

  test('can switch between all categories', async ({ page }) => {
    // Rekenen → Tijd → Taal → Puzzels → Meten → Digitaal → Topo → Verkeer → Rekenen
    await categoryTab(page, 'Tijd').click();
    await expect(
      page.locator('label').filter({ hasText: 'Klokkijken' }),
    ).toBeVisible();

    await categoryTab(page, 'Taal').click();
    await expect(
      page.locator('label').filter({ hasText: 'Spelling' }).first(),
    ).toBeVisible();

    await categoryTab(page, 'Puzzels').click();
    await expect(
      page.locator('label').filter({ hasText: 'Sudoku' }),
    ).toBeVisible();

    await categoryTab(page, 'Meten').click();
    await expect(
      page.locator('label').filter({ hasText: 'Vormen' }).first(),
    ).toBeVisible();

    await categoryTab(page, 'Digitaal').click();
    await expect(
      page.locator('label').filter({ hasText: 'Computerkennis' }),
    ).toBeVisible();

    await categoryTab(page, 'Topo').click();
    await expect(
      page.locator('label').filter({ hasText: 'Nederland' }),
    ).toBeVisible();

    await categoryTab(page, 'Verkeer').click();
    await expect(
      page.locator('label').filter({ hasText: 'Verkeersborden' }),
    ).toBeVisible();

    await categoryTab(page, 'Rekenen').click();
    await expect(
      page.locator('label').filter({ hasText: 'Plussommen' }),
    ).toBeVisible();
  });

  // ─── Rekenen operations ───────────────────────────────────────────────────

  test('toggling Plussommen shows level options', async ({ page }) => {
    await page.locator('label').filter({ hasText: 'Plussommen' }).click();

    // Level options should appear
    await expect(page.getByText('Plussommen tot:')).toBeVisible();
  });

  test('can select story problem mode for arithmetic operations', async ({
    page,
  }) => {
    await page.locator('label').filter({ hasText: 'Plussommen' }).click();

    const optionsPanel = page.getByTestId('math-options-panel');
    const storyModeSelector =
      'input[name="arithmeticMode"][value="story"]';
    const storyMode = optionsPanel.locator(storyModeSelector);
    await expect(
      optionsPanel.getByRole('heading', { name: /Opties/ }),
    ).toBeVisible();
    await expect(optionsPanel.getByText('Oefenvorm:')).toBeVisible();
    await expect(storyMode).toBeVisible();
    await optionsPanel
      .locator('label')
      .filter({ hasText: 'Verhaaltjes' })
      .click();
    await expect(storyMode).toBeChecked();
  });

  test('toggling Keersommen shows table selection', async ({ page }) => {
    await page.locator('label').filter({ hasText: 'Keersommen' }).click();

    await expect(page.getByText('Keersommen tafels:')).toBeVisible();
    await expect(page.getByText('Tafels van 1, 2, 5, 10')).toBeVisible();
  });

  test('toggling Deelsommen shows table selection', async ({ page }) => {
    await page.locator('label').filter({ hasText: 'Deelsommen' }).click();

    await expect(page.getByText('Deelsommen tafels:')).toBeVisible();
    await expect(page.getByText('Tafels van 1, 2, 5, 10')).toBeVisible();
  });

  test('toggling both Keer- en Deelsommen shows combined label', async ({
    page,
  }) => {
    await page.locator('label').filter({ hasText: 'Keersommen' }).click();
    await page.locator('label').filter({ hasText: 'Deelsommen' }).click();

    await expect(page.getByText('Keer- & deelsommen tafels:')).toBeVisible();
  });

  test('toggling Getallen begrijpen shows level options', async ({ page }) => {
    await page
      .locator('label')
      .filter({ hasText: 'Getallen begrijpen' })
      .click();

    await expect(page.getByText('Getallen begrijpen niveau:')).toBeVisible();
    await expect(
      page.locator('label').filter({ hasText: 'Tientallen' }),
    ).toBeVisible();
  });

  test('toggling Rekenen met geld shows money options', async ({ page }) => {
    await page.locator('label').filter({ hasText: 'Rekenen met geld' }).click();

    await expect(page.getByText('Bedrag tot:')).toBeVisible();
    await expect(
      page.locator('label').filter({ hasText: 'Tot €20' }),
    ).toBeVisible();
  });

  test('toggling Getallenrij shows level options', async ({ page }) => {
    await page
      .locator('label')
      .filter({ hasText: 'Getallenrij & patronen' })
      .click();

    await expect(
      page.getByText('Getallenrij & patronen — niveau:'),
    ).toBeVisible();
    await expect(
      page.locator('label').filter({ hasText: 'Moeilijk' }),
    ).toBeVisible();
  });

  test('enabling plus shows beyond/within tiental options', async ({
    page,
  }) => {
    await page.locator('label').filter({ hasText: 'Plussommen' }).click();

    await expect(page.getByText('Binnen of buiten het tiental:')).toBeVisible();
    await expect(
      page.locator('label').filter({ hasText: 'Binnen tiental' }),
    ).toBeVisible();
    await expect(
      page.locator('label').filter({ hasText: 'Over tiental' }),
    ).toBeVisible();
  });

  // ─── Tijd options ─────────────────────────────────────────────────────────

  test('Klokkijken shows clock level options (enabled by default)', async ({
    page,
  }) => {
    await categoryTab(page, 'Tijd').click();
    // Clock is already enabled by default — level options should be visible
    await expect(page.getByText('Klokkijken niveau:')).toBeVisible();
    await expect(
      page.locator('label').filter({ hasText: 'Hele uren' }).first(),
    ).toBeVisible();
    await expect(
      page.locator('label').filter({ hasText: 'Halve uren' }).first(),
    ).toBeVisible();
  });

  test('Klokkijken shows extra options (woorden, 24h)', async ({ page }) => {
    await categoryTab(page, 'Tijd').click();
    // Clock is already enabled by default — extra options should be visible
    await expect(page.getByText('Extra opties:')).toBeVisible();
    await expect(
      page.locator('label').filter({ hasText: 'Woorden' }),
    ).toBeVisible();
    await expect(
      page.locator('label').filter({ hasText: '24-uurs notatie' }).first(),
    ).toBeVisible();
  });

  test('Tijdsbesef shows topic checkboxes', async ({ page }) => {
    await categoryTab(page, 'Tijd').click();
    // Tijdsbesef is OFF by default, click to enable
    await page.locator('label').filter({ hasText: 'Tijdsbesef' }).click();

    await expect(page.getByText('Tijdsbesef onderwerpen:')).toBeVisible();
    await expect(
      page.locator('label').filter({ hasText: 'Dagen van de week' }),
    ).toBeVisible();
    await expect(
      page.locator('label').filter({ hasText: 'Maanden van het jaar' }),
    ).toBeVisible();
    await expect(
      page.locator('label').filter({ hasText: '🌿 Seizoenen' }),
    ).toBeVisible();
  });

  test('Rekenen met tijd shows level options', async ({ page }) => {
    await categoryTab(page, 'Tijd').click();
    // The label "Rekenen met tijd" in the operations list
    await page
      .locator('label')
      .filter({ hasText: 'Rekenen met tijd' })
      .first()
      .click();

    await expect(page.getByText('Rekenen met tijd niveau:')).toBeVisible();
    await expect(
      page.locator('label').filter({ hasText: 'Dagen & weken' }),
    ).toBeVisible();
  });

  // ─── Taal options ─────────────────────────────────────────────────────────

  test('Spelling shows category checkboxes', async ({ page }) => {
    await categoryTab(page, 'Taal').click();
    await page.locator('label').filter({ hasText: 'Spelling' }).first().click();

    await expect(page.getByText('Spellingcategorieën:')).toBeVisible();
    const groups = page.getByText('Spellingcategorieën:').locator('..').locator('details');
    await expect(groups).toHaveCount(6);
    await expect(groups.locator('summary')).toHaveCount(6);
    await expect(page.getByText('Spellingcategorieën:').locator('..').locator('details[open]')).toHaveCount(0);
    await page.locator('summary').filter({ hasText: 'Luisteren naar klanken' }).click();
    await expect(
      page.locator('label').filter({ hasText: 'Hakwoord' }),
    ).toBeVisible();
    await expect(
      page.locator('label').filter({ hasText: 'Zingwoord' }),
    ).toBeVisible();
  });

  test('starts with no spelling topics and selects or clears a group without affecting others', async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 640 });
    await categoryTab(page, 'Taal').click();
    await page.locator('label').filter({ hasText: 'Spelling' }).first().click();
    const groups = page.getByText('Spellingcategorieën:').locator('..').locator('details');
    await expect(groups.locator('summary')).toHaveCount(6);
    for (const summary of await groups.locator('summary').all()) {
      await expect(summary).toContainText(/\(0\/\d+ gekozen\)/);
    }
    await expect(page.getByText('Kies minstens één categorie')).toBeVisible();
    await page.getByTestId('theme-selector').getByRole('button', { name: 'Ruimte' }).click();
    await expect(page.getByRole('button', { name: /Kies oefening en wereld/ })).toBeDisabled();

    const sounds = groups.filter({ has: page.locator('summary').filter({ hasText: 'Luisteren naar klanken' }) });
    const vowels = groups.filter({ has: page.locator('summary').filter({ hasText: 'Korte en lange klanken' }) });
    await sounds.locator('summary').click();
    await vowels.locator('summary').click();
    await vowels.getByRole('button', { name: 'Alles kiezen: Korte en lange klanken' }).click();
    await expect(vowels.locator('input:checked')).toHaveCount(4);
    await expect(page.getByRole('button', { name: /Start avontuur/ })).toBeEnabled();

    await sounds.locator('label').filter({ hasText: 'Hakwoord' }).click();
    await sounds.getByRole('button', { name: 'Alles kiezen: Luisteren naar klanken' }).click();
    await expect(sounds.locator('input:checked')).toHaveCount(9);
    await expect(sounds.locator('summary')).toContainText('(9/9 gekozen)');
    await sounds.getByRole('button', { name: 'Alles uitzetten: Luisteren naar klanken' }).click();
    await expect(sounds.locator('input:checked')).toHaveCount(0);
    await expect(vowels.locator('input:checked')).toHaveCount(4);
    await expect(page.getByRole('button', { name: /Start avontuur/ })).toBeEnabled();
    await expect.poll(async () => page.evaluate(() => JSON.parse(localStorage.getItem('super-dooltocht-user-settings')).spellingCategories))
      .toEqual([11, 17, 18, 19]);
    await page.reload();
    for (const emoji of ['🐶', '🍎', '⚽', '🌞']) {
      await page.getByRole('button', { name: emoji, exact: true }).click();
    }
    await page.getByRole('button', { name: 'Dit is mijn code! ✓' }).click();
    await vowels.locator('summary').click();
    await expect(vowels.locator('input:checked')).toHaveCount(4);
    await expect(sounds.locator('summary')).toContainText('(0/9 gekozen)');
    await vowels.getByRole('button', { name: 'Alles uitzetten: Korte en lange klanken' }).click();
    await expect(page.getByRole('button', { name: /Kies oefening en wereld/ })).toBeDisabled();
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
  });

  test('preserves spelling topics saved before the default changed', async ({ page }) => {
    await expect.poll(async () => page.evaluate(() => localStorage.getItem('super-dooltocht-user-settings'))).not.toBeNull();
    await page.evaluate(() => {
      const key = 'super-dooltocht-user-settings';
      const saved = JSON.parse(localStorage.getItem(key));
      localStorage.setItem(key, JSON.stringify({
        ...saved,
        exerciseCategory: 'taal',
        taalOps: { ...saved.taalOps, spelling: true },
        spellingCategories: [1, 2, 13],
      }));
    });
    await page.reload();
    for (const emoji of ['🐶', '🍎', '⚽', '🌞']) {
      await page.getByRole('button', { name: emoji, exact: true }).click();
    }
    await page.getByRole('button', { name: 'Dit is mijn code! ✓' }).click();
    await expect(page.locator('summary').filter({ hasText: 'Luisteren naar klanken' })).toContainText('(2/9 gekozen)');
    await expect(page.locator('summary').filter({ hasText: 'Woorden en zinnen maken' })).toContainText('(1/3 gekozen)');
  });

  test('keeps existing spelling choices while enabling a new grouped topic', async ({ page }) => {
    await categoryTab(page, 'Taal').click();
    await page.locator('label').filter({ hasText: 'Spelling' }).first().click();

    await page.locator('summary').filter({ hasText: 'Letters onthouden' }).click();
    await page.locator('summary').filter({ hasText: 'Luisteren naar klanken' }).click();
    const newTopic = page.locator('label').filter({ hasText: 'Ei of ij' });
    const existingTopic = page.locator('label').filter({ hasText: 'Hakwoord' });
    await expect(newTopic.locator('input')).not.toBeChecked();
    await existingTopic.click();
    await expect(existingTopic.locator('input')).toBeChecked();
    await newTopic.click();
    await existingTopic.click();

    await expect.poll(async () => page.evaluate(() => JSON.parse(localStorage.getItem('super-dooltocht-user-settings')).spellingCategories))
      .toContain(20);
    await page.reload();
    for (const emoji of ['🐶', '🍎', '⚽', '🌞']) {
      await page.getByRole('button', { name: emoji, exact: true }).click();
    }
    await page.getByRole('button', { name: 'Dit is mijn code! ✓' }).click();
    await expect(page.getByText('Spellingcategorieën:')).toBeVisible();
    await page.locator('summary').filter({ hasText: 'Letters onthouden' }).click();
    await expect(page.locator('label').filter({ hasText: 'Ei of ij' }).locator('input')).toBeChecked();
    await expect(page.locator('label').filter({ hasText: 'Hakwoord' }).locator('input')).not.toBeChecked();
  });

  test('Woordenschat shows theme vocabulary toggle', async ({ page }) => {
    await categoryTab(page, 'Taal').click();
    await page.locator('label').filter({ hasText: 'Woordenschat' }).click();

    await expect(
      page
        .locator('label')
        .filter({ hasText: 'Woorden van de gekozen wereld' }),
    ).toBeVisible();
  });

  test('Begrijpend lezen shows reading level options', async ({ page }) => {
    await categoryTab(page, 'Taal').click();
    await page.locator('label').filter({ hasText: 'Begrijpend lezen' }).click();

    await expect(
      page.locator('label').filter({ hasText: 'Korte teksten' }),
    ).toBeVisible();
    await expect(
      page.locator('label').filter({ hasText: 'Langere teksten' }),
    ).toBeVisible();
  });

  test('Engels shows level and direction options', async ({ page }) => {
    await categoryTab(page, 'Taal').click();
    await page
      .locator('label')
      .filter({ hasText: 'Leer Engelse woordjes' })
      .click();

    await expect(
      page.locator('label').filter({ hasText: 'Makkelijk' }),
    ).toBeVisible();
    await expect(
      page.locator('label').filter({ hasText: 'Nederlands → Engels' }),
    ).toBeVisible();
    await expect(
      page.locator('label').filter({ hasText: 'Beide richtingen' }),
    ).toBeVisible();
  });

  // ─── Adventure length ─────────────────────────────────────────────────────

  test('adventure length options are visible', async ({ page }) => {
    await expect(
      page
        .locator('label')
        .filter({ hasText: 'Red 2 vriendjes + 4 uitdagingen' }),
    ).toBeVisible();
    await expect(
      page
        .locator('label')
        .filter({ hasText: 'Red 4 vriendjes + 7 uitdagingen' }),
    ).toBeVisible();
    await expect(
      page
        .locator('label')
        .filter({ hasText: 'Red 6 vriendjes + 10 uitdagingen' }),
    ).toBeVisible();
    await expect(
      page.locator('label').filter({ hasText: '2 verdiepingen!' }),
    ).toBeVisible();
  });

  test('XL option shows 2 floors description', async ({ page }) => {
    await expect(
      page
        .locator('label')
        .filter({ hasText: 'Red 10 vriendjes + 16 uitdagingen' }),
    ).toBeVisible();
  });

  test('can select XL adventure length', async ({ page }) => {
    const xlLabel = page
      .locator('label')
      .filter({ hasText: 'Red 10 vriendjes' });
    await xlLabel.click();
    await expect(xlLabel).toHaveClass(/bg-amber-500/);
  });

  test('can select different adventure lengths', async ({ page }) => {
    const kortLabel = page
      .locator('label')
      .filter({ hasText: 'Red 2 vriendjes' });
    await kortLabel.click();
    await expect(kortLabel).toHaveClass(/bg-amber-500/);
  });

  // ─── Puzzels operations ───────────────────────────────────────────────────

  test('can switch to Puzzels category', async ({ page }) => {
    await categoryTab(page, 'Puzzels').click();

    await expect(
      page.locator('label').filter({ hasText: 'Sudoku' }),
    ).toBeVisible();
    await expect(
      page.locator('label').filter({ hasText: 'Tectonic' }),
    ).toBeVisible();
    await expect(
      page.locator('label').filter({ hasText: 'Binair' }),
    ).toBeVisible();
    await expect(
      page.locator('label').filter({ hasText: 'Schaken' }),
    ).toBeVisible();
  });

  test('toggling Sudoku shows level options', async ({ page }) => {
    await categoryTab(page, 'Puzzels').click();
    await page.locator('label').filter({ hasText: 'Sudoku' }).click();

    await expect(page.getByText('4×4 rooster')).toBeVisible();
  });

  // ─── Meetkunde operations ─────────────────────────────────────────────────

  test('can switch to Meten category', async ({ page }) => {
    await categoryTab(page, 'Meten').click();

    await expect(
      page.locator('label').filter({ hasText: 'Vormen' }).first(),
    ).toBeVisible();
    await expect(
      page.locator('label').filter({ hasText: 'Symmetrie' }),
    ).toBeVisible();
    await expect(
      page.locator('label').filter({ hasText: 'Omtrek & oppervlakte' }),
    ).toBeVisible();
    await expect(
      page.locator('label').filter({ hasText: 'Eenheden omrekenen' }),
    ).toBeVisible();
    await expect(
      page.locator('label').filter({ hasText: 'Coördinaten' }),
    ).toBeVisible();
  });

  test('toggling Vormen shows level options', async ({ page }) => {
    await categoryTab(page, 'Meten').click();
    // Vormen is enabled by default — level options should already be visible
    await expect(page.getByText('Basisvormen')).toBeVisible();
  });

  test('toggling Coördinaten shows level options', async ({ page }) => {
    await categoryTab(page, 'Meten').click();
    await page.locator('label').filter({ hasText: 'Coördinaten' }).click();

    await expect(page.getByText('Coördinaten:')).toBeVisible();
    await expect(
      page.locator('label').filter({ hasText: 'Moeilijk' }),
    ).toBeVisible();
  });

  // ─── Digitaal operations ──────────────────────────────────────────────────

  test('can switch to Digitaal category', async ({ page }) => {
    await categoryTab(page, 'Digitaal').click();

    await expect(
      page.locator('label').filter({ hasText: 'Computerkennis' }),
    ).toBeVisible();
    await expect(
      page.locator('label').filter({ hasText: 'Online veiligheid' }),
    ).toBeVisible();
    await expect(
      page.locator('label').filter({ hasText: 'Mediawijsheid' }),
    ).toBeVisible();
  });

  // ─── Topografie operations ────────────────────────────────────────────────

  test('can switch to Topo category', async ({ page }) => {
    await categoryTab(page, 'Topo').click();

    await expect(
      page.locator('label').filter({ hasText: 'Nederland' }),
    ).toBeVisible();
    await expect(
      page.locator('label').filter({ hasText: 'Europa' }),
    ).toBeVisible();
    await expect(
      page.locator('label').filter({ hasText: 'De wereld' }),
    ).toBeVisible();
  });

  test('toggling Nederland shows level options', async ({ page }) => {
    await categoryTab(page, 'Topo').click();
    // Nederland is enabled by default — level options should already be visible
    await expect(page.getByText('Steden, rivieren, landmarks')).toBeVisible();
  });

  // ─── Verkeer operations ───────────────────────────────────────────────────

  test('can switch to Verkeer category', async ({ page }) => {
    await categoryTab(page, 'Verkeer').click();

    await expect(
      page.locator('label').filter({ hasText: 'Verkeersborden' }),
    ).toBeVisible();
    await expect(
      page.locator('label').filter({ hasText: 'Verkeersregels' }),
    ).toBeVisible();
    await expect(
      page.locator('label').filter({ hasText: 'Voorrangssituaties' }),
    ).toBeVisible();
  });

  test('toggling Verkeersborden shows level options', async ({ page }) => {
    await categoryTab(page, 'Verkeer').click();
    // Verkeersborden is enabled by default — level options should already be visible
    await expect(page.getByText('Basisborden')).toBeVisible();
  });

  test('toggling Voorrangssituaties shows level options', async ({ page }) => {
    await categoryTab(page, 'Verkeer').click();
    await page
      .locator('label')
      .filter({ hasText: 'Voorrangssituaties' })
      .click();

    await expect(page.getByText('Voorrangssituaties:')).toBeVisible();
    await expect(
      page.locator('label').filter({ hasText: 'Moeilijk' }),
    ).toBeVisible();
  });

  // ─── World selection ──────────────────────────────────────────────────────

  test('theme worlds are visible', async ({ page }) => {
    await expect(page.getByText('Kies je wereld')).toBeVisible();
    // Check a few theme buttons
    await expect(
      page.locator('section button').filter({ hasText: 'Ruimte' }),
    ).toBeVisible();
    await expect(
      page.locator('section button').filter({ hasText: 'Oceaan' }),
    ).toBeVisible();
    await expect(
      page.locator('section button').filter({ hasText: 'Jungle' }),
    ).toBeVisible();
  });

  test('selecting a world highlights it', async ({ page }) => {
    const themeBtn = page
      .locator('section button')
      .filter({ hasText: 'Ruimte' });
    await themeBtn.click();
    await expect(themeBtn).toHaveClass(/ring-4/);
  });

  // ─── Start button ─────────────────────────────────────────────────────────

  test('start button is disabled without operation selected', async ({
    page,
  }) => {
    const startBtn = page.getByRole('button', {
      name: /Kies oefening en wereld/i,
    });
    await expect(startBtn).toBeDisabled();
  });

  test('start button says "Kies eerst een wereld" when operation selected but no theme', async ({
    page,
  }) => {
    await page.locator('label').filter({ hasText: 'Plussommen' }).click();
    const startBtn = page.getByRole('button', {
      name: /Kies eerst een wereld/i,
    });
    await expect(startBtn).toBeVisible();
  });

  test('start button is enabled with operation + world selected', async ({
    page,
  }) => {
    await page.locator('label').filter({ hasText: 'Plussommen' }).click();
    await page.locator('section button').filter({ hasText: 'Ruimte' }).click();

    const startBtn = page.getByRole('button', { name: /Start avontuur/i });
    await expect(startBtn).toBeEnabled();
  });

  // ─── Player emoji ─────────────────────────────────────────────────────────

  test('player emoji picker is visible', async ({ page }) => {
    await expect(page.getByText('Jouw karakter')).toBeVisible();
    await expect(page.getByRole('button', { name: 'kies 🤖' })).toBeVisible();
  });

  test('can select a different player emoji', async ({ page }) => {
    // Use exact match to avoid matching 🧙‍♂️
    const wizardBtn = page.getByRole('button', {
      name: 'kies 🧙',
      exact: true,
    });
    await wizardBtn.click();
    await expect(wizardBtn).toHaveClass(/bg-purple-500/);
  });

  // ─── Stats ────────────────────────────────────────────────────────────────

  test('shows stats badges', async ({ page }) => {
    await expect(page.locator('text=🏆').first()).toBeVisible();
    await expect(page.locator('text=🤝').first()).toBeVisible();
  });
});
