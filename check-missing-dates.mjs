import * as fs from 'node:fs/promises';
import { getDateIds } from './date-utils.mjs';

const HISTORY_FILE_PATH = './data/boosted-creature-history.json';
const json = await fs.readFile(HISTORY_FILE_PATH, 'utf8');
const history = JSON.parse(json);
const dates = Object.keys(history);

if (dates.length > 0) {
	const knownDates = new Set(dates);
	const { yesterday } = getDateIds();
	const firstDate = Temporal.PlainDate.from(dates[0]);
	const latestEntry = Temporal.PlainDate.from(dates.at(-1));
	const yesterdayDate = Temporal.PlainDate.from(yesterday);
	const endDate = Temporal.PlainDate.compare(latestEntry, yesterdayDate) > 0
		? latestEntry
		: yesterdayDate;
	for (
		let cursor = firstDate;
		Temporal.PlainDate.compare(cursor, endDate) <= 0;
		cursor = cursor.add({ days: 1 })
	) {
		const dateId = cursor.toString();
		if (!knownDates.has(dateId)) {
			console.log(dateId);
		}
	}
}
