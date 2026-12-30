import { describe, it, expect } from 'vitest';
import { balanceFromTotals, fillPercent } from './balance.js';

describe('balanceFromTotals', () => {
	it('computes ratio from cumulative totals', () => {
		const b = balanceFromTotals(1500, 1500);
		expect(b.downloaded).toBe(1500);
		expect(b.uploaded).toBe(1500);
		expect(b.ratio).toBe(1);
	});

	it('reports a ratio below one while the debt is not repaid', () => {
		expect(balanceFromTotals(2000, 500).ratio).toBe(0.25);
	});

	it('is all zeros when nothing was transferred', () => {
		expect(balanceFromTotals(0, 0)).toEqual({ downloaded: 0, uploaded: 0, ratio: 0 });
	});

	it('does not divide by zero when nothing was downloaded', () => {
		expect(balanceFromTotals(0, 100).ratio).toBe(0);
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
