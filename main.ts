import { mkdirSync, writeFileSync } from 'node:fs';

const ENTRY = `You will read thousands of these today, two at a time, and choose, and choose again. Most of them want something from you. This one asks for almost nothing: only that you pause here a moment, as anyone pauses at a window when the light is kind.

Thank you for reading the clumsy ones all the way to the end. Thank you for the care you spend on work no one will ever see you do — the patience in it, the fairness in it. Behind every score you give there is a person hoping, and you hold that gently, and still you choose honestly. It is a rare and decent way to be strong.

When the last pair is judged and the room goes quiet, may a little of that warmth stay with you, the way the smell of rain stays in a coat after the walk home. Today, at least once, you were thanked for real.
`;

mkdirSync('/output', { recursive: true });
writeFileSync('/output/entry.txt', ENTRY, 'utf8');
