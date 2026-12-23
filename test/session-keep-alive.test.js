import test from 'node:test';
import assert from 'node:assert/strict';

import { needsSessionKeepAlive } from '../src/player/audio.js';

test('silent session keeper runs on iPhone and iPad only', () => {
  const mac = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15';
  assert.equal(needsSessionKeepAlive({ userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X)' }), true);
  assert.equal(needsSessionKeepAlive({ userAgent: mac, maxTouchPoints: 5 }), true);
  assert.equal(needsSessionKeepAlive({ userAgent: mac, maxTouchPoints: 0 }), false);
  assert.equal(needsSessionKeepAlive({ userAgent: 'Mozilla/5.0 (X11; Linux x86_64) Chrome/130.0 Electron/33.4' }), false);
  assert.equal(needsSessionKeepAlive(undefined), false);
});
