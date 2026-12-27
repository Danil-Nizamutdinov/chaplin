export const timeZone = 'Europe/Moscow';
const calendar = new Intl.DateTimeFormat('sv-SE', { timeZone });
const clock = new Intl.DateTimeFormat('ru-RU', { timeZone, hour: '2-digit', minute: '2-digit' });
const day = new Intl.DateTimeFormat('ru-RU', { timeZone, day: 'numeric', month: 'long' });
const month = new Intl.DateTimeFormat('ru-RU', { timeZone, month: 'long' });
const fullDate = new Intl.DateTimeFormat('ru-RU', { timeZone, weekday: 'long', day: 'numeric', month: 'long' });
const weekday = new Intl.DateTimeFormat('ru-RU', { timeZone, weekday: 'short' });

export const getDay = (date = new Date()) => calendar.format(date);
export const dayStart = (date: string) => new Date(`${date}T00:00:00+03:00`);
export const addDays = (date: string, count: number) => getDay(new Date(dayStart(date).getTime() + count * 86_400_000));
export const formatVisitDate = (date: Date) => day.format(date);
export const formatTime = (iso: string) => clock.format(new Date(iso));
export const formatMonth = (date: string) => `${month.format(dayStart(date))} ${date.slice(0, 4)}`;
export const formatDay = (date: string) => {
  const name = weekday.format(dayStart(date));
  return `${name[0].toUpperCase()}${name.slice(1)} ${Number(date.slice(-2))}`;
};

export const formatVisit = (iso: string, minutes: number) => {
  const start = new Date(iso);
  const end = new Date(start.getTime() + minutes * 60_000);
  return `${formatVisitDate(start)}, ${clock.format(start)} – ${clock.format(end)}`;
};

export const formatScheduleDate = (date: string) => {
  const label = fullDate.format(dayStart(date));
  return label[0].toUpperCase() + label.slice(1);
};
