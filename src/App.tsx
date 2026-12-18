import { useMemo, useState } from 'react';
import {
  ChevronRight,
  Coffee,
  Heart,
} from 'lucide-react';

type DrinkGroup = {
  place: string;
  accent: string;
  drinks: string[];
};

const drinkGroups: DrinkGroup[] = [
  {
    place: 'Lục trà thăng hoa',
    accent: 'mint',
    drinks: ['Trà sữa lài khoai bự'],
  },
  {
    place: 'Lục trà tinh hoa',
    accent: 'cream',
    drinks: ['Ô long sốt kem phô mai dẻo'],
  },
  {
    place: 'KOI Thé',
    accent: 'peach',
    drinks: ['Lục trà sữa khoai môn', 'Lục trà sữa mật ong'],
  },
  {
    place: 'Phúc Long',
    accent: 'sage',
    drinks: ['Trà thảo mộc', 'Trà nhãn sen'],
  },
  {
    place: 'Phê La',
    accent: 'cocoa',
    drinks: ['Ô long nhài sữa'],
  },
  {
    place: 'Trà sữa viên viên',
    accent: 'rose',
    drinks: ['Hồng trà mật ong'],
  },
  {
    place: 'Highlands',
    accent: 'blue',
    drinks: ['Phindi hạnh nhân'],
  },
  {
    place: 'Starbucks',
    accent: 'green',
    drinks: ['Matcha đá xay', 'Trà ổi'],
  },
  {
    place: 'MORE Matcha',
    accent: 'rose',
    drinks: [
      'mk4 caramel (Oat) 50 đường',
      'mk4 caramel (London) 50 đường',
      'mk4 kem mè sữa (Oat) 50 đường',
    ],
  },
];

const wheelItems = [
  'Trà sữa lài khoai bự',
  'Ô long kem phô mai',
  'Trà nhãn sen',
  'Phindi hạnh nhân',
  'Matcha đá xay',
  'Trà ổi',
  'Ô long nhài sữa',
  'Hồng trà mật ong',
  'mk4 caramel (Oat) 50 đường',
  'mk4 caramel (London) 50 đường',
  'mk4 kem mè sữa (Oat) 50 đường',
];

const wheelColors = ['#f6ccd7', '#f9dde5', '#efb9c6', '#f5cad5', '#eac0cd', '#f8d6de', '#edbcc8', '#f2cad3'];

function wrapWheelLabel(label: string) {
  return label.split(' ').reduce<string[]>((lines, word) => {
    const lastLine = lines[lines.length - 1];
    if (lastLine && `${lastLine} ${word}`.length <= 12) {
      lines[lines.length - 1] = `${lastLine} ${word}`;
    } else {
      lines.push(word);
    }
    return lines;
  }, []);
}

