/*
 * Propiedad de BlacKraken Solutions <blackraken.com>
 * Desarrollado por: NABAOL
 * Fecha de creación: 2026-11-22
 * Correo: nabaol.dev@gmail.com
 * Copyright (c) 2026 BlacKraken Solutions. Todos los derechos reservados.
 */
// Un refresh_token muerto no debe reintentarse cada 30 s para siempre (log de un usuario con
// Kick: 120 errores 401 por hora, sin recuperarse nunca).
import { test, beforeEach } from 'node:test';
import assert from 'node:assert/strict';
import {
  shouldAttemptRefresh, recordRefreshFailure, clearRefreshFailure, isSessionExpired, TRANSIENT_COOLDOWN_MS,
} from '../src/refreshGuard.js';

beforeEach(() => { for (const p of ['kick', 'twitch', 'youtube']) clearRefreshFailure(p); });

test('sin fallos previos siempre se intenta', () => {
  assert.equal(shouldAttemptRefresh('kick'), true);
  assert.equal(isSessionExpired('kick'), false);
});

for (const status of [400, 401, 403]) {
  test(`${status} es permanente: no se reintenta nunca hasta reconectar`, () => {
    const t0 = 1_000_000;
    assert.deepEqual(recordRefreshFailure('kick', status, t0), { permanent: true, first: true });
    assert.equal(isSessionExpired('kick'), true);
    for (const later of [t0 + 30_000, t0 + TRANSIENT_COOLDOWN_MS * 100]) {
      assert.equal(shouldAttemptRefresh('kick', later), false);
    }
  });
}

test('error de red o 5xx: pausa corta y luego se reintenta', () => {
  const t0 = 5_000_000;
  for (const status of [0, 500, 503]) {
    clearRefreshFailure('kick');
    assert.equal(recordRefreshFailure('kick', status, t0).permanent, false);
    assert.equal(isSessionExpired('kick'), false);
    assert.equal(shouldAttemptRefresh('kick', t0 + 30_000), false);
    assert.equal(shouldAttemptRefresh('kick', t0 + TRANSIENT_COOLDOWN_MS), true);
  }
});

test('solo la primera falla de un episodio pide loguear', () => {
  assert.equal(recordRefreshFailure('kick', 401).first, true);
  assert.equal(recordRefreshFailure('kick', 401).first, false);
});

test('reconectar (clearRefreshFailure) rehabilita la plataforma', () => {
  recordRefreshFailure('kick', 401);
  clearRefreshFailure('kick');
  assert.equal(shouldAttemptRefresh('kick'), true);
  assert.equal(isSessionExpired('kick'), false);
});

test('las plataformas no se afectan entre sí', () => {
  recordRefreshFailure('kick', 401);
  assert.equal(shouldAttemptRefresh('twitch'), true);
  assert.equal(isSessionExpired('twitch'), false);
});
