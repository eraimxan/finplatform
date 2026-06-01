// Inline SVG bar chart for a cash-flow series.
// Positive bars = green, negative = red, drawn around a zero baseline.

export default function CashFlowChart({ data, height = 150, compact = false }) {
  const w = 100 // viewBox units (responsive via width:100%)
  const padX = 4
  const labelH = compact ? 0 : 16
  const chartH = 100 - labelH
  const max = Math.max(...data.map((d) => Math.abs(d.value)), 1)
  const zeroY = chartH / 2
  const slot = (w - padX * 2) / data.length
  const barW = slot * (compact ? 0.5 : 0.42)

  return (
    <svg
      viewBox={`0 0 ${w} 100`}
      width="100%"
      height={height}
      preserveAspectRatio="none"
      role="img"
      aria-label="График денежного потока"
      style={{ display: 'block', overflow: 'visible' }}
    >
      {/* zero baseline */}
      <line
        x1={padX}
        y1={zeroY}
        x2={w - padX}
        y2={zeroY}
        stroke="var(--border-strong)"
        strokeWidth="0.4"
        strokeDasharray="1.5 1.5"
        vectorEffect="non-scaling-stroke"
      />
      {data.map((d, i) => {
        const h = (Math.abs(d.value) / max) * (zeroY - 3)
        const x = padX + slot * i + (slot - barW) / 2
        const positive = d.value >= 0
        const y = positive ? zeroY - h : zeroY
        const color = positive ? 'var(--green)' : 'var(--red)'
        return (
          <g key={d.year}>
            <rect
              x={x}
              y={y}
              width={barW}
              height={Math.max(h, 0.6)}
              rx="1"
              fill={color}
              opacity={positive ? 0.92 : 0.85}
              style={{
                transformBox: 'fill-box',
                transformOrigin: positive ? 'bottom' : 'top',
                animation: `growbar 0.5s ease ${0.05 * i}s both`,
              }}
            />
            {!compact && (
              <text
                x={x + barW / 2}
                y="98"
                textAnchor="middle"
                fontSize="4.2"
                fill="var(--muted)"
                fontFamily="var(--body)"
                style={{ fontVariantNumeric: 'tabular-nums' }}
              >
                {d.year}
              </text>
            )}
          </g>
        )
      })}
    </svg>
  )
}
