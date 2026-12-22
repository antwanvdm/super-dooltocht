import { generateMathProblem } from './difficultyAdapter';

export const STORY_PROBLEM_NAMES = [
  'Sam',
  'Noor',
  'Mila',
  'Yassin',
  'Jayden',
  'Aisha',
  'Luca',
  'Sophie',
  'Daan',
  'Fatima',
  'Alex',
];

export const STORY_PROBLEM_QUANTITIES = [
  {
    singular: 'appel',
    plural: 'appels',
    location: 'In de boomgaard',
    add: (name, amount) => `${name} plukt er samen met anderen ${amount} bij.`,
    remove: (name, amount) => `${name} haalt er ${amount} weg voor de verkoop.`,
    group: 'krat',
  },
  {
    singular: 'sticker',
    plural: 'stickers',
    location: 'In de voorraadkast op school',
    add: (name, amount) => `${name} legt er ${amount} bij.`,
    remove: (name, amount) => `${name} deelt er samen met anderen ${amount} uit.`,
    group: 'doos',
  },
  {
    singular: 'knikker',
    plural: 'knikkers',
    location: 'In de speelgoedwinkel',
    add: (name, amount) => `${name} legt er ${amount} bij.`,
    remove: (name, amount) => `${name} haalt er ${amount} weg.`,
    group: 'zak',
  },
  {
    singular: 'boek',
    plural: 'boeken',
    location: 'In de bibliotheek',
    add: (name, amount) => `${name} legt er ${amount} bij.`,
    remove: (name, amount) => `${name} haalt er ${amount} weg.`,
    group: 'doos',
  },
  {
    singular: 'koekje',
    plural: 'koekjes',
    location: 'In de bakkerij',
    add: (name, amount) => `${name} bakt er samen met anderen ${amount} bij.`,
    remove: (name, amount) => `${name} haalt er ${amount} weg voor de verkoop.`,
    group: 'doos',
  },
  {
    singular: 'potlood',
    plural: 'potloden',
    location: 'In de voorraadkast op school',
    add: (name, amount) => `${name} legt er ${amount} bij.`,
    remove: (name, amount) => `${name} deelt er samen met anderen ${amount} uit.`,
    group: 'doos',
  },
  {
    singular: 'blokje',
    plural: 'blokjes',
    location: 'In de speelgoedwinkel',
    add: (name, amount) => `${name} legt er ${amount} bij.`,
    remove: (name, amount) => `${name} haalt er ${amount} weg.`,
    group: 'doos',
  },
  {
    singular: 'kleine bal',
    plural: 'kleine ballen',
    location: 'In de speelgoedwinkel',
    add: (name, amount) => `${name} legt er ${amount} bij.`,
    remove: (name, amount) => `${name} haalt er ${amount} weg.`,
    group: 'mand',
  },
  {
    singular: 'schelp',
    plural: 'schelpen',
    location: 'In het museum',
    add: (name, amount) => `${name} legt er ${amount} bij.`,
    remove: (name, amount) => `${name} haalt er ${amount} weg.`,
    group: 'mand',
  },
  {
    singular: 'lege ballon',
    plural: 'lege ballonnen',
    location: 'In de feestwinkel',
    add: (name, amount) => `${name} legt er ${amount} bij.`,
    remove: (name, amount) => `${name} haalt er ${amount} weg.`,
    group: 'zak',
  },
  {
    singular: 'kaart',
    plural: 'kaarten',
    location: 'In de voorraadkast op school',
    add: (name, amount) => `${name} legt er ${amount} bij.`,
    remove: (name, amount) => `${name} deelt er samen met anderen ${amount} uit.`,
    group: 'tas',
  },
];

const STORY_PROBLEM_GROUPS = {
  doos: { singular: 'doos', plural: 'dozen', each: 'Elke' },
  zak: { singular: 'zak', plural: 'zakken', each: 'Elke' },
  mand: { singular: 'mand', plural: 'manden', each: 'Elke' },
  tas: { singular: 'tas', plural: 'tassen', each: 'Elke' },
  krat: { singular: 'krat', plural: 'kratten', each: 'Elk' },
};

const randomItem = (items) => items[Math.floor(Math.random() * items.length)];
const amountOf = (amount, singular, plural) =>
  `${amount} ${amount === 1 ? singular : plural}`;

export const generateStoryProblem = (mathSettings) => {
  const enabled = mathSettings?.enabledOperations || {};
  const operations = {
    add: Boolean(enabled.add),
    sub: Boolean(enabled.sub),
    mul: Boolean(enabled.mul),
    div: Boolean(enabled.div),
  };

  if (!Object.values(operations).some(Boolean)) {
    throw new Error('Verhaaltjessommen vereisen minstens één bewerking.');
  }

  const arithmeticProblem = generateMathProblem({
    ...mathSettings,
    enabledOperations: operations,
  });
  if (
    !Array.isArray(arithmeticProblem.operands) ||
    arithmeticProblem.operands.length !== 2 ||
    arithmeticProblem.operands.some((operand) => !Number.isFinite(operand))
  ) {
    throw new Error(
      `De gegenereerde ${arithmeticProblem.type}som bevat geen geldige getallen.`,
    );
  }

  const [first, second] = arithmeticProblem.operands;
  const name = randomItem(STORY_PROBLEM_NAMES);
  let question;

  switch (arithmeticProblem.type) {
    case 'addition': {
      const quantity = randomItem(STORY_PROBLEM_QUANTITIES);
      question = `${quantity.location} ${first === 1 ? 'ligt' : 'liggen'} ${amountOf(first, quantity.singular, quantity.plural)}. ${quantity.add(name, second)} Hoeveel ${quantity.plural} liggen er nu?`;
      break;
    }
    case 'subtraction': {
      const quantity = randomItem(STORY_PROBLEM_QUANTITIES);
      question = `${quantity.location} ${first === 1 ? 'ligt' : 'liggen'} ${amountOf(first, quantity.singular, quantity.plural)}. ${quantity.remove(name, second)} Hoeveel ${quantity.plural} liggen er nog?`;
      break;
    }
    case 'multiplication': {
      const quantity = randomItem(STORY_PROBLEM_QUANTITIES);
      const group = STORY_PROBLEM_GROUPS[quantity.group];
      question = `${name} heeft ${amountOf(first, group.singular, group.plural)}. ${group.each} ${group.singular} bevat ${amountOf(second, quantity.singular, quantity.plural)}. Hoeveel ${quantity.plural} zijn dat samen?`;
      break;
    }
    case 'division': {
      const quantity = randomItem(STORY_PROBLEM_QUANTITIES);
      const group = STORY_PROBLEM_GROUPS[quantity.group];
      question = `${name} verdeelt ${amountOf(first, quantity.singular, quantity.plural)} eerlijk over ${amountOf(second, group.singular, group.plural)}. Hoeveel ${quantity.plural} komen er in ${group.each.toLowerCase()} ${group.singular}?`;
      break;
    }
    default:
      throw new Error(`Onverwachte bewerking voor verhaaltjessommen: ${arithmeticProblem.type}`);
  }

  return {
    question,
    name,
    answer: arithmeticProblem.answer,
    operation: arithmeticProblem.type,
    operands: arithmeticProblem.operands,
  };
};
