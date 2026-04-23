// Hand-drawn SVG charts
const AREA_ORANGE = "oklch(58% 0.19 275)";
const AREA_ORANGE_SOFT = "oklch(76% 0.12 275)";

// ---- Revenue dual-line + area ----
const RevenueChart = ({ width = 620, height = 260 }) => {
  const days = ["12 Aug","13","14","15","16","17","18","19"];
  const revenue = [62,78,58,95,118,88,72,102];
  const orders  = [38,52,42,60,72,50,46,66];
  const pad = { l: 34, r: 16, t: 16, b: 28 };
  const w = width - pad.l - pad.r;
  const h = height - pad.t - pad.b;
  const max = 140;
  const x = i => pad.l + (i / (days.length - 1)) * w;
  const y = v => pad.t + h - (v / max) * h;

  // Catmull-Rom-ish smooth path
  const smooth = (vals) => {
    const pts = vals.map((v, i) => [x(i), y(v)]);
    let d = `M ${pts[0][0]},${pts[0][1]}`;
    for (let i = 0; i < pts.length - 1; i++) {
      const [x0,y0] = pts[Math.max(0,i-1)];
      const [x1,y1] = pts[i];
      const [x2,y2] = pts[i+1];
      const [x3,y3] = pts[Math.min(pts.length-1, i+2)];
      const cp1x = x1 + (x2 - x0) / 6;
      const cp1y = y1 + (y2 - y0) / 6;
      const cp2x = x2 - (x3 - x1) / 6;
      const cp2y = y2 - (y3 - y1) / 6;
      d += ` C ${cp1x},${cp1y} ${cp2x},${cp2y} ${x2},${y2}`;
    }
    return d;
  };
  const rpath = smooth(revenue);
  const opath = smooth(orders);
  const areaPath = rpath + ` L ${x(revenue.length-1)},${pad.t+h} L ${x(0)},${pad.t+h} Z`;

  const highlight = 4; // index of 16 Aug
  const yTicks = [0, 35, 70, 105, 140];

  return (
    <svg width={width} height={height} style={{display:'block'}}>
      <defs>
        <linearGradient id="rev-area" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor={AREA_ORANGE} stopOpacity="0.25"/>
          <stop offset="100%" stopColor={AREA_ORANGE} stopOpacity="0"/>
        </linearGradient>
      </defs>
      {/* grid */}
      {yTicks.map((t,i) => (
        <g key={i}>
          <line x1={pad.l} x2={pad.l+w} y1={y(t)} y2={y(t)} stroke="#EADFCF" strokeDasharray="2 4" />
          <text x={pad.l-8} y={y(t)+3} fontSize="10" fill="#8C8578" textAnchor="end">{t}K</text>
        </g>
      ))}
      {/* highlight column */}
      <rect x={x(highlight)-22} y={pad.t} width="44" height={h} fill={AREA_ORANGE} opacity="0.08" rx="6"/>
      {/* area */}
      <path d={areaPath} fill="url(#rev-area)" />
      {/* orders dashed */}
      <path d={opath} stroke={AREA_ORANGE_SOFT} strokeWidth="2" fill="none" strokeDasharray="4 4" />
      {/* revenue line */}
      <path d={rpath} stroke={AREA_ORANGE} strokeWidth="2.5" fill="none" />
      {/* highlight point + tooltip */}
      <line x1={x(highlight)} x2={x(highlight)} y1={y(revenue[highlight])} y2={pad.t+h} stroke={AREA_ORANGE} strokeDasharray="3 3" opacity="0.5"/>
      <circle cx={x(highlight)} cy={y(revenue[highlight])} r="5" fill="#fff" stroke={AREA_ORANGE} strokeWidth="2.5"/>
      <g transform={`translate(${x(highlight)-42}, ${y(revenue[highlight])-46})`}>
        <rect width="84" height="36" rx="8" fill="#1F1B16"/>
        <text x="10" y="15" fontSize="10" fill="#B8AE9F">Revenue</text>
        <text x="10" y="29" fontSize="12" fontWeight="600" fill="#fff">$14,521</text>
      </g>
      {/* x labels */}
      {days.map((d,i) => (
        <text key={i} x={x(i)} y={height-8} fontSize="10" fill="#8C8578" textAnchor="middle">{d}</text>
      ))}
    </svg>
  );
};

