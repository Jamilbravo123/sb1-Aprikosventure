import { useMemo } from 'react';
import { OFFICES as CITIES, useOfficeTimes } from './offices';

// The three offices are drawn where they actually sit on the globe.

const SIZE = 600;
const CENTER = SIZE / 2;
const RADIUS = 330;
const VIEW = { lat: 46, lon: 40 }; // point of the globe facing the viewer

const rad = (deg: number) => (deg * Math.PI) / 180;

// Orthographic projection: returns null for points on the far side of the globe.
function project(lat: number, lon: number): [number, number] | null {
  const phi = rad(lat);
  const phi0 = rad(VIEW.lat);
  const dLon = rad(lon - VIEW.lon);
  const facing = Math.sin(phi0) * Math.sin(phi) + Math.cos(phi0) * Math.cos(phi) * Math.cos(dLon);
  if (facing < 0) return null;
  const x = RADIUS * Math.cos(phi) * Math.sin(dLon);
  const y = RADIUS * (Math.cos(phi0) * Math.sin(phi) - Math.sin(phi0) * Math.cos(phi) * Math.cos(dLon));
  return [CENTER + x, CENTER - y];
}

function toPath(points: ([number, number] | null)[]): string {
  let d = '';
  let pen = false;
  for (const p of points) {
    if (!p) {
      pen = false;
      continue;
    }
    d += `${pen ? 'L' : 'M'}${p[0].toFixed(1)} ${p[1].toFixed(1)}`;
    pen = true;
  }
  return d;
}

function graticule(): string {
  let d = '';
  for (let lon = -180; lon < 180; lon += 15) {
    const pts = [];
    for (let lat = -90; lat <= 90; lat += 3) pts.push(project(lat, lon));
    d += toPath(pts);
  }
  for (let lat = -75; lat <= 75; lat += 15) {
    const pts = [];
    for (let lon = -180; lon <= 180; lon += 3) pts.push(project(lat, lon));
    d += toPath(pts);
  }
  return d;
}

// Shortest path over the globe between two cities.
function greatCircle(a: { lat: number; lon: number }, b: { lat: number; lon: number }): string {
  const toVec = (p: { lat: number; lon: number }) => [
    Math.cos(rad(p.lat)) * Math.cos(rad(p.lon)),
    Math.cos(rad(p.lat)) * Math.sin(rad(p.lon)),
    Math.sin(rad(p.lat)),
  ];
  const va = toVec(a);
  const vb = toVec(b);
  const omega = Math.acos(va[0] * vb[0] + va[1] * vb[1] + va[2] * vb[2]);
  const pts = [];
  for (let i = 0; i <= 40; i++) {
    const t = i / 40;
    const ka = Math.sin((1 - t) * omega) / Math.sin(omega);
    const kb = Math.sin(t * omega) / Math.sin(omega);
    const v = [ka * va[0] + kb * vb[0], ka * va[1] + kb * vb[1], ka * va[2] + kb * vb[2]];
    pts.push(project((Math.asin(v[2]) * 180) / Math.PI, (Math.atan2(v[1], v[0]) * 180) / Math.PI));
  }
  return toPath(pts);
}

export default function HeroCorridor() {
  const times = useOfficeTimes();
  const grid = useMemo(graticule, []);
  const route = useMemo(() => greatCircle(CITIES[0], CITIES[1]) + greatCircle(CITIES[1], CITIES[2]).replace('M', 'L'), []);
  const dots = useMemo(() => CITIES.map((c) => ({ ...c, point: project(c.lat, c.lon)! })), []);

  return (
    <svg
      viewBox={`0 0 ${SIZE} ${SIZE}`}
      className="h-full w-full"
      role="img"
      aria-label="Globe showing Aprikos Venture offices in Oslo, Berlin and Lahore"
    >
      <defs>
        <radialGradient id="corridor-glow" cx="42%" cy="34%" r="62%">
          <stop offset="0%" stopColor="#C9935E" stopOpacity="0.16" />
          <stop offset="55%" stopColor="#C9935E" stopOpacity="0.04" />
          <stop offset="100%" stopColor="#C9935E" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="corridor-fade" cx="50%" cy="46%" r="52%">
          <stop offset="55%" stopColor="#fff" stopOpacity="1" />
          <stop offset="100%" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
        <mask id="corridor-mask">
          <rect width={SIZE} height={SIZE} fill="url(#corridor-fade)" />
        </mask>
      </defs>

      <g mask="url(#corridor-mask)">
        <circle cx={CENTER} cy={CENTER} r={RADIUS} fill="url(#corridor-glow)" />
        <path d={grid} fill="none" stroke="#fff" strokeOpacity="0.075" strokeWidth="1" />
      </g>

      {/* Oslo → Berlin → Lahore */}
      <path d={route} fill="none" stroke="#C9935E" strokeOpacity="0.28" strokeWidth="5" strokeLinecap="round" />
      <path
        d={route}
        pathLength={1}
        fill="none"
        stroke="#E8C896"
        strokeWidth="1.5"
        strokeLinecap="round"
        className="corridor-route"
      />

      {dots.map((c, i) => (
        <g key={c.name}>
          <circle
            cx={c.point[0]}
            cy={c.point[1]}
            r="9"
            fill="none"
            stroke="#E8C896"
            strokeWidth="1"
            className="corridor-ping"
            style={{ animationDelay: `${i * 0.9}s` }}
          />
          <circle cx={c.point[0]} cy={c.point[1]} r="9" fill="#C9935E" fillOpacity="0.16" />
          <circle cx={c.point[0]} cy={c.point[1]} r="3.5" fill="#E8C896" />
          <text
            x={c.point[0] + c.dx}
            y={c.point[1] + c.dy}
            textAnchor={c.anchor}
            className="fill-paper"
            style={{ font: '600 13px Inter, system-ui, sans-serif', letterSpacing: '0.02em' }}
          >
            {c.name}
            <tspan
              className="fill-ash"
              dx="8"
              style={{ font: '400 11.5px Inter, system-ui, sans-serif', fontVariantNumeric: 'tabular-nums' }}
            >
              {times[c.name] ?? ''}
            </tspan>
          </text>
        </g>
      ))}
    </svg>
  );
}
