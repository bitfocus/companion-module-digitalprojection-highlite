import assert from 'node:assert/strict'
import { test } from 'node:test'
import { UpgradeScripts } from '../src/upgrades.js'

const upgrade = (config) =>
	UpgradeScripts[0]({ currentConfig: {} }, { config, actions: [], feedbacks: [] }).updatedConfig

test('existing connections keep their protocol', () => {
	assert.equal(upgrade({ host: '10.0.0.1', protocol: 'UDP' }).protocol, 'udp')
	assert.equal(upgrade({ host: '10.0.0.1' }).protocol, 'udp')
	assert.equal(upgrade({ host: '10.0.0.1', protocol: 'tcp' }).protocol, 'tcp')
	assert.equal(upgrade(null), null)
})
