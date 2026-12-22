import { describe, it, expect } from 'vitest';
import { readFileSync } from 'fs';
import { resolve } from 'path';

// ============================================
// Game Selection Logic Tests
//
// These test the getAvailableGameTypes function that will be
// extracted from ChallengeModal into utils/gameSelection.js.
// The logic determines which minigame types are available
// based on mathSettings.
// ============================================

// We import from the utility that will be created.
// Before extraction this file can be run to verify the extraction is correct.
import {
  getAvailableGameTypes,
  pickRandomGameType,
  GAME_NAMES,
} from '../gameSelection';
import { SPELLING_CATEGORIES } from '../languageData';

describe('getAvailableGameTypes', () => {
  it('offers an applicable spelling game for every individual topic', () => {
    for (const category of SPELLING_CATEGORIES) {
      const games = getAvailableGameTypes({
        enabledOperations: { spelling: true },
        spellingCategories: [category.id],
      });
      expect(games.length, category.name).toBeGreaterThan(0);
      expect(games.every((game) => game.startsWith('spelling')), category.name).toBe(true);
      if (category.gameType) expect(games).toEqual([category.gameType]);
    }
  });

  // ============================================
  // STANDARD MATH OPERATIONS
  // ============================================

  describe('Standard math operations', () => {
    it('should return standard games when add is enabled', () => {
      const settings = { enabledOperations: { add: true } };
      const types = getAvailableGameTypes(settings);

      expect(types).toContain('multiple-choice');
      expect(types).toContain('memory');
      expect(types).toContain('puzzle');
      expect(types).toContain('darts');
    });

    it('should return standard games when sub is enabled', () => {
      const settings = { enabledOperations: { sub: true } };
      const types = getAvailableGameTypes(settings);

      expect(types).toContain('multiple-choice');
      expect(types).toContain('memory');
      expect(types).toContain('puzzle');
      expect(types).toContain('darts');
    });

    it('should return standard games when mul is enabled', () => {
      const settings = { enabledOperations: { mul: true } };
      const types = getAvailableGameTypes(settings);

      expect(types).toContain('multiple-choice');
      expect(types).toContain('memory');
      expect(types).toContain('puzzle');
      expect(types).toContain('darts');
    });

    it('should return standard games when div is enabled', () => {
      const settings = { enabledOperations: { div: true } };
      const types = getAvailableGameTypes(settings);

      expect(types).toContain('multiple-choice');
      expect(types).toContain('memory');
      expect(types).toContain('puzzle');
      expect(types).toContain('darts');
    });

    it('should NOT include standard games when no standard ops enabled', () => {
      const settings = {
        enabledOperations: { add: false, sub: false, mul: false, money: true },
      };
      const types = getAvailableGameTypes(settings);

      expect(types).not.toContain('multiple-choice');
      expect(types).not.toContain('memory');
      expect(types).not.toContain('puzzle');
      expect(types).not.toContain('darts');
    });
  });

  describe('Story problem mode', () => {
    it('replaces standard games with the two story formats for arithmetic operations', () => {
      const types = getAvailableGameTypes({
        arithmeticMode: 'story',
        enabledOperations: { add: true },
      });

      expect(types).toContain('story-multiple-choice');
      expect(types).toContain('story-input');
      expect(types).not.toContain('multiple-choice');
      expect(types).not.toContain('memory');
      expect(types).not.toContain('puzzle');
      expect(types).not.toContain('darts');
    });

    it('keeps other enabled exercise games in story problem mode', () => {
      const types = getAvailableGameTypes({
        arithmeticMode: 'story',
        enabledOperations: { mul: true, money: true },
      });

      expect(types).toContain('story-multiple-choice');
      expect(types).toContain('story-input');
      expect(types).toContain('makeAmount');
      expect(types).not.toContain('multiple-choice');
    });

    it('does not add story formats when only other exercise types are enabled', () => {
      const types = getAvailableGameTypes({
        arithmeticMode: 'story',
        enabledOperations: { money: true, fractions: true },
      });

      expect(types).not.toContain('story-multiple-choice');
      expect(types).not.toContain('story-input');
      expect(types).toContain('makeAmount');
      expect(types).toContain('fractionIdentify');
    });
  });

  // ============================================
  // SPECIAL MATH TYPES
  // ============================================

  describe('Special math types', () => {
    it('should include placeValue when enabled', () => {
      const settings = { enabledOperations: { placeValue: true } };
      const types = getAvailableGameTypes(settings);

      expect(types).toContain('placeValue');
    });

    it('should include lovingHearts when enabled', () => {
      const settings = { enabledOperations: { lovingHearts: true } };
      const types = getAvailableGameTypes(settings);

      expect(types).toContain('lovingHearts');
    });
  });

  // ============================================
  // MONEY GAMES
  // ============================================

  describe('Money games', () => {
    it('should include all money games when money is enabled', () => {
      const settings = { enabledOperations: { money: true } };
      const types = getAvailableGameTypes(settings);

      expect(types).toContain('makeAmount');
      expect(types).toContain('countMoney');
      expect(types).toContain('smartPay');
      expect(types).toContain('change');
    });

    it('should NOT include money games when money is disabled', () => {
      const settings = { enabledOperations: { add: true, money: false } };
      const types = getAvailableGameTypes(settings);

      expect(types).not.toContain('makeAmount');
      expect(types).not.toContain('countMoney');
    });
  });

  // ============================================
  // CLOCK GAMES
  // ============================================

  describe('Clock games', () => {
    it('should include base clock games when clock is enabled', () => {
      const settings = { enabledOperations: { clock: true } };
      const types = getAvailableGameTypes(settings);

      expect(types).toContain('clockMultipleChoice');
      expect(types).toContain('clockMemory');
      expect(types).toContain('clockInput');
      expect(types).toContain('clockMatchAnalog');
    });

    it('should include clock24h when clock24h setting is true', () => {
      const settings = { enabledOperations: { clock: true }, clock24h: true };
      const types = getAvailableGameTypes(settings);

      expect(types).toContain('clock24h');
    });

    it('should NOT include clock24h when clock24h setting is false', () => {
      const settings = { enabledOperations: { clock: true }, clock24h: false };
      const types = getAvailableGameTypes(settings);

      expect(types).not.toContain('clock24h');
    });

    it('should include clockWords when clockWords setting is true', () => {
      const settings = { enabledOperations: { clock: true }, clockWords: true };
      const types = getAvailableGameTypes(settings);

      expect(types).toContain('clockWords');
    });

    it('should NOT include clockWords when clockWords setting is false', () => {
      const settings = {
        enabledOperations: { clock: true },
        clockWords: false,
      };
      const types = getAvailableGameTypes(settings);

      expect(types).not.toContain('clockWords');
    });
  });

  // ============================================
  // SPELLING GAMES
  // ============================================

  describe('Spelling games', () => {
    it('skips category games when only one spelling category is selected', () => {
      const settings = {
        enabledOperations: { spelling: true },
        spellingCategories: [1],
      };
      const types = getAvailableGameTypes(settings);

      expect(types).not.toContain('spellingCategoryMatch');
      expect(types).toContain('spellingTypeWord');
      expect(types).toContain('spellingChooseWord');
    });

    it('should include spellingConnect only when 2+ categories selected', () => {
      const settings1 = {
        enabledOperations: { spelling: true },
        spellingCategories: [1],
      };
      const types1 = getAvailableGameTypes(settings1);
      expect(types1).not.toContain('spellingConnect');

      const settings2 = {
        enabledOperations: { spelling: true },
        spellingCategories: [1, 2],
      };
      const types2 = getAvailableGameTypes(settings2);
      expect(types2).toContain('spellingConnect');
      expect(types2).toContain('spellingCategoryMatch');
    });

    it('should include spellingConnect with 3+ categories', () => {
      const settings = {
        enabledOperations: { spelling: true },
        spellingCategories: [1, 2, 3],
      };
      const types = getAvailableGameTypes(settings);
      expect(types).toContain('spellingConnect');
    });

    it('offers transformations and writing games for their selected topics', () => {
      const settingsWithout = {
        enabledOperations: { spelling: true },
        spellingCategories: [1, 2, 3],
      };
      expect(getAvailableGameTypes(settingsWithout)).not.toContain(
        'spellingTransform',
      );

      const settingsWith10 = {
        enabledOperations: { spelling: true },
        spellingCategories: [1, 10],
      };
      expect(getAvailableGameTypes(settingsWith10)).toContain(
        'spellingTransform',
      );

      const settingsWith9 = {
        enabledOperations: { spelling: true },
        spellingCategories: [9],
      };
      expect(getAvailableGameTypes(settingsWith9)).toContain(
        'spellingTransform',
      );
      expect(getAvailableGameTypes({ enabledOperations: { spelling: true }, spellingCategories: [29] }))
        .toEqual(['spellingTypeWord', 'spellingChooseWord', 'spellingTransform']);
    });

    it('runs the selected verb exercise without unrelated spelling games', () => {
      expect(getAvailableGameTypes({ enabledOperations: { spelling: true }, spellingCategories: [31] }))
        .toEqual(['spellingInfinitive']);
      expect(getAvailableGameTypes({ enabledOperations: { spelling: true }, spellingCategories: [32] }))
        .toEqual(['spellingFiniteVerb']);
      expect(getAvailableGameTypes({ enabledOperations: { spelling: true }, spellingCategories: [33] }))
        .toEqual(['spellingPunctuation']);
    });

    it('avoids category games when the selected topics overlap', () => {
      const types = getAvailableGameTypes({
        enabledOperations: { spelling: true },
        spellingCategories: [10, 19],
      });
      expect(types).not.toContain('spellingCategoryMatch');
      expect(types).not.toContain('spellingConnect');
      expect(types).toContain('spellingTypeWord');
      expect(types).toContain('spellingChooseWord');
      expect(types).toContain('spellingTransform');
    });
  });

  // ============================================
  // VOCABULARY GAMES
  // ============================================

  describe('Vocabulary games', () => {
    it('should include all vocabulary games when vocabulary is enabled', () => {
      const settings = { enabledOperations: { vocabulary: true } };
      const types = getAvailableGameTypes(settings);

      expect(types).toContain('vocabularyMatch');
      expect(types).toContain('vocabularyMemory');
      expect(types).toContain('vocabularyFillIn');
    });
  });

  // ============================================
  // READING GAMES
  // ============================================

  describe('Reading games', () => {
    it('should include all reading games when reading is enabled', () => {
      const settings = { enabledOperations: { reading: true } };
      const types = getAvailableGameTypes(settings);

      expect(types).toContain('readingComprehension');
      expect(types).toContain('readingTrueFalse');
    });
  });

  // ============================================
  // ENGLISH GAMES
  // ============================================

  describe('English games', () => {
    it('should include base english games at easy level', () => {
      const settings = {
        enabledOperations: { english: true },
        englishLevel: 'easy',
      };
      const types = getAvailableGameTypes(settings);

      expect(types).toContain('englishMultipleChoice');
      expect(types).toContain('englishMemory');
      expect(types).toContain('englishConnect');
      expect(types).not.toContain('englishTypeWord');
      expect(types).not.toContain('englishFillIn');
    });

    it('should include englishTypeWord and englishFillIn at medium level', () => {
      const settings = {
        enabledOperations: { english: true },
        englishLevel: 'medium',
      };
      const types = getAvailableGameTypes(settings);

      expect(types).toContain('englishTypeWord');
      expect(types).toContain('englishFillIn');
    });

    it('should include englishTypeWord and englishFillIn at hard level', () => {
      const settings = {
        enabledOperations: { english: true },
        englishLevel: 'hard',
      };
      const types = getAvailableGameTypes(settings);

      expect(types).toContain('englishTypeWord');
      expect(types).toContain('englishFillIn');
    });
  });

  // ============================================
  // TIME AWARENESS GAMES
  // ============================================

  describe('Time awareness games', () => {
    it('should include time awareness games when enabled with at least one subcategory', () => {
      const settings = {
        enabledOperations: { timeAwareness: true },
        timeAwarenessDagen: true,
        timeAwarenessMaanden: false,
        timeAwarenessSeizoen: false,
      };
      const types = getAvailableGameTypes(settings);

      expect(types).toContain('kalenderQuiz');
      expect(types).toContain('volgordeSorteer');
      expect(types).toContain('kalenderMemory');
    });

    it('should include seizoenenMatch only when seizoen is enabled', () => {
      const settingsNo = {
        enabledOperations: { timeAwareness: true },
        timeAwarenessDagen: true,
        timeAwarenessMaanden: false,
        timeAwarenessSeizoen: false,
      };
      const typesNo = getAvailableGameTypes(settingsNo);
      expect(typesNo).not.toContain('seizoenenMatch');

      const settingsYes = {
        enabledOperations: { timeAwareness: true },
        timeAwarenessDagen: false,
        timeAwarenessMaanden: false,
        timeAwarenessSeizoen: true,
      };
      const typesYes = getAvailableGameTypes(settingsYes);
      expect(typesYes).toContain('seizoenenMatch');
    });

    it('should NOT include time awareness games when all subcategories disabled', () => {
      const settings = {
        enabledOperations: { timeAwareness: true },
        timeAwarenessDagen: false,
        timeAwarenessMaanden: false,
        timeAwarenessSeizoen: false,
      };
      const types = getAvailableGameTypes(settings);

      expect(types).not.toContain('kalenderQuiz');
      expect(types).not.toContain('volgordeSorteer');
      expect(types).not.toContain('kalenderMemory');
    });
  });

  // ============================================
  // TIME CALCULATION GAMES
  // ============================================

  describe('Time calculation games', () => {
    it('should include all time calculation games for non-daysWeeks levels', () => {
      const settings = {
        enabledOperations: { timeCalculation: true },
        timeCalcLevel: 'wholeHours',
      };
      const types = getAvailableGameTypes(settings);

      expect(types).toContain('klokVooruit');
      expect(types).toContain('tijdsduurQuiz');
      expect(types).toContain('omrekenMemory');
      expect(types).toContain('tijdRekenen');
      expect(types).toContain('klokRekenen');
    });

    it('should exclude klokRekenen for daysWeeks level', () => {
      const settings = {
        enabledOperations: { timeCalculation: true },
        timeCalcLevel: 'daysWeeks',
      };
      const types = getAvailableGameTypes(settings);

      expect(types).toContain('klokVooruit');
      expect(types).toContain('tijdsduurQuiz');
      expect(types).toContain('omrekenMemory');
      expect(types).toContain('tijdRekenen');
      expect(types).not.toContain('klokRekenen');
    });
  });

  // ============================================
  // PUZZLE GAMES
  // ============================================

  describe('Puzzle games', () => {
    it('should include sudoku when enabled', () => {
      const settings = { enabledOperations: { sudoku: true } };
      const types = getAvailableGameTypes(settings);

      expect(types).toContain('sudoku');
    });

    it('should include tectonic when enabled', () => {
      const settings = { enabledOperations: { tectonic: true } };
      const types = getAvailableGameTypes(settings);

      expect(types).toContain('tectonic');
    });

    it('should include binary when enabled', () => {
      const settings = { enabledOperations: { binary: true } };
      const types = getAvailableGameTypes(settings);

      expect(types).toContain('binary');
    });

    it('should include chess when enabled', () => {
      const settings = { enabledOperations: { chess: true } };
      const types = getAvailableGameTypes(settings);

      expect(types).toContain('chess');
    });

    it('should NOT include puzzle games when disabled', () => {
      const settings = {
        enabledOperations: {
          sudoku: false,
          tectonic: false,
          binary: false,
          chess: false,
          add: true,
        },
      };
      const types = getAvailableGameTypes(settings);

      expect(types).not.toContain('sudoku');
      expect(types).not.toContain('tectonic');
      expect(types).not.toContain('binary');
      expect(types).not.toContain('chess');
    });

    it('should include multiple puzzle types when multiple enabled', () => {
      const settings = {
        enabledOperations: { sudoku: true, binary: true, chess: true },
      };
      const types = getAvailableGameTypes(settings);

      expect(types).toContain('sudoku');
      expect(types).toContain('binary');
      expect(types).toContain('chess');
      expect(types).not.toContain('tectonic');
      expect(types.length).toBe(3);
    });

    it('should combine puzzle games with other categories', () => {
      const settings = {
        enabledOperations: { add: true, sudoku: true },
      };
      const types = getAvailableGameTypes(settings);

      expect(types).toContain('multiple-choice');
      expect(types).toContain('sudoku');
      expect(types.length).toBe(5); // 4 standard + 1 sudoku
    });
  });

  // ============================================
  // RIJMEN GAMES
  // ============================================

  describe('Rijmen games', () => {
    it('should include rijmMatch and rijmMemory when rijmen is enabled', () => {
      const settings = { enabledOperations: { rijmen: true } };
      const types = getAvailableGameTypes(settings);

      expect(types).toContain('rijmMatch');
      expect(types).toContain('rijmMemory');
    });

    it('should NOT include rijm games when rijmen is disabled', () => {
      const settings = { enabledOperations: { add: true } };
      const types = getAvailableGameTypes(settings);

      expect(types).not.toContain('rijmMatch');
      expect(types).not.toContain('rijmMemory');
    });
  });

  // ============================================
  // WOORDSOORTEN GAMES
  // ============================================

  describe('Woordsoorten games', () => {
    it('should include all woordsoorten games when woordsoorten is enabled', () => {
      const settings = { enabledOperations: { woordsoorten: true } };
      const types = getAvailableGameTypes(settings);

      expect(types).toContain('woordsoortKies');
      expect(types).toContain('woordsoortSorteer');
      expect(types).toContain('woordsoortMemory');
    });

    it('should NOT include woordsoorten games when woordsoorten is disabled', () => {
      const settings = { enabledOperations: { add: true } };
      const types = getAvailableGameTypes(settings);

      expect(types).not.toContain('woordsoortKies');
      expect(types).not.toContain('woordsoortSorteer');
      expect(types).not.toContain('woordsoortMemory');
    });
  });

  // ============================================
  // FRACTION GAMES
  // ============================================

  describe('Fraction games', () => {
    it('should include fractionIdentify, fractionCompare and fractionMemory when fractions is enabled', () => {
      const settings = { enabledOperations: { fractions: true } };
      const types = getAvailableGameTypes(settings);

      expect(types).toContain('fractionIdentify');
      expect(types).toContain('fractionCompare');
      expect(types).toContain('fractionMemory');
    });

    it('should NOT include fraction games when fractions is disabled', () => {
      const settings = { enabledOperations: { add: true } };
      const types = getAvailableGameTypes(settings);

      expect(types).not.toContain('fractionIdentify');
      expect(types).not.toContain('fractionCompare');
      expect(types).not.toContain('fractionMemory');
    });
  });

  // ============================================
  // FALLBACK
  // ============================================

  describe('Fallback behavior', () => {
    it('should fallback to multiple-choice when nothing is enabled', () => {
      const settings = { enabledOperations: {} };
      const types = getAvailableGameTypes(settings);

      expect(types).toContain('multiple-choice');
      expect(types.length).toBe(1);
    });

    it('should fallback to multiple-choice with null settings', () => {
      const types = getAvailableGameTypes(null);

      expect(types).toContain('multiple-choice');
    });

    it('should fallback to multiple-choice with undefined settings', () => {
      const types = getAvailableGameTypes(undefined);

      expect(types).toContain('multiple-choice');
    });
  });

  // ============================================
  // COMBINED OPERATIONS
  // ============================================

  describe('Combined operations', () => {
    it('should combine standard games with money games', () => {
      const settings = { enabledOperations: { add: true, money: true } };
      const types = getAvailableGameTypes(settings);

      // Should have standard + money
      expect(types).toContain('multiple-choice');
      expect(types).toContain('makeAmount');
      expect(types.length).toBe(8); // 4 standard + 4 money
    });

    it('should combine multiple categories', () => {
      const settings = {
        enabledOperations: { add: true, placeValue: true, lovingHearts: true },
      };
      const types = getAvailableGameTypes(settings);

      expect(types).toContain('multiple-choice');
      expect(types).toContain('placeValue');
      expect(types).toContain('lovingHearts');
      expect(types.length).toBe(6); // 4 standard + 1 placeValue + 1 lovingHearts
    });

    it('should handle all operations enabled at once', () => {
      const settings = {
        enabledOperations: {
          add: true,
          sub: true,
          mul: true,
          div: true,
          placeValue: true,
          lovingHearts: true,
          money: true,
          clock: true,
          spelling: true,
          vocabulary: true,
          reading: true,
          english: true,
          timeAwareness: true,
          timeCalculation: true,
          sudoku: true,
          tectonic: true,
          binary: true,
          chess: true,
          rijmen: true,
          woordsoorten: true,
          fractions: true,
          vormen: true,
          symmetrie: true,
          eenheden: true,
          omtrekOppervlakte: true,
          computerkennis: true,
          veiligheid: true,
          mediawijsheid: true,
          nederland: true,
          europa: true,
          wereld: true,
          borden: true,
          regels: true,
          windrichtingen: true,
        },
        clock24h: true,
        clockWords: true,
        spellingCategories: [1, 2, 3],
        englishLevel: 'hard',
        timeAwarenessDagen: true,
        timeAwarenessMaanden: true,
        timeAwarenessSeizoen: true,
        timeCalcLevel: 'wholeHours',
      };
      const types = getAvailableGameTypes(settings);

      // Should include types from all categories
      expect(types.length).toBeGreaterThan(40);
      expect(types).toContain('multiple-choice');
      expect(types).toContain('makeAmount');
      expect(types).toContain('clockMultipleChoice');
      expect(types).toContain('clock24h');
      expect(types).toContain('clockWords');
      expect(types).toContain('spellingConnect');
      expect(types).toContain('vocabularyMatch');
      expect(types).toContain('readingComprehension');
      expect(types).toContain('englishTypeWord');
      expect(types).toContain('kalenderQuiz');
      expect(types).toContain('seizoenenMatch');
      expect(types).toContain('klokRekenen');
      expect(types).toContain('sudoku');
      expect(types).toContain('tectonic');
      expect(types).toContain('binary');
      expect(types).toContain('chess');
      expect(types).toContain('rijmMatch');
      expect(types).toContain('rijmMemory');
      expect(types).toContain('woordsoortKies');
      expect(types).toContain('woordsoortSorteer');
      expect(types).toContain('woordsoortMemory');
      expect(types).toContain('fractionIdentify');
      expect(types).toContain('fractionCompare');
      expect(types).toContain('fractionMemory');
      // Meetkunde
      expect(types).toContain('vormenQuiz');
      expect(types).toContain('symmetrieQuiz');
      expect(types).toContain('eenhedenQuiz');
      expect(types).toContain('omtrekOppervlakteQuiz');
      // Digitaal
      expect(types).toContain('digitaalQuiz');
      expect(types).toContain('digitaalMemory');
      expect(types).toContain('digitaalConnect');
      expect(types).toContain('veiligheidQuiz');
      expect(types).toContain('mediawijsheidQuiz');
      // Topografie
      expect(types).toContain('topoNederlandQuiz');
      expect(types).toContain('topoEuropaKaart');
      expect(types).toContain('topoWereldMemory');
      expect(types).toContain('windrichtingenKompas');
      // Verkeer
      expect(types).toContain('verkeerBordenQuiz');
      expect(types).toContain('verkeerRegelsQuiz');
    });
  });

  describe('Meetkunde games', () => {
    it('should include vormen games when vormen is enabled', () => {
      const types = getAvailableGameTypes({
        enabledOperations: { vormen: true },
      });
      expect(types).toContain('vormenQuiz');
      expect(types).toContain('vormenMemory');
    });

    it('should include symmetrieQuiz when symmetrie is enabled', () => {
      const types = getAvailableGameTypes({
        enabledOperations: { symmetrie: true },
      });
      expect(types).toContain('symmetrieQuiz');
      expect(types).not.toContain('vormenQuiz');
    });

    it('should include eenheden games when eenheden is enabled', () => {
      const types = getAvailableGameTypes({
        enabledOperations: { eenheden: true },
      });
      expect(types).toContain('eenhedenQuiz');
      expect(types).toContain('eenhedenMemory');
    });

    it('should include omtrekOppervlakteQuiz when omtrekOppervlakte is enabled', () => {
      const types = getAvailableGameTypes({
        enabledOperations: { omtrekOppervlakte: true },
      });
      expect(types).toContain('omtrekOppervlakteQuiz');
    });

    it('should include coordinaten games when coordinaten is enabled', () => {
      const types = getAvailableGameTypes({
        enabledOperations: { coordinaten: true },
      });
      expect(types).toContain('coordinaatQuiz');
      expect(types).toContain('coordinaatMemory');
      expect(types).toContain('routeQuiz');
    });

    it('should combine multiple meetkunde sub-categories', () => {
      const types = getAvailableGameTypes({
        enabledOperations: {
          vormen: true,
          symmetrie: true,
          eenheden: true,
          omtrekOppervlakte: true,
          coordinaten: true,
        },
      });
      expect(types).toContain('vormenQuiz');
      expect(types).toContain('vormenMemory');
      expect(types).toContain('symmetrieQuiz');
      expect(types).toContain('eenhedenQuiz');
      expect(types).toContain('eenhedenMemory');
      expect(types).toContain('omtrekOppervlakteQuiz');
      expect(types).toContain('coordinaatQuiz');
      expect(types).toContain('coordinaatMemory');
      expect(types).toContain('routeQuiz');
      expect(types.length).toBe(9);
    });
  });

  describe('Digitale geletterdheid games', () => {
    it('should include digitaal games when computerkennis is enabled', () => {
      const types = getAvailableGameTypes({
        enabledOperations: { computerkennis: true },
      });
      expect(types).toContain('digitaalQuiz');
      expect(types).toContain('digitaalMemory');
      expect(types).toContain('digitaalConnect');
    });

    it('should include veiligheidQuiz when veiligheid is enabled', () => {
      const types = getAvailableGameTypes({
        enabledOperations: { veiligheid: true },
      });
      expect(types).toContain('veiligheidQuiz');
      expect(types).not.toContain('mediawijsheidQuiz');
    });

    it('should include mediawijsheidQuiz when mediawijsheid is enabled', () => {
      const types = getAvailableGameTypes({
        enabledOperations: { mediawijsheid: true },
      });
      expect(types).toContain('mediawijsheidQuiz');
      expect(types).not.toContain('veiligheidQuiz');
    });

    it('should include all digitaal games when all three are enabled', () => {
      const types = getAvailableGameTypes({
        enabledOperations: {
          computerkennis: true,
          veiligheid: true,
          mediawijsheid: true,
        },
      });
      expect(types).toContain('digitaalQuiz');
      expect(types).toContain('digitaalMemory');
      expect(types).toContain('digitaalConnect');
      expect(types).toContain('veiligheidQuiz');
      expect(types).toContain('mediawijsheidQuiz');
    });
  });

  describe('Topografie games', () => {
    it('should include Nederland games when nederland is enabled', () => {
      const types = getAvailableGameTypes({
        enabledOperations: { nederland: true },
      });
      expect(types).toContain('topoNederlandQuiz');
      expect(types).toContain('topoNederlandMemory');
      expect(types).toContain('topoNederlandKaart');
    });

    it('should include Europa games when europa is enabled', () => {
      const types = getAvailableGameTypes({
        enabledOperations: { europa: true },
      });
      expect(types).toContain('topoEuropaQuiz');
      expect(types).toContain('topoEuropaMemory');
      expect(types).toContain('topoEuropaKaart');
    });

    it('should include Wereld games when wereld is enabled', () => {
      const types = getAvailableGameTypes({
        enabledOperations: { wereld: true },
      });
      expect(types).toContain('topoWereldQuiz');
      expect(types).toContain('topoWereldMemory');
      expect(types).toContain('topoWereldKaart');
    });

    it('should combine all sub-categories', () => {
      const types = getAvailableGameTypes({
        enabledOperations: { nederland: true, europa: true, wereld: true },
      });
      expect(types.length).toBe(9);
    });

    it('should include windrichtingen game when windrichtingen is enabled', () => {
      const types = getAvailableGameTypes({
        enabledOperations: { windrichtingen: true },
      });
      expect(types).toContain('windrichtingenKompas');
      expect(types).toHaveLength(1);
    });

    it('should combine windrichtingen with other topo sub-categories', () => {
      const types = getAvailableGameTypes({
        enabledOperations: {
          windrichtingen: true,
          nederland: true,
          europa: true,
          wereld: true,
        },
      });
      expect(types).toContain('windrichtingenKompas');
      expect(types.length).toBe(10);
    });
  });

  describe('Verkeer games', () => {
    it('should include borden games when borden is enabled', () => {
      const types = getAvailableGameTypes({
        enabledOperations: { borden: true },
      });
      expect(types).toContain('verkeerBordenQuiz');
      expect(types).toContain('verkeerBordenMemory');
    });

    it('should include regels games when regels is enabled', () => {
      const types = getAvailableGameTypes({
        enabledOperations: { regels: true },
      });
      expect(types).toContain('verkeerRegelsQuiz');
      expect(types).toContain('verkeerRegelsMemory');
    });

    it('should combine borden + regels', () => {
      const types = getAvailableGameTypes({
        enabledOperations: { borden: true, regels: true },
      });
      expect(types.length).toBe(4);
    });
  });
});

