/** Суммарный баланс скачанного и отданного за всё время. */
export interface Balance {
	downloaded: number;
	uploaded: number;
	/** Отдано от скачанного: 1 — паритет, меньше — долг ещё не возвращён. */
	ratio: number;
}

export function balanceFromTotals(downloaded: number, uploaded: number): Balance {
	return { downloaded, uploaded, ratio: downloaded > 0 ? uploaded / downloaded : 0 };
}

/** Заполнение полоски в процентах: больше паритета полоска не растёт. */
export function fillPercent(b: Balance): number {
	return Math.min(100, Math.max(0, b.ratio * 100));
}
