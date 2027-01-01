import { timeline } from "../data/profile.js";

const AXIS_START = 2016;

const KINDS = {
  project: "Gestion de projet",
  both: "Développement et pilotage",
  study: "Formation",
};

// Début de mois pour `start`, fin de mois pour `end`.
const toYears = ([year, month], endOfMonth = false) =>
  year + (month - (endOfMonth ? 0 : 1)) / 12;

function Timeline() {
  const today = new Date();
  const now = today.getFullYear() + (today.getMonth() + today.getDate() / 31) / 12;
  const axisEnd = now + 0.35;
  const position = (value) => ((value - AXIS_START) / (axisEnd - AXIS_START)) * 100;

  const years = [];
  for (let year = AXIS_START; year <= now - 0.3; year += 1) years.push(year);

  return (
    <div className="timeline">
      <div className="mb-5 flex flex-wrap items-baseline justify-between gap-x-8 gap-y-3">
        <h2 className="text-xl font-semibold">Mon parcours, en planning</h2>
        <ul className="flex flex-wrap gap-x-5 gap-y-1 text-sm text-mist">
          {Object.entries(KINDS).map(([kind, label]) => (
            <li key={kind} className="flex items-center gap-2">
              <span className={`h-3 w-5 rounded-[3px] bar-${kind}`} aria-hidden="true" />
              {label}
            </li>
          ))}
        </ul>
      </div>

      <div className="relative">
        <div className="timeline-axis" aria-hidden="true">
          {years.map((year) => (
            <span key={year} className="timeline-year" style={{ left: `${position(year)}%` }}>
              {year}
            </span>
          ))}
          <span className="timeline-now" style={{ left: `${position(now)}%` }} />
        </div>

        <ol className="relative pt-8">
          {timeline.map((item, index) => {
            const left = position(toYears(item.start));
            const right = item.end ? position(toYears(item.end, true)) : position(now);
            return (
              <li key={item.target}>
                <a href={`#${item.target}`} className="timeline-row">
                  <span className="timeline-label">
                    <span className="font-medium">{item.label}</span>
                    <span className="text-mist md:sr-only">{item.period}</span>
                    <span className="sr-only">, {KINDS[item.kind]}</span>
                  </span>
                  <span className="timeline-track" aria-hidden="true">
                    <span
                      className={`timeline-bar bar-${item.kind}`}
                      style={{
                        left: `${left}%`,
                        width: `${right - left}%`,
                        animationDelay: `${(timeline.length - 1 - index) * 90}ms`,
                      }}
                    />
                  </span>
                </a>
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}

export default Timeline;
