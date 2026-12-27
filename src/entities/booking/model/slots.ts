type TInterval = {
  startsAt: Date;
  endsAt: Date;
};

const step = 30 * 60_000;

export function getFreeSlots(
  shifts: TInterval[],
  busy: TInterval[],
  from: Date,
  until: Date,
  minutes: number,
) {
  const duration = minutes * 60_000;
  const now = Date.now();
  const slots = new Set<string>();

  for (const shift of shifts) {
    const start = Math.max(shift.startsAt.getTime(), from.getTime());
    const end = Math.min(shift.endsAt.getTime(), until.getTime());

    for (let time = start; time + duration <= end; time += step) {
      if (time <= now) continue;
      const overlaps = busy.some(visit =>
        visit.startsAt.getTime() < time + duration && visit.endsAt.getTime() > time,
      );
      if (!overlaps) slots.add(new Date(time).toISOString());
    }
  }

  return [...slots].sort();
}
