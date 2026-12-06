import { useEffect, useState } from 'react';

// The three offices. Label offsets place each name clear of the route on the hero globe.
export const OFFICES = [
  { name: 'Oslo', lat: 59.91, lon: 10.75, zone: 'Europe/Oslo', anchor: 'start' as const, dx: 17, dy: 1 },
  { name: 'Berlin', lat: 52.52, lon: 13.4, zone: 'Europe/Berlin', anchor: 'end' as const, dx: -17, dy: 12 },
  { name: 'Lahore', lat: 31.55, lon: 74.34, zone: 'Asia/Karachi', anchor: 'middle' as const, dx: 0, dy: 30 },
];

function localTime(zone: string): string {
  return new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: zone }).format(new Date());
}

// Local time in each office. Empty until mounted, so the prerendered HTML carries no stale clock.
export function useOfficeTimes(): Record<string, string> {
  const [times, setTimes] = useState<Record<string, string>>({});
  useEffect(() => {
    const tick = () => setTimes(Object.fromEntries(OFFICES.map((c) => [c.name, localTime(c.zone)])));
    tick();
    const id = setInterval(tick, 20_000);
    return () => clearInterval(id);
  }, []);
  return times;
}
