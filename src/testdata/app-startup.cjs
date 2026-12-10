const dns = require('node:dns');
const net = require('node:net');
const lookups = [];
const lookup = dns.lookup;

dns.lookup = (host, options, callback) => {
	if (net.isIP(host)) return lookup(host, options, callback);
	lookups.push(host);
	if (process.env.TEST_DNS_FAILURE === 'true') {
		const error = Object.assign(new Error('DNS is unavailable'), {
			code: 'ENOTFOUND',
		});
		return queueMicrotask(() => callback(error));
	}
	queueMicrotask(() => callback(null, [{ address: '127.0.0.1', family: 4 }]));
};

const server = require('../server');
const listening = [];
for (const instance of [server.http, server.https]) {
	const listen = instance.listen.bind(instance);
	// Use real listeners, but let the OS choose unused ports for the test.
	instance.listen = (port, address) => listen(0, address);
	instance.once('listening', () => {
		listening.push(instance.address());
		if (listening.length === 2) {
			process.stdout.write(
				'APP_STARTUP ' + JSON.stringify({ lookups, listening }) + '\n',
				() => process.exit(0)
			);
		}
	});
}

process.argv = [
	process.execPath,
	'app.js',
	'-a',
	'127.0.0.1',
	'-p',
	'18080:18081',
	...process.argv.slice(2),
];
require('../app');