// ---- Donut (top categories) ----
const Donut = ({ size = 180, data }) => {
  const cx = size/2, cy = size/2;
  const rO = size/2 - 6, rI = rO - 22;
  const total = data.reduce((a,b) => a + b.value, 0);
  let acc = -Math.PI / 2;
  const arc = (from, to) => {
    const large = (to - from) > Math.PI ? 1 : 0;
    const x0 = cx + Math.cos(from)*rO, y0 = cy + Math.sin(from)*rO;
    const x1 = cx + Math.cos(to)*rO,   y1 = cy + Math.sin(to)*rO;
    const x2 = cx + Math.cos(to)*rI,   y2 = cy + Math.sin(to)*rI;
    const x3 = cx + Math.cos(from)*rI, y3 = cy + Math.sin(from)*rI;
    return `M ${x0},${y0} A ${rO},${rO} 0 ${large} 1 ${x1},${y1} L ${x2},${y2} A ${rI},${rI} 0 ${large} 0 ${x3},${y3} Z`;
  };
  return (
    <svg width={size} height={size}>
      {data.map((d, i) => {
        const frac = d.value/total;
        const from = acc;
        const to = acc + frac*Math.PI*2 - 0.02;
        acc += frac*Math.PI*2;
        return <path key={i} d={arc(from, to)} fill={d.color} />;
      })}
      <text x={cx} y={cy-4} textAnchor="middle" fontSize="10" fill="#8C8578">Total sales</text>
      <text x={cx} y={cy+14} textAnchor="middle" fontSize="18" fontWeight="600" fill="#1F1B16">$3.4M</text>
    </svg>
  );
};

// ---- Radial gauge (monthly target) ----
const RadialGauge = ({ width = 200, value = 0.85 }) => {
  const stroke = 16;
  const pad = stroke / 2 + 2;
  const r = width / 2 - pad;
  const cx = width / 2;
  const cy = pad + r;        // baseline of the semicircle
  const height = cy + pad;   // tight bounding box
  const start = Math.PI, end = 0;
  const a = start - (start - end) * value;
  const arc = (rr, from, to) => {
    const large = Math.abs(to - from) > Math.PI ? 1 : 0;
    const sweep = from < to ? 1 : 0;
    const x0 = cx + Math.cos(from)*rr, y0 = cy + Math.sin(from)*rr;
    const x1 = cx + Math.cos(to)*rr,   y1 = cy + Math.sin(to)*rr;
    return `M ${x0},${y0} A ${rr},${rr} 0 ${large} ${sweep} ${x1},${y1}`;
  };
  return (
    <svg width={width} height={height} style={{display:'block'}}>
      <path d={arc(r, start, end)} stroke="oklch(92% 0.05 275)" strokeWidth={stroke} fill="none" strokeLinecap="round" />
      <path d={arc(r, start, a)}   stroke="oklch(58% 0.19 275)" strokeWidth={stroke} fill="none" strokeLinecap="round" />
      <text x={cx} y={cy - 22} textAnchor="middle" fontSize="26" fontWeight="600" fill="#161828">{Math.round(value*100)}%</text>
      <text x={cx} y={cy - 6} textAnchor="middle" fontSize="10" fill="#868AA0">of $600K target</text>
    </svg>
  );
};

