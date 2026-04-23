const DashboardScreen = () => (
  <div className="screen">
    <Sidebar active="dash" />
    <div className="main">
      <Topbar title="Dashboard" crumb="Home / Overview · Last refreshed 2 min ago" />

      {/* KPI row */}
      <div className="row">
        <div className="card accent" style={{flex:1}}>
          <div className="kpi-label">
            <span>Total sales</span>
            <div className="ic"><Icon.dollar style={{width:18, height:18}}/></div>
          </div>
          <div className="kpi-value">
            <span className="num">$983,410</span>
            <span className="pill"><Icon.up style={{width:10, height:10}}/>+3.34%</span>
          </div>
          <div className="kpi-foot">vs last week · goal $1.1M</div>
          <div style={{marginTop:10}}><Spark values={[20,32,28,40,34,48,42,58]} width={220} height={30}/></div>
        </div>
        <div className="card" style={{flex:1}}>
          <div className="kpi-label">
            <span>Total orders</span>
            <div className="ic" style={{background:'var(--card-2)', color:'var(--ink-2)', border:'1px solid var(--line)'}}><Icon.cart style={{width:18, height:18}}/></div>
          </div>
          <div className="kpi-value">
            <span className="num">58,375</span>
            <span className="pill neg"><Icon.down style={{width:10, height:10}}/>-2.89%</span>
          </div>
          <div className="kpi-foot">4,128 orders this week</div>
          <div style={{marginTop:10}}><Spark values={[50,42,46,40,38,34,36,32]} width={220} height={30} color="oklch(60% 0.18 25)"/></div>
        </div>
        <div className="card" style={{flex:1}}>
          <div className="kpi-label">
            <span>Total visitors</span>
            <div className="ic" style={{background:'var(--card-2)', color:'var(--ink-2)', border:'1px solid var(--line)'}}><Icon.users style={{width:18, height:18}}/></div>
          </div>
          <div className="kpi-value">
            <span className="num">237,782</span>
            <span className="pill"><Icon.up style={{width:10, height:10}}/>+8.02%</span>
          </div>
          <div className="kpi-foot">Avg session 3m 42s</div>
          <div style={{marginTop:10}}><Spark values={[18,24,22,30,34,40,44,52]} width={220} height={30} color="oklch(55% 0.15 150)"/></div>
        </div>
      </div>

      {/* Middle row */}
      <div className="row" style={{flex:1, minHeight:0}}>
        {/* Revenue */}
        <div className="card" style={{flex:2, display:'flex', flexDirection:'column'}}>
          <div className="card-head">
            <div>
              <h3>Revenue analytics</h3>
              <div style={{display:'flex', gap:14, marginTop:6, fontSize:11, color:'var(--ink-3)'}}>
                <span style={{display:'flex', alignItems:'center', gap:6}}><span style={{width:8,height:8,borderRadius:2,background:'var(--accent)'}}/>Revenue</span>
                <span style={{display:'flex', alignItems:'center', gap:6}}><span style={{width:16,height:2,background:'var(--accent-soft)', backgroundImage:'repeating-linear-gradient(90deg,oklch(76% 0.12 275) 0 3px,transparent 3px 6px)'}}/>Order count</span>
              </div>
            </div>
            <span className="pill dark">Last 8 days <Icon.chev/></span>
          </div>
          <div style={{flex:1, display:'grid', placeItems:'center'}}>
            <RevenueChart width={600} height={260}/>
          </div>
        </div>

        {/* Monthly target */}
        <div className="card" style={{flex:1, display:'flex', flexDirection:'column'}}>
          <div className="card-head">
            <h3>Monthly target</h3>
            <Icon.dots style={{width:16, height:16, color:'var(--ink-3)'}}/>
          </div>
          <div style={{display:'flex', flexDirection:'column', alignItems:'center', gap:10}}>
            <RadialGauge width={180} value={0.85}/>
            <div className="pill"><Icon.up style={{width:10, height:10}}/>+0.02% from last month</div>
          </div>
          <div style={{textAlign:'center', marginTop:12}}>
            <div style={{fontWeight:600, fontSize:14}}>Great progress 🎯</div>
            <div style={{fontSize:11.5, color:'var(--ink-2)', marginTop:4, lineHeight:1.5}}>Revenue is up <strong style={{color:'var(--accent-ink)'}}>$90,000</strong> this month. 12 days left.</div>
          </div>
          <div style={{marginTop:'auto', display:'grid', gridTemplateColumns:'1fr 1fr', gap:8, paddingTop:14}}>
            <div style={{background:'var(--card-2)', borderRadius:10, padding:'10px 12px'}}>
              <div style={{fontSize:10, color:'var(--ink-3)', textTransform:'uppercase', letterSpacing:'0.06em'}}>Target</div>
              <div style={{fontWeight:600, fontSize:15}}>$600,000</div>
            </div>
            <div style={{background:'var(--card-2)', borderRadius:10, padding:'10px 12px'}}>
              <div style={{fontSize:10, color:'var(--ink-3)', textTransform:'uppercase', letterSpacing:'0.06em'}}>Revenue</div>
              <div style={{fontWeight:600, fontSize:15}}>$510,000</div>
            </div>
          </div>
        </div>

        {/* Top categories */}
        <div className="card" style={{flex:1, display:'flex', flexDirection:'column'}}>
          <div className="card-head">
            <h3>Top categories</h3>
            <span className="card-head .link" style={{fontSize:12, color:'var(--accent-ink)', fontWeight:600}}>See all</span>
          </div>
          <div style={{display:'grid', placeItems:'center'}}>
            <Donut size={170} data={[
              { color: "oklch(58% 0.19 275)", value: 1200 },
              { color: "oklch(70% 0.15 265)", value: 950 },
              { color: "oklch(80% 0.11 260)", value: 750 },
              { color: "oklch(88% 0.07 255)", value: 500 },
            ]}/>
          </div>
          <div style={{marginTop:12, display:'flex', flexDirection:'column', gap:10}}>
            {[
              { c:"oklch(58% 0.19 275)", n:"Electronics", v:"$1,200,000" },
              { c:"oklch(70% 0.15 265)", n:"Fashion", v:"$950,000" },
              { c:"oklch(80% 0.11 260)", n:"Home & Kitchen", v:"$750,000" },
              { c:"oklch(88% 0.07 255)", n:"Beauty & Care", v:"$500,000" },
            ].map((r,i)=>(
              <div key={i} style={{display:'flex', alignItems:'center', gap:10, fontSize:12}}>
                <span style={{width:8, height:8, borderRadius:3, background:r.c}}/>
                <span style={{flex:1, color:'var(--ink-2)'}}>{r.n}</span>
                <span style={{fontWeight:600, fontVariantNumeric:'tabular-nums'}}>{r.v}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom row */}
      <div className="row" style={{minHeight:260}}>
        <div className="card" style={{flex:1}}>
          <div className="card-head">
            <h3>Active users</h3>
            <span className="pill"><Icon.up style={{width:10, height:10}}/>+8.02%</span>
          </div>
          <div style={{display:'flex', alignItems:'baseline', gap:10}}>
            <div style={{fontSize:28, fontWeight:600, letterSpacing:'-0.02em'}}>2,758</div>
            <div style={{color:'var(--ink-3)', fontSize:12}}>users · from last month</div>
          </div>
          <div style={{marginTop:14}}>
            <ProgressRow label="🇺🇸  United States"  pct={36}   value="36%"/>
            <ProgressRow label="🇬🇧  United Kingdom" pct={24}   value="24%"/>
            <ProgressRow label="🇮🇩  Indonesia"      pct={17.5} value="17.5%"/>
            <ProgressRow label="🇩🇪  Germany"        pct={15}   value="15%"/>
          </div>
        </div>
        <div className="card" style={{flex:2}}>
          <div className="card-head">
            <h3>Conversion funnel</h3>
            <span className="pill dark">This week <Icon.chev/></span>
          </div>
          <Funnel width={540} height={200}/>
        </div>
        <div className="card" style={{flex:1}}>
          <div className="card-head">
            <h3>Traffic sources</h3>
            <Icon.dots style={{width:16, height:16, color:'var(--ink-3)'}}/>
          </div>
          {/* stacked bar */}
          <div style={{display:'flex', height:44, borderRadius:8, overflow:'hidden', gap:3, marginBottom:14}}>
            <div style={{flex:40, background:'oklch(58% 0.19 275)'}}/>
            <div style={{flex:30, background:'oklch(70% 0.15 265)'}}/>
            <div style={{flex:15, background:'oklch(80% 0.11 260)'}}/>
            <div style={{flex:10, background:'oklch(88% 0.07 255)'}}/>
            <div style={{flex:5,  background:'oklch(93% 0.04 255)'}}/>
          </div>
          {[
            {c:"oklch(58% 0.19 275)", n:"Direct",       v:"40%"},
            {c:"oklch(70% 0.15 265)", n:"Organic search",v:"30%"},
            {c:"oklch(80% 0.11 260)", n:"Social media", v:"15%"},
            {c:"oklch(88% 0.07 255)", n:"Referral",     v:"10%"},
            {c:"oklch(93% 0.04 255)", n:"Email",        v:"5%"},
          ].map((r,i)=>(
            <div key={i} style={{display:'flex', alignItems:'center', gap:10, fontSize:12, padding:'5px 0'}}>
              <span style={{width:8, height:8, borderRadius:2, background:r.c}}/>
              <span style={{flex:1, color:'var(--ink-2)'}}>{r.n}</span>
              <span style={{fontWeight:600}}>{r.v}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  </div>
);

Object.assign(window, { DashboardScreen });
