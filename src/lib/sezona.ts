// Sezónní štítek článku: platí každý rok v období od–do (MM-DD), i přes přelom roku (např. 12-01 až 02-29)

/** Dnešní den v Praze jako MM-DD */
export const todayMMDD = (now = new Date()) =>
  new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Prague', month: '2-digit', day: '2-digit' }).format(now);

export function inSeason(od: string, doo: string, now = new Date()) {
  const d = todayMMDD(now);
  return od <= doo ? d >= od && d <= doo : d >= od || d <= doo;
}
