// The riddle bank: 3 rounds, 5 riddles each. Every riddle's answer is an original
// clue written for this game, and inside a round the answers form an Echo Chain:
// each answer's last letter is the next answer's first letter, so a player who
// spots the chain already knows the next word's opening letter.

export const ROUNDS = [
  {
    name: 'CHAPTER I · THE DIMMING',
    story: 'One by one, the lighthouse words go dark. Nara lights the first lamp — the harbour words are the easiest to catch.',
    riddles: [
      { clue: 'A glass light that guides ships safely home.', answer: 'LANTERN' },
      { clue: 'A bird builds its home of twigs up in a tree.', answer: 'NEST' },
      { clue: 'The sea, coming in and going out again.', answer: 'TIDE' },
      { clue: 'A sound that comes back to you from a cliff.', answer: 'ECHO' },
      { clue: 'Where apple trees grow in tidy rows.', answer: 'ORCHARD' },
    ],
  },
  {
    name: 'CHAPTER II · THE GATHERING DARK',
    story: 'The dark creeps in from the forest. Nara follows the river of words, inkwell in hand.',
    riddles: [
      { clue: 'A tree whose sweet sap becomes syrup.', answer: 'MAPLE' },
      { clue: 'A glowing coal left in a campfire.', answer: 'EMBER' },
      { clue: 'It flows to the sea and fish swim in it.', answer: 'RIVER' },
      { clue: 'A black bird that croaks "nevermore" in old tales.', answer: 'RAVEN' },
      { clue: 'The dark time when stars come out to shine.', answer: 'NIGHT' },
    ],
  },
  {
    name: 'CHAPTER III · THE FINAL FLAME',
    story: 'At the top of the tower only the sky words remain. Light them all, and dawn will find the lighthouse shining.',
    riddles: [
      { clue: 'A snowball from space with a shining tail.', answer: 'COMET' },
      { clue: 'A stick of fire carried through the dark.', answer: 'TORCH' },
      { clue: 'The far line where the sea meets the sky.', answer: 'HORIZON' },
      { clue: 'A star that suddenly flares bright, then fades.', answer: 'NOVA' },
      { clue: 'Coloured lights that dance across the polar sky.', answer: 'AURORA' },
    ],
  },
];

/** Total riddles across the whole expedition. */
export const TOTAL_RIDDLES = ROUNDS.reduce((sum, round) => sum + round.riddles.length, 0);
