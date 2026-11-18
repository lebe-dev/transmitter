import type { Torrent } from './types.js';

/** Суммарный баланс скачанного и отданного по всем раздачам. */
export interface Balance {
	downloaded: number;
	uploaded: number;
	/** Отдано от скачанного: 1 — паритет, меньше — долг ещё не возвращён. */
	ratio: number;
}

export function balance(torrents: Torrent[]): Balance {
	let downloaded = 0;
	let uploaded = 0;
	for (const t of torrents) {
		downloaded += t.downloadedEver;
		uploaded += t.uploadedEver;
	}
	return { downloaded, uploaded, ratio: downloaded > 0 ? uploaded / downloaded : 0 };
}

/** Заполнение полоски в процентах: больше паритета полоска не растёт. */
export function fillPercent(b: Balance): number {
	return Math.min(100, Math.max(0, b.ratio * 100));
}
