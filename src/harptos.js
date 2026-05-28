const MONTHS = [
  'Hammer',
  'Alturiak',
  'Ches',
  'Tarsakh',
  'Mirtul',
  'Kythorn',
  'Flamerule',
  'Eleasis',
  'Eleint',
  'Marpenoth',
  'Uktar',
  'Nightal',
];

const FESTIVALS = {
  Midwinter: 31,
  Greengrass: 122,
  Midsummer: 213,
  Highharvestide: 274,
  'Feast of the Moon': 335,
};

const FESTIVAL_NAMES = {
  31: 'Midwinter',
  122: 'Greengrass',
  213: 'Midsummer',
  214: 'Shieldmeet',
  274: 'Highharvestide',
  335: 'Feast of the Moon',
};

const FESTIVAL_DAYS = [31, 122, 213, 274, 335];

function isLeapYear(year) {
  return year % 4 === 0;
}

function validateDayOfYear(dayOfYear, year) {
  const max = isLeapYear(year) ? 366 : 365;
  if (!Number.isInteger(dayOfYear) || dayOfYear < 1 || dayOfYear > max) {
    throw new RangeError(`dayOfYear must be between 1 and ${max}`);
  }
}

function getFestivalName(dayOfYear, year) {
  if (dayOfYear === 214 && isLeapYear(year)) {
    return FESTIVAL_NAMES[214];
  }
  return FESTIVAL_NAMES[dayOfYear] || null;
}

function dayOfYearToHarptos(dayOfYear, year) {
  validateDayOfYear(dayOfYear, year);

  const festivalName = getFestivalName(dayOfYear, year);
  if (festivalName) {
    return { month: null, day: null, festival: festivalName, year };
  }

  let adjustedDay = dayOfYear;

  for (const festivalDay of FESTIVAL_DAYS) {
    if (dayOfYear > festivalDay) {
      adjustedDay -= 1;
    }
  }

  if (isLeapYear(year) && dayOfYear > 214) {
    adjustedDay -= 1;
  }

  const monthIndex = Math.floor((adjustedDay - 1) / 30);
  const day = ((adjustedDay - 1) % 30) + 1;

  return { month: MONTHS[monthIndex], day, festival: null, year };
}

function formatHarptosDate(harptosDate) {
  if (harptosDate.festival) {
    return `${harptosDate.festival}, ${harptosDate.year} DR`;
  }

  return `${harptosDate.day} ${harptosDate.month}, ${harptosDate.year} DR`;
}

function gregorianToHarptos(date, drYear) {
  if (!(date instanceof Date) || Number.isNaN(date.getTime())) {
    throw new TypeError('date must be a valid Date');
  }

  if (!Number.isInteger(drYear)) {
    throw new TypeError('drYear must be an integer');
  }

  const start = new Date(Date.UTC(date.getUTCFullYear(), 0, 0));
  const diff = date - start;
  const dayOfYear = Math.floor(diff / 86400000);
  return dayOfYearToHarptos(dayOfYear, drYear);
}

export {
  MONTHS,
  FESTIVALS,
  dayOfYearToHarptos,
  formatHarptosDate,
  gregorianToHarptos,
  isLeapYear,
};
