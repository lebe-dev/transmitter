import { describe, it, expect } from 'vitest';
import { balance, fillPercent } from './balance.js';
import type { Torrent } from './types.js';

function torrent(patch: Partial<Torrent> = {}): Torrent {
	return {
		id: 1,
		name: 't',
		status: 6,
		percentDone: 1,
		totalSize: 1000,
		rateDownload: 0,
		rateUpload: 0,
		addedDate: 0,
		eta: -1,
		hashString: 'h',
		downloadDir: '/downloads',
		error: 0,
		errorString: '',
		uploadedEver: 0,
		downloadedEver: 0,
		uploadRatio: -1,
		labels: [],
		...patch,
	};
}

describe('balance', () => {
	it('sums downloaded and uploaded over all torrents', () => {
		const b = balance([
			torrent({ downloadedEver: 1000, uploadedEver: 1500 }),
			torrent({ downloadedEver: 500, uploadedEver: 0 }),
		]);
		expect(b.downloaded).toBe(1500);
		expect(b.uploaded).toBe(1500);
		expect(b.ratio).toBe(1);
	});

	it('reports a ratio below one while the debt is not repaid', () => {
		expect(balance([torrent({ downloadedEver: 2000, uploadedEver: 500 })]).ratio).toBe(0.25);
	});

	it('is all zeros for an empty list', () => {
		expect(balance([])).toEqual({ downloaded: 0, uploaded: 0, ratio: 0 });
	});

	it('does not divide by zero when nothing was downloaded', () => {
		expect(balance([torrent({ downloadedEver: 0, uploadedEver: 100 })]).ratio).toBe(0);
	});
});

describe('fillPercent', () => {
	it('fills proportionally to the ratio', () => {
		expect(fillPercent({ downloaded: 100, uploaded: 40, ratio: 0.4 })).toBe(40);
	});

	it('caps the bar at full when uploading more than downloading', () => {
		expect(fillPercent({ downloaded: 100, uploaded: 300, ratio: 3 })).toBe(100);
	});
});
