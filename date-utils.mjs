const BERLIN_DATE_FORMATTER = new Intl.DateTimeFormat('en-US', {
	timeZone: 'Europe/Berlin',
	year: 'numeric',
	month: '2-digit',
	day: '2-digit',
	hour: '2-digit',
	hourCycle: 'h23',
});

export const isoDate = (date) => {
	return date.toISOString().slice(0, 10);
};

export const getDateIds = (now = new Date()) => {
	// Tibia’s daily server save happens at 10:00 Europe/Berlin (CET/CEST).
	// Before 10:00 Berlin time, the active boosted entry still belongs to
	// the previous calendar day.
	const parts = Object.fromEntries(
		BERLIN_DATE_FORMATTER.formatToParts(now)
			.filter(({ type }) => type !== 'literal')
			.map(({ type, value }) => [type, Number(value)])
	);
	const date = new Date(Date.UTC(parts.year, parts.month - 1, parts.day));
	if (parts.hour < 10) {
		date.setUTCDate(date.getUTCDate() - 1);
	}
	const today = isoDate(date);
	date.setUTCDate(date.getUTCDate() - 1);
	const yesterday = isoDate(date);
	return {
		yesterday,
		today,
	};
};