// ============================================
// GAME_NAMES
// ============================================

describe('GAME_NAMES', () => {
  it('should have a display name for every possible game type', () => {
    const allGameTypes = [
      'multiple-choice',
      'story-multiple-choice',
      'story-input',
      'memory',
      'puzzle',
      'darts',
      'placeValue',
      'lovingHearts',
      'makeAmount',
      'countMoney',
      'smartPay',
      'change',
      'clockMultipleChoice',
      'clockMemory',
      'clockInput',
      'clockMatchAnalog',
      'clock24h',
      'clockWords',
      'spellingCategoryMatch',
      'spellingConnect',
      'spellingTypeWord',
      'spellingTransform',
      'vocabularyMatch',
      'vocabularyMemory',
      'vocabularyFillIn',
      'readingComprehension',
      'readingTrueFalse',
      'englishMultipleChoice',
      'englishMemory',
      'englishTypeWord',
      'englishFillIn',
      'englishConnect',
      'kalenderQuiz',
      'volgordeSorteer',
      'seizoenenMatch',
      'kalenderMemory',
      'klokVooruit',
      'tijdsduurQuiz',
      'omrekenMemory',
      'tijdRekenen',
      'klokRekenen',
      'sudoku',
      'tectonic',
      'binary',
      'chess',
      'rijmMatch',
      'rijmMemory',
      'woordsoortKies',
      'woordsoortSorteer',
      'woordsoortMemory',
      'fractionIdentify',
      'fractionCompare',
      'fractionMemory',
      'windrichtingenKompas',
    ];

    for (const type of allGameTypes) {
      expect(GAME_NAMES[type]).toBeDefined();
      expect(typeof GAME_NAMES[type]).toBe('string');
      expect(GAME_NAMES[type].length).toBeGreaterThan(0);
    }
  });
});