function App() {
  const [rotation, setRotation] = useState(0);
  const [isSpinning, setIsSpinning] = useState(false);
  const [result, setResult] = useState<string | null>(null);

  const currentResult = useMemo(() => {
    if (!result) return null;
    return result;
  }, [result]);

  function spinWheel() {
    if (isSpinning) return;

    const selectedIndex = Math.floor(Math.random() * wheelItems.length);
    const segmentAngle = 360 / wheelItems.length;
    const targetAngle = 360 - selectedIndex * segmentAngle - segmentAngle / 2;
    const nextRotation = rotation + 360 * 5 + targetAngle - (rotation % 360);

    setIsSpinning(true);
    setResult(null);
    setRotation(nextRotation);

    window.setTimeout(() => {
      setIsSpinning(false);
      setResult(wheelItems[selectedIndex]);
    }, 4200);
  }

  return (
    <main className="site-shell" id="top">
      <div className="grain" aria-hidden="true" />
      <header className="topbar">
        <nav className="nav-links" aria-label="Điều hướng chính">
          <a href="#menu">Menu hôm nay</a>
          <a href="#lucky">Vòng quay may mắn</a>
        </nav>
      </header>

      <section className="menu-section" id="menu">
        <div className="menu-book">
          <section className="menu-featured-page" aria-label="Món nổi bật">
            <h2>Những món<br /><em>thân quen</em></h2>
            <div className="featured-illustration" aria-hidden="true">
              <span className="illustration-orbit" />
              <Coffee size={48} strokeWidth={1.2} />
              <span className="illustration-spark">✦</span>
            </div>
            <div className="featured-info">
              <span className="featured-caption">GỢI Ý HÔM NAY</span>
              <h3>{drinkGroups[drinkGroups.length - 1].place}</h3>
              <div className="featured-drinks">
                {drinkGroups[drinkGroups.length - 1].drinks.map((drink) => <span key={drink}>{drink}</span>)}
              </div>
            </div>
          </section>

          <section className="menu-list-page" aria-label="Danh sách quán và món">
            <div className="menu-list-heading">
              <div>
                <p className="menu-kicker">the little drink menu</p>
                <h2>Chọn vị yêu thích</h2>
              </div>
            </div>
            <div className="drink-list-grid">
              {drinkGroups.slice(0, -1).map((group, index) => (
                <article className={`drink-list-entry ${group.accent}`} key={group.place}>
                  <span className="entry-number">{String(index + 1).padStart(2, '0')}</span>
                  <div className="entry-content">
                    <h3>{group.place}</h3>
                    <ul>
                      {group.drinks.map((drink) => <li key={drink}>{drink}</li>)}
                    </ul>
                  </div>
                  <ChevronRight className="entry-arrow" size={17} />
                </article>
              ))}
            </div>
          </section>
        </div>
      </section>

      <section className="lucky-section" id="lucky">
        <div className="lucky-intro">
          <h2>Để vòng quay<br /><em>chọn giúp bé nhaa</em></h2>
        </div>

        <div className="wheel-area">
          <div className="pointer" aria-hidden="true" />
          <div className="wheel" style={{ transform: `rotate(${rotation}deg)` }}>
            <svg className="wheel-svg" viewBox="0 0 400 400" role="img" aria-label="Vòng quay chọn món nước">
              {wheelItems.map((item, index) => {
                const segmentAngle = 360 / wheelItems.length;
                const startAngle = (-90 + index * segmentAngle) * Math.PI / 180;
                const endAngle = (-90 + (index + 1) * segmentAngle) * Math.PI / 180;
                const labelAngle = (-90 + (index + 0.5) * segmentAngle) * Math.PI / 180;
                const startX = 200 + 190 * Math.cos(startAngle);
                const startY = 200 + 190 * Math.sin(startAngle);
                const endX = 200 + 190 * Math.cos(endAngle);
                const endY = 200 + 190 * Math.sin(endAngle);
                const labelX = 200 + 132 * Math.cos(labelAngle);
                const labelY = 200 + 132 * Math.sin(labelAngle);
                const lines = wrapWheelLabel(item);

                return (
                  <g key={item}>
                    <path
                      d={`M 200 200 L ${startX} ${startY} A 190 190 0 0 1 ${endX} ${endY} Z`}
                      fill={wheelColors[index % wheelColors.length]}
                      className="wheel-slice"
                    />
                    <text
                      className="wheel-label"
                      x={labelX}
                      y={labelY}
                      textAnchor="middle"
                      style={{
                        transform: `rotate(${-rotation}deg)`,
                        transformOrigin: `${labelX}px ${labelY}px`,
                      }}
                    >
                      {lines.map((line, lineIndex) => (
                        <tspan
                          key={line}
                          x={labelX}
                          dy={lineIndex === 0 ? `${-(lines.length - 1) * 0.55}em` : '1.1em'}
                        >
                          {line}
                        </tspan>
                      ))}
                    </text>
                  </g>
                );
              })}
              <circle className="wheel-rim" cx="200" cy="200" r="189" />
            </svg>
            <div className="wheel-center">
              <Heart
                size={20}
                fill="currentColor"
                style={{ transform: `rotate(${-rotation}deg)` }}
              />
            </div>
          </div>
          <button className="spin-button" type="button" onClick={spinWheel} disabled={isSpinning}>
            {isSpinning ? 'Đang chọn...' : 'Quay thôi'}
          </button>
          <p className={`result-message ${currentResult ? 'visible' : ''}`} aria-live="polite">
            {currentResult ? <>Hôm nay mình uống <strong>{currentResult}</strong> nhé!</> : 'Một món bất ngờ đang chờ em'}
          </p>
        </div>
      </section>

      <footer className="footer">
        <span>Menu dành riêng cho bé iu</span>
        <Heart size={14} fill="currentColor" />
      </footer>
    </main>
  );
}

export default App;
