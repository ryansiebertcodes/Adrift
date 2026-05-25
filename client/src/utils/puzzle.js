export const EXAMPLE_PUZZLE = {
  id: 'example',
  title: 'Example Puzzle',
  groups: [
    {
      position: 1,
      size: 5,
      words: ['JUDGE', 'WITNESS', 'BENCH', 'BAR', 'BRIEF'],
      hintLabel: 'ORDER',
      points: 100,
    },
    {
      position: 2,
      size: 4,
      words: ['TALL', 'STANDING', 'EXECUTIVE', 'LAST'],
      hintLabel: 'COMMANDS',
      points: 200,
    },
    {
      position: 3,
      size: 3,
      words: ['RESPECT', 'ATTENTION', 'PRICE'],
      hintLabel: 'WORTH',
      points: 300,
    },
    {
      position: 4,
      size: 2,
      words: ['MERIT', 'WEIGHT'],
      hintLabel: null,
      points: 500,
    },
  ],
};

export function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
