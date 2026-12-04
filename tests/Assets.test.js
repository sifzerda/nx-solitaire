/** @jest-environment node */
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { createDeck } from '../components/createGame';

test('all 54 active image assets exist and are WebP files', () => {
  const paths = [...createDeck().map(card => card.image), '/cards/FDC.webp', '/paper.webp'];
  expect(new Set(paths).size).toBe(54);
  for (const path of paths) {
    const file = join(process.cwd(), 'public', path);
    expect(existsSync(file)).toBe(true);
    const bytes = readFileSync(file);
    expect(bytes.toString('ascii', 0, 4)).toBe('RIFF');
    expect(bytes.toString('ascii', 8, 12)).toBe('WEBP');
  }
});
