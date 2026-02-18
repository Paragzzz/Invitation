export function MandanaPattern() {
  const patternSvg = (
    <svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Outer circle */}
      <circle cx="100" cy="100" r="95" stroke="#D4AF37" strokeWidth="1" opacity="0.3" />
      <circle cx="100" cy="100" r="85" stroke="#D4AF37" strokeWidth="0.5" opacity="0.2" />
      
      {/* Rangoli petals */}
      {[...Array(8)].map((_, i) => {
        const angle = (i * 45 * Math.PI) / 180;
        const x1 = 100 + 70 * Math.cos(angle);
        const y1 = 100 + 70 * Math.sin(angle);
        return (
          <g key={i}>
            <ellipse
              cx={x1}
              cy={y1}
              rx="20"
              ry="10"
              transform={`rotate(${i * 45} ${x1} ${y1})`}
              stroke="#D4AF37"
              strokeWidth="0.8"
              fill="none"
              opacity="0.25"
            />
            <ellipse
              cx={x1}
              cy={y1}
              rx="14"
              ry="6"
              transform={`rotate(${i * 45} ${x1} ${y1})`}
              stroke="#D4AF37"
              strokeWidth="0.5"
              fill="none"
              opacity="0.2"
            />
          </g>
        );
      })}
      
      {/* Inner star pattern */}
      {[...Array(12)].map((_, i) => {
        const angle = (i * 30 * Math.PI) / 180;
        const x1 = 100 + 40 * Math.cos(angle);
        const y1 = 100 + 40 * Math.sin(angle);
        const x2 = 100 + 55 * Math.cos(angle);
        const y2 = 100 + 55 * Math.sin(angle);
        return (
          <line
            key={i}
            x1={x1}
            y1={y1}
            x2={x2}
            y2={y2}
            stroke="#D4AF37"
            strokeWidth="0.5"
            opacity="0.2"
          />
        );
      })}
      
      {/* Center lotus */}
      {[...Array(6)].map((_, i) => {
        const angle = (i * 60 * Math.PI) / 180;
        const cx = 100 + 20 * Math.cos(angle);
        const cy = 100 + 20 * Math.sin(angle);
        return (
          <ellipse
            key={i}
            cx={cx}
            cy={cy}
            rx="15"
            ry="8"
            transform={`rotate(${i * 60} ${cx} ${cy})`}
            stroke="#D4AF37"
            strokeWidth="0.8"
            fill="none"
            opacity="0.2"
          />
        );
      })}
      
      {/* Center dot */}
      <circle cx="100" cy="100" r="5" stroke="#D4AF37" strokeWidth="1" fill="none" opacity="0.3" />
      <circle cx="100" cy="100" r="2" fill="#D4AF37" opacity="0.2" />
      
      {/* Decorative dots around */}
      {[...Array(16)].map((_, i) => {
        const angle = (i * 22.5 * Math.PI) / 180;
        const cx = 100 + 90 * Math.cos(angle);
        const cy = 100 + 90 * Math.sin(angle);
        return (
          <circle key={i} cx={cx} cy={cy} r="2" fill="#D4AF37" opacity="0.15" />
        );
      })}
    </svg>
  );

  return (
    <>
      {/* Top-Left */}
      <div className="mandana-corner top-0 left-0 -translate-x-4 -translate-y-4">
        {patternSvg}
      </div>
      {/* Top-Right */}
      <div className="mandana-corner top-0 right-0 translate-x-4 -translate-y-4" style={{ transform: 'scaleX(-1) translate(-16px, -16px)' }}>
        {patternSvg}
      </div>
      {/* Bottom-Left */}
      <div className="mandana-corner bottom-0 left-0 -translate-x-4 translate-y-4" style={{ transform: 'scaleY(-1) translate(-16px, 16px)' }}>
        {patternSvg}
      </div>
      {/* Bottom-Right */}
      <div className="mandana-corner bottom-0 right-0 translate-x-4 translate-y-4" style={{ transform: 'scale(-1) translate(-16px, 16px)' }}>
        {patternSvg}
      </div>
    </>
  );
}