// ============================================
// ROUND-ROBIN GAME TYPE SELECTION
// ============================================

describe('pickRandomGameType (round-robin)', () => {
  // Helper: simuleert het voltooien van een challenge door het gekozen type
  // toe te voegen aan playedTypes (net als MazeGame.handleChallengeComplete).
  const pickAndComplete = (settings, playedTypes) => {
    const chosen = pickRandomGameType(settings, playedTypes);
    playedTypes.push(chosen);
    return chosen;
  };

  it('should pick from available types', () => {
    const settings = { enabledOperations: { add: true } };
    const playedTypes = [];
    const type = pickRandomGameType(settings, playedTypes);

    expect(['multiple-choice', 'memory', 'puzzle', 'darts']).toContain(type);
  });

  it('should not mutate playedTypes (caller is responsible for tracking)', () => {
    const settings = { enabledOperations: { add: true } };
    const playedTypes = [];

    pickRandomGameType(settings, playedTypes);
    expect(playedTypes.length).toBe(0);
  });

  it('should avoid already-played types', () => {
    const settings = { enabledOperations: { add: true } };
    const playedTypes = [];

    pickAndComplete(settings, playedTypes);
    expect(playedTypes.length).toBe(1);

    pickAndComplete(settings, playedTypes);
    expect(playedTypes.length).toBe(2);

    // Both entries should be different
    expect(playedTypes[0]).not.toBe(playedTypes[1]);
  });

  it('should not repeat a type until all types are played', () => {
    const settings = { enabledOperations: { add: true } };
    const playedTypes = [];

    // Standard games: 4 types (multiple-choice, memory, puzzle, darts)
    const results = [];
    for (let i = 0; i < 4; i++) {
      results.push(pickAndComplete(settings, playedTypes));
    }

    // All 4 should be unique
    const unique = new Set(results);
    expect(unique.size).toBe(4);
  });

  it('should reset and start a new round after all types are played', () => {
    const settings = { enabledOperations: { add: true } };
    const playedTypes = [];

    // Play all 4 types
    for (let i = 0; i < 4; i++) {
      pickAndComplete(settings, playedTypes);
    }
    expect(playedTypes.length).toBe(4);

    // 5th pick should reset and pick a new one
    const fifth = pickAndComplete(settings, playedTypes);
    expect(['multiple-choice', 'memory', 'puzzle', 'darts']).toContain(fifth);
    // After reset, playedTypes should have 1 entry
    expect(playedTypes.length).toBe(1);
  });

  it('should work correctly over multiple full rounds', () => {
    const settings = { enabledOperations: { add: true } };
    const playedTypes = [];

    // Play 3 full rounds (12 picks)
    for (let round = 0; round < 3; round++) {
      const roundResults = [];
      for (let i = 0; i < 4; i++) {
        roundResults.push(pickAndComplete(settings, playedTypes));
      }
      // Each round should contain all 4 unique types
      const unique = new Set(roundResults);
      expect(unique.size).toBe(4);
    }
  });

  it('should work with a larger pool of game types', () => {
    const settings = { enabledOperations: { add: true, money: true } };
    const playedTypes = [];
    const available = getAvailableGameTypes(settings);

    // Play all available types
    const results = [];
    for (let i = 0; i < available.length; i++) {
      results.push(pickAndComplete(settings, playedTypes));
    }

    // All should be unique
    const unique = new Set(results);
    expect(unique.size).toBe(available.length);
  });

  it('should fallback to pure random when no playedTypes array provided', () => {
    const settings = { enabledOperations: { add: true } };
    // Should not crash when called without playedTypes
    const type = pickRandomGameType(settings);
    expect(['multiple-choice', 'memory', 'puzzle', 'darts']).toContain(type);
  });

  it('should give same type again if challenge was not completed', () => {
    const settings = { enabledOperations: { add: true } };
    const playedTypes = [];

    // Pick without completing (child walked away)
    const first = pickRandomGameType(settings, playedTypes);
    // playedTypes is still empty, so the same type is still in the pool
    expect(playedTypes.length).toBe(0);

    // Pick again - first type is still available since it was never tracked
    // Over many attempts, we should see 'first' appear again
    const attempts = new Set();
    for (let i = 0; i < 50; i++) {
      attempts.add(pickRandomGameType(settings, playedTypes));
    }
    expect(attempts.has(first)).toBe(true);
  });
});

describe('BossBattleModal GAME_COMPONENTS parity', () => {
  function extractGameComponentKeys(filePath) {
    const src = readFileSync(resolve(__dirname, filePath), 'utf-8');
    const keys = [];
    for (const m of src.matchAll(/^\s*'([^']+)':\s*lazy\(/gm)) {
      keys.push(m[1]);
    }
    return keys;
  }

  it('should register every game type from ChallengeModal', () => {
    const challengeKeys = extractGameComponentKeys(
      '../../components/minigames/ChallengeModal.jsx',
    );
    const bossKeys = extractGameComponentKeys(
      '../../components/maze/modals/BossBattleModal.jsx',
    );

    expect(challengeKeys.length).toBeGreaterThan(0);
    expect(bossKeys.length).toBeGreaterThan(0);

    const missingInBoss = challengeKeys.filter((k) => !bossKeys.includes(k));
    expect(
      missingInBoss,
      `BossBattleModal is missing game types: ${missingInBoss.join(', ')}`,
    ).toEqual([]);
  });
});