// ---- Funnel stacked bars (conversion) ----
const Funnel = ({ width = 440, height = 220 }) => {
  const steps = [
    { label: "Views",    sub: "Product", value: 25000, delta: "+9%" },
    { label: "Add cart", sub: "",        value: 12000, delta: "+6%" },
    { label: "Checkout", sub: "Proceed", value: 8500,  delta: "+4%" },
    { label: "Purchase", sub: "Completed",value: 6200, delta: "+7%" },
    { label: "Abandon",  sub: "Carts",   value: 3000,  delta: "-5%", neg: true },
  ];
  const max = 25000;
  const bw = (width - 40) / steps.length - 10;
  const base = height - 38;
  return (
    <svg width={width} height={height}>
      {steps.map((s, i) => {
        const h = (s.value/max) * (base - 70);
        const x = 20 + i*((width-40)/steps.length);
        return (
          <g key={i}>
            <rect x={x} y={base - h} width={bw} height={h} rx="10"
              fill={i === 0 ? "oklch(76% 0.12 275)" : i === steps.length-1 ? "oklch(92% 0.05 275)" : "oklch(84% 0.09 275)"} />
            <text x={x+bw/2} y={base - h - 30} textAnchor="middle" fontSize="10" fill="#8C8578">{s.sub}</text>
            <text x={x+bw/2} y={base - h - 16} textAnchor="middle" fontSize="16" fontWeight="600" fill="#1F1B16">{s.value.toLocaleString()}</text>
            <text x={x+bw/2} y={base + 14} textAnchor="middle" fontSize="10" fill="#8C8578">{s.label}</text>
            <text x={x+bw/2} y={base + 28} textAnchor="middle" fontSize="10" fontWeight="600" fill={s.neg ? "oklch(60% 0.18 25)" : "oklch(52% 0.15 150)"}>{s.delta}</text>
          </g>
        );
      })}
    </svg>
  );
};

// ---- Horizontal progress bars (countries/traffic) ----
const ProgressRow = ({ label, pct, value }) => (
  <div style={{display:'flex', alignItems:'center', gap:10, marginBottom:10}}>
    <div style={{width:110, fontSize:12, color:'var(--ink-2)'}}>{label}</div>
    <div style={{flex:1, height:6, borderRadius:999, background:'var(--line-2)', overflow:'hidden'}}>
      <div style={{width:`${pct}%`, height:'100%', background:'var(--accent)', borderRadius:999}} />
    </div>
    <div style={{width:40, textAlign:'right', fontSize:12, fontWeight:600}}>{value}</div>
  </div>
);

// ---- Sparkline ----
const Spark = ({ values, color = AREA_ORANGE, width = 110, height = 34 }) => {
  const max = Math.max(...values), min = Math.min(...values);
  const x = i => (i/(values.length-1))*width;
  const y = v => height - ((v-min)/(max-min || 1))*(height-4) - 2;
  const d = values.map((v,i) => `${i===0?'M':'L'} ${x(i)},${y(v)}`).join(' ');
  return (
    <svg width={width} height={height}>
      <path d={d} fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
};

// ---- Bar chart (customers over time) ----
const BarChart = ({ width = 620, height = 220, data }) => {
  const max = Math.max(...data.map(d => d.value));
  const pad = { l: 34, r: 12, t: 16, b: 28 };
  const w = width - pad.l - pad.r;
  const h = height - pad.t - pad.b;
  const bw = w/data.length - 8;
  return (
    <svg width={width} height={height}>
      {[0, max/4, max/2, 3*max/4, max].map((t,i) => (
        <g key={i}>
          <line x1={pad.l} x2={pad.l+w} y1={pad.t+h - (t/max)*h} y2={pad.t+h - (t/max)*h} stroke="#EADFCF" strokeDasharray="2 4"/>
          <text x={pad.l-8} y={pad.t+h - (t/max)*h + 3} fontSize="10" fill="#8C8578" textAnchor="end">{Math.round(t)}</text>
        </g>
      ))}
      {data.map((d,i) => {
        const bh = (d.value/max)*h;
        const x = pad.l + i*(w/data.length) + 4;
        return (
          <g key={i}>
            <rect x={x} y={pad.t+h-bh} width={bw} height={bh} rx="6" fill={d.hi ? "oklch(58% 0.19 275)" : "oklch(84% 0.09 275)"} />
            <text x={x+bw/2} y={height-8} fontSize="10" fill="#8C8578" textAnchor="middle">{d.label}</text>
          </g>
        );
      })}
    </svg>
  );
};

Object.assign(window, { RevenueChart, Donut, RadialGauge, Funnel, ProgressRow, Spark, BarChart });
