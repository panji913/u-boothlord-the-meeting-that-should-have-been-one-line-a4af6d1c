import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// One line, one cancelled meeting.
// The line is fixed text: no input, no clock, no network, no random.
// The trailing newline is part of the file on purpose: the gate counts it,
// and the entry stays one line either way.
const LINE =
  "Consider this meeting cancelled: the only decision on the agenda was that there was nothing to decide.";

const OUT = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(OUT, { recursive: true });
writeFileSync(join(OUT, 'entry.txt'), LINE + '\n', 'utf8');
