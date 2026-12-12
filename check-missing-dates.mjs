import * as fs from 'node:fs/promises';
import { isoDate, getDateIds } from './date-utils.mjs';

const HISTORY_FILE_PATH = './data/boosted-creature-history.json';
const json = await fs.readFile(HISTORY_FILE_PATH, 'utf8');
const history = JSON.parse(json);
const dates = Object.keys(history);

if (dates.length > 0) {
	const knownDates = new Set(dates);
	const { yesterday } = getDateIds();
	const firstDate = dates[0];
	const lastDate = dates.at(-1) > yesterday ? dates.at(-1) : yesterday;
	const cursor = new Date(`${firstDate}T00:00:00Z`);
	const end = new Date(`${lastDate}T00:00:00Z`);
	while (cursor <= end) {
		const dateId = isoDate(cursor);
		if (!knownDates.has(dateId)) {
			console.log(dateId);
		}
		cursor.setUTCDate(cursor.getUTCDate() + 1);
	}
}
