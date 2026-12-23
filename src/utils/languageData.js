// ============================================
// TAALDATA - Entry point
// ============================================
// Importeert en re-exporteert alle taaldata uit deelbestanden.

export {
  SPELLING_CATEGORIES,
  SPELLING_GROUPS,
  SPELLING_PUNCTUATION,
  SPELLING_WORDS,
} from './languageData/spellingData';
export { SPELLING_DICTATION, SPELLING_WRONG_SPELLINGS } from './languageData/spellingDictation';
export { SPELLING_VERBS, SPELLING_PAST_TENSE } from './languageData/spellingVerbs';
export { GENERAL_VOCABULARY } from './languageData/vocabularyData';
export { READING_TEXTS } from './languageData/readingData';
export { ENGLISH_VOCABULARY } from './languageData/englishData';
export { RIJM_SETS } from './languageData/rijmenData';
export {
  WOORDSOORTEN_DATA,
  WOORDSOORT_LABELS,
  WOORDSOORT_ICONS,
  WOORDSOORTEN_LEVEL_TYPES,
} from './languageData/woordsoortenData';
