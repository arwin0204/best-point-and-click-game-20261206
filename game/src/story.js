// The story: every line anyone says, and every line the scene says back when you
// look at it. Bram remembers what you did: his lines change after you show him the
// letter, after the door opens, and after the lamp is lit.

export const INTRO = [
  { who: 'Mira', line: 'Grandmother kept this light for forty years. Tonight it is mine — and the Gull is coming in with the storm.' },
  { who: 'Mira', line: 'The lamp is dry, the door is locked, and old Bram is the only soul on this cliff who knows where the oil went.' },
];

export const LINES = {
  bramFirst: [
    { who: 'Bram', line: 'Eh? Another keeper? The last one retired and the lamp went dry the same week. Figures.' },
    { who: 'Bram', line: 'Oil? Aye, I have a can. But any fool can claim a lighthouse. Show me the keeper’s letter and I’ll believe you.' },
    { who: 'Mira', line: '(He wants proof. The letter Grandmother wrote is in my satchel.)' },
  ],
  bramNoLetter: [
    { who: 'Bram', line: 'No letter, no oil. The sea doesn’t take promises, girl, and neither do I.' },
  ],
  bramGivesOil: [
    { who: 'Bram', line: 'Anselma’s hand, sure as tide. “The light is yours now” — aye, she wrote that to me once, too.' },
    { who: 'Bram', line: 'Take the can. And Mira — don’t dawdle. The Gull is already past the outer buoy.' },
    { who: 'Mira', line: '(Oil can added. Now the door, then the lamp.)' },
  ],
  bramAfterOil: [
    { who: 'Bram', line: 'The door takes the brass key, the lamp takes the oil. You know the rest — your grandmother taught you well, even if you don’t know it yet.' },
  ],
  bramAfterDoor: [
    { who: 'Bram', line: 'Door’s open, good. Up the stair, girl. The lamp room waits for no one.' },
  ],
  bramAfterLit: [
    { who: 'Bram', line: 'There she burns! Forty years I watched that light, and it never once looked so proud.' },
  ],
  doorLocked: [
    { who: 'Mira', line: 'Locked. The brass key Grandmother left me should fit — it always did for her.' },
  ],
  doorUnlocked: [
    { who: 'Mira', line: 'The key turns like it remembers the lock. The stair winds up to the lamp room.' },
  ],
  doorOpen: [
    { who: 'Mira', line: 'The stair is open. The lamp room is up there, waiting.' },
  ],
  lampDry: [
    { who: 'Mira', line: 'The lamp is dry as bone. It needs oil before it can burn.' },
  ],
  lampNoDoor: [
    { who: 'Mira', line: 'The lamp room is high above me — I can’t reach it until the lighthouse door is open.' },
  ],
  lampLit: [
    { who: 'Mira', line: 'The wick catches — gold, then white. The beam swings out over the water…' },
    { who: 'Bram', line: 'The Gull sees it! She’s turning — turning away from the rocks!' },
  ],
  chest: [
    { who: 'Mira', line: 'Spare wicks, a coil of rope, and a dented kettle. Nothing I need — the oil is what matters.' },
  ],
  chestAgain: [
    { who: 'Mira', line: 'Still just wicks and rope. Bram has the oil, and the lamp has the thirst.' },
  ],
  shipEarly: [
    { who: 'Mira', line: 'The Gull, running before the storm. She’ll be on the rocks within the hour unless the light answers her.' },
  ],
  shipLate: [
    { who: 'Mira', line: 'She’s close now — I can see her lanterns. Light the lamp, Mira. Light it now.' },
  ],
  shipSaved: [
    { who: 'Mira', line: 'The Gull turns for open water, her sails full of storm. The light did its work.' },
  ],
  wrongItem: [
    { who: 'Mira', line: 'That won’t work here. Think, Mira — what does this actually need?' },
  ],
  keyOnLamp: [
    { who: 'Mira', line: 'A key won’t light a lamp. Oil will.' },
  ],
  letterOnDoor: [
    { who: 'Mira', line: 'The letter opens hearts, not doors. The brass key opens doors.' },
  ],
  oilOnDoor: [
    { who: 'Mira', line: 'Oiling the lock won’t open it. The key will.' },
  ],
  oilOnBram: [
    { who: 'Bram', line: 'That’s my can already, girl. Spend it on the lamp, not on me.' },
  ],
  keyOnBram: [
    { who: 'Bram', line: 'A key? I’ve no locked doors left in my life. The letter, girl — show me the letter.' },
  ],
  letterOnLamp: [
    { who: 'Mira', line: 'Grandmother’s words won’t burn. The lamp needs oil.' },
  ],
  tooLate: [
    { who: 'Mira', line: 'No — the Gull struck the rocks as the light stayed dark. I was too slow.' },
    { who: 'Mira', line: 'The sea gives second chances only to those who are ready. I’ll be ready. (Click to try again.)' },
  ],
};

export const TITLE = {
  name: 'MIRA AND THE LANTERN OF TIDES',
  tagline: 'A point and click tale of one lamp, one letter, and one ship in a storm.',
  hint: 'Click to walk. Click a glowing thing to use it. Click an item, then a thing, to use them together.',
  start: 'Click anywhere to begin',
};

export const ENDING = {
  wonTitle: 'THE LIGHT IS LIT',
  wonLine: 'The Gull turns for open water. Tideglass Light burns again — and Mira is its keeper now.',
  lostTitle: 'TOO LATE',
  lostLine: 'The Gull struck the rocks in the dark. The sea is patient. Be quicker next time.',
};
