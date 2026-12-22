// ============================================
// RIJMDATA – Clusters van rijmende woorden
// ============================================
// Elk cluster bevat woorden die op elkaar rijmen.
// De minigame kiest 1 doelwoord en mengt het juiste rijmwoord
// met afleiders uit andere clusters.

export const RIJM_SETS = [
  // Eenvoudige rijmen (groep 3-4)
  ['kat', 'mat', 'lat', 'rat', 'vat'],
  ['huis', 'muis', 'pluis', 'kruis', 'sluis'],
  ['boom', 'room', 'droom', 'stroom'],
  ['vis', 'mis', 'nis', 'gis', 'dis'],
  ['been', 'steen', 'teen', 'geen', 'meen'],
  ['maan', 'baan', 'kraan', 'laan', 'haan'],
  ['boot', 'noot', 'groot', 'sloot', 'poot'],
  ['zon', 'ton', 'bon', 'kon', 'won'],
  ['roos', 'boos', 'doos', 'poos', 'loos'],
  ['kip', 'lip', 'tip', 'schip', 'dip'],
  ['beer', 'meer', 'weer', 'peer', 'keer'],
  ['hond', 'mond', 'grond', 'rond', 'pond'],
  ['paard', 'kaart', 'taart', 'baard', 'staart', 'waard', 'haard', 'vaart'],
  ['dak', 'zak', 'bak', 'pak', 'tak'],
  ['bed', 'pet', 'net', 'vet', 'wet', 'red'],

  // Middel (groep 4-5)
  ['bal', 'val', 'mal', 'stal', 'dal'],
  ['kast', 'vast', 'last', 'mast', 'gast'],
  ['ring', 'ding', 'zing', 'spring', 'kring'],
  ['berk', 'perk', 'werk', 'kerk', 'sterk'],
  ['hart', 'start', 'zwart', 'smart', 'part'],
  ['bloem', 'zoem', 'roem', 'doem', 'noem'],
  ['licht', 'dicht', 'zicht', 'plicht', 'nicht'],
  ['land', 'hand', 'rand', 'band', 'strand'],
  ['stad', 'pad', 'blad', 'glad', 'bad'],
  ['vuur', 'muur', 'buur', 'duur', 'huur'],

  // Moeilijker (groep 5-6)
  ['fluit', 'fruit', 'buit', 'spuit', 'sluit'],
  ['kaas', 'haas', 'baas', 'vaas', 'gaas'],
  ['trein', 'zijn', 'plein', 'klein', 'fijn'],
  ['toren', 'voren', 'horen', 'boren', 'sporen'],
  ['wolk', 'volk', 'tolk', 'kolk', 'dolk'],
  ['draak', 'taak', 'haak', 'kaak', 'raak'],
  ['boek', 'broek', 'doek', 'hoek', 'koek'],
  ['pruim', 'duim', 'pluim', 'ruim', 'schuim'],
  ['brief', 'dief', 'lief', 'pief', 'grief'],
  ['klomp', 'stomp', 'pomp', 'romp', 'lomp'],
];
