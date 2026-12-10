const assert = require('node:assert/strict');
const { spawnSync } = require('node:child_process');
const path = require('node:path');
const { test } = require('node:test');

const start = (args, dnsFailure) =>
	spawnSync(
		process.execPath,
		[path.join(__dirname, 'testdata/app-startup.cjs'), ...args],
		{
			cwd: path.join(__dirname, '..'),
			env: {
				...process.env,
				ENABLE_HTTPDNS: 'false',
				TEST_DNS_FAILURE: String(dnsFailure),
			},
			encoding: 'utf8',
			timeout: 10000,
		}
	);

const started = (result) => {
	assert.ifError(result.error);
	assert.strictEqual(result.status, 0, result.stdout + result.stderr);
	const line = result.stdout
		.split('\n')
		.find((line) => line.startsWith('APP_STARTUP '));
	assert.ok(line, result.stdout + result.stderr);
	const state = JSON.parse(line.slice('APP_STARTUP '.length));
	assert.strictEqual(state.listening.length, 2);
	for (const address of state.listening) {
		assert.strictEqual(address.address, '127.0.0.1');
		assert.ok(address.port > 0);
	}
	return state;
};

for (const address of ['203.0.113.1', '2001:db8::1']) {
	test(`--force-host ${address} starts both listeners without DNS`, () => {
		const state = started(start(['--force-host', address], true));
		assert.deepStrictEqual(state.lookups, []);
	});
}

test('--force-host does not perform redundant DNS lookups', () => {
	const state = started(start(['--force-host', '203.0.113.1'], false));
	assert.deepStrictEqual(state.lookups, []);
});

test('startup without --force-host still resolves hostnames', () => {
	const state = started(start([], false));
	assert.ok(state.lookups.includes('music.163.com'));
});

test('startup without --force-host still reports a DNS failure', () => {
	const result = start([], true);
	assert.ifError(result.error);
	assert.strictEqual(result.status, 1);
	assert.match(result.stdout + result.stderr, /ENOTFOUND/);
	assert.doesNotMatch(result.stdout, /APP_STARTUP/);
});
