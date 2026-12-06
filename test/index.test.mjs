import test from 'node:test';
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import * as mod from '../index.mjs';

test('secfin-ts-dpop-proof-claims', () => {
  assert.equal(mod.verifyDpopClaims({ htm: 'POST', htu: 'https://a.com/t', jti: '1', iat: 100 }, 'post', 'https://a.com/t', 110), true);
});
