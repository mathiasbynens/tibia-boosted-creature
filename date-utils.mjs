export const getDateIds = (now = Temporal.Now.zonedDateTimeISO('Europe/Berlin')) => {
	// Tibia’s daily server save happens at 10:00 Europe/Berlin (CET/CEST).
	// Before 10:00 Berlin time, the active boosted entry still belongs to
	// the previous calendar day.
	let today = now.toPlainDate();
	if (now.hour < 10) {
		today = today.subtract({ days: 1 });
	}
	const yesterday = today.subtract({ days: 1 });
	return {
		yesterday: yesterday.toString(),
		today: today.toString(),
	};
};
