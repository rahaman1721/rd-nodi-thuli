import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');

describe('RD NODI THULI Showcase Tokens & Screenshots Verification', () => {
  it('validates #0A0A0A pure-black studio tokens and FPS range bounds', () => {
    const tokens = JSON.parse(fs.readFileSync(path.join(root, 'tokens', 'monochrome-studio-tokens.json'), 'utf8'));
    assert.equal(tokens.color.studioVoid, '#0A0A0A');
    assert.ok(tokens.fpsBounds.min > 0 && tokens.fpsBounds.max <= 120);
    for (const [k, hex] of Object.entries(tokens.color)) {
      assert.match(String(hex), /^#[0-9A-Fa-f]{6}$/, `Invalid hex token ${k}`);
    }
  });

  it('verifies all 4 monochrome studio walkthrough PNG screenshots exist', () => {
    const screens = [
      '01_studio_dark_output.png',
      '02_fps_rate_and_queue.png',
      '03_naming_collision_proof.png',
      '04_extracted_frames_zip_ready.png',
    ];
    for (const file of screens) {
      assert.ok(fs.statSync(path.join(root, 'screenshots', file)).size > 1024, `Missing or tiny screenshot: ${file}`);
    }
    assert.ok(fs.existsSync(path.join(root, 'SECURITY.md')));
  });
});
