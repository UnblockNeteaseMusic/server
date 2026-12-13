const insure = require('./insure');
const select = require('./select');
const request = require('../request');
const { md5 } = require('../crypto');
const { getManagedCacheStorage } = require('../cache');

const headers = {
	origin: 'http://www.joox.com',
	referer: 'http://www.joox.com',
	// Refer to #95, you should register an account
	// on Joox to use their service. We allow users
	// to specify it manually.
	cookie:
		process.env.JOOX_COOKIE ||
		'wmid=142420656; user_type=1; country=hk; session_key=2a5d97d05dc8fe238150184eaf3519ad; uid=142420656; backendCountry=hk',
};

const fit = (info) => {
	if (/[\u0800-\u4e00]/.test(info.name))
		//is japanese
		return info.name;
	else return info.keyword;
};

const format = (song) => {
	return {
		id: song.id,
		name: song.name || '',
		duration: (parseInt(song.play_duration ?? song.playtime) || 0) * 1000,
		album: {
			id: song.album_id,
			name: song.album_name || '',
		},
		artists: (song.artist_list || []).map(({ id, name }) => ({
			id,
			name: name || '',
		})),
	};
};

const search = (info) => {
	const keyword = fit(info);
	const url =
		'https://cache.api.joox.com/openjoox/v2/search_type?' +
		'country=hk&lang=zh_TW&key=' +
		encodeURIComponent(keyword) +
		'&type=0';

	return request('GET', url, headers)
		.then((response) => response.body())
		.then((body) => {
			const jsonBody = JSON.parse(body);
			const tracks = jsonBody.tracks || [];
			const list = tracks
				.map((track) => (Array.isArray(track) ? track[0] : track))
				.filter(Boolean)
				.map(format);
			const matched = select(list, info);
			return matched ? matched.id : Promise.reject();
		});
};

const track = (id) => {
	const params = {
		country: 'hk',
		lang: 'zh_TW',
		lyric: '1',
		fs: '1',
		im: '0',
	};
	const uid = headers.cookie.match(/(?:^|;\s*)wmid=([^;]*)/);
	const usk = headers.cookie.match(/(?:^|;\s*)session_key=([^;]*)/);
	if (uid && uid[1]) params.uid = uid[1];
	if (usk && usk[1]) params.usk = usk[1];
	const query = Object.entries(params)
		.map(([key, value]) => `${key}=${encodeURIComponent(value)}`)
		.join('&');
	// The ID is signed last, but sent only in the path without URL encoding.
	const secret = md5.digest(
		`Jo0x@t3Nc3nT${query}&id=${encodeURIComponent(id)}`
	);
	const url = `https://cache.api.joox.com/openjoox2/v1/track/${id}?${query}&secret=${secret}`;

	return request('GET', url, headers)
		.then((response) => response.body())
		.then((body) => {
			const jsonBody = JSON.parse(body);
			// NOTE: ignore error_code 9009002.
			// VIP playback flags do not invalidate a nonempty play_url_list.
			const songUrl = Array.isArray(jsonBody.play_url_list)
				? jsonBody.play_url_list.find(
						(url) =>
							typeof url === 'string' && /^https?:\/\//.test(url)
					)
				: null;

			if (songUrl) return songUrl;
			else return Promise.reject();
		})
		.catch(() => insure().joox.track(id));
};

const cs = getManagedCacheStorage('provider/joox');
const check = (info) => cs.cache(info, () => search(info)).then(track);

module.exports = { check, track };
