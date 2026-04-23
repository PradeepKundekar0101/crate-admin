const CUSTOMERS = [
  { name:"Amelia Patel",   email:"amelia@lumn.co",    loc:"Portland, US",   orders:18, spent:"$2,418.00", last:"2 days ago", tier:"VIP",      color:"oklch(70% 0.15 30)"  },
  { name:"Rohan Kapoor",   email:"rohan.k@gmail.com", loc:"Mumbai, IN",     orders:6,  spent:"$512.50",   last:"1 week ago",  tier:"Regular",  color:"oklch(70% 0.15 260)" },
  { name:"Yuki Tanaka",    email:"y.tanaka@mail.jp",  loc:"Osaka, JP",      orders:24, spent:"$4,112.00", last:"5 hr ago",   tier:"VIP",      color:"oklch(70% 0.15 150)" },
  { name:"Sofía Alarcón",  email:"sofia@alarcon.mx",  loc:"Mexico City, MX",orders:11, spent:"$1,284.90", last:"Yesterday",  tier:"Regular",  color:"oklch(70% 0.15 330)" },
  { name:"Jonas Lindgren", email:"jonas@lind.se",     loc:"Stockholm, SE",  orders:2,  spent:"$84.00",    last:"3 weeks ago",tier:"New",      color:"oklch(70% 0.15 70)"  },
  { name:"Naledi Mokoena", email:"naledi@cape.za",    loc:"Cape Town, ZA",  orders:9,  spent:"$938.25",   last:"4 days ago", tier:"Regular",  color:"oklch(70% 0.15 200)" },
  { name:"Theo Van Dyke",  email:"theo@vd.nl",        loc:"Amsterdam, NL",  orders:14, spent:"$2,080.00", last:"1 day ago",  tier:"VIP",      color:"oklch(70% 0.15 110)" },
  { name:"Priya Rau",      email:"priya.rau@hey.com", loc:"Bengaluru, IN",  orders:7,  spent:"$604.40",   last:"12 hr ago",  tier:"Regular",  color:"oklch(70% 0.15 40)"  },
];

const tierChip = (t) => {
  const map = {
    VIP:     { bg:'var(--accent)',     c:'#fff' },
    Regular: { bg:'var(--line-2)',     c:'var(--ink-2)' },
    New:     { bg:'var(--pos-soft)',   c:'var(--pos)' },
  }[t];
  return <span style={{padding:'3px 10px', borderRadius:999, fontSize:11, fontWeight:600, background:map.bg, color:map.c}}>{t}</span>;
};

const CustomersScreen = () => (
  <div className="screen">
    <Sidebar active="customers"/>
    <div className="main">
      <Topbar title="Customers" crumb="Home / Customers · 12,408 total · +124 this week"/>

      {/* Top row: KPIs + acquisition chart */}
      <div className="row" style={{flexShrink:0}}>
        <div className="card accent" style={{flex:1}}>
          <div className="kpi-label"><span>Total customers</span><div className="ic"><Icon.users style={{width:18, height:18}}/></div></div>
          <div className="kpi-value"><span className="num">12,408</span><span className="pill"><Icon.up style={{width:10, height:10}}/>+124</span></div>
          <div className="kpi-foot">this week</div>
        </div>
        <div className="card" style={{flex:1}}>
          <div className="kpi-label"><span>New this month</span></div>
          <div className="kpi-value"><span className="num">1,842</span><span className="pill"><Icon.up style={{width:10, height:10}}/>+14.2%</span></div>
          <div className="kpi-foot">vs previous month</div>
        </div>
        <div className="card" style={{flex:1}}>
          <div className="kpi-label"><span>Repeat rate</span></div>
          <div className="kpi-value"><span className="num">38.6%</span><span className="pill"><Icon.up style={{width:10, height:10}}/>+2.1%</span></div>
          <div className="kpi-foot">customers buying &gt;1×</div>
        </div>
        <div className="card" style={{flex:1}}>
          <div className="kpi-label"><span>Avg lifetime value</span></div>
          <div className="kpi-value"><span className="num">$412.80</span><span className="pill neg"><Icon.down style={{width:10, height:10}}/>-0.8%</span></div>
          <div className="kpi-foot">rolling 12-month</div>
        </div>
        <div className="card" style={{flex:1}}>
          <div className="kpi-label"><span>Churn risk</span></div>
          <div className="kpi-value"><span className="num">284</span><span className="pill neg">action</span></div>
          <div className="kpi-foot">inactive &gt; 90 days</div>
        </div>
      </div>

      {/* Second row: acquisition chart + segments */}
      <div className="row" style={{flexShrink:0}}>
        <div className="card" style={{flex:2}}>
          <div className="card-head">
            <div>
              <h3>New customers by week</h3>
              <div style={{fontSize:11, color:'var(--ink-3)', marginTop:4}}>12 weeks · organic + paid</div>
            </div>
            <span className="pill dark">Last 12 weeks <Icon.chev/></span>
          </div>
          <BarChart width={620} height={180} data={[
            {label:"W06", value:72},{label:"W07", value:84},{label:"W08", value:65},
            {label:"W09", value:96},{label:"W10", value:112},{label:"W11", value:88},
            {label:"W12", value:124},{label:"W13", value:142, hi:true},{label:"W14", value:108},
            {label:"W15", value:118},{label:"W16", value:132},{label:"W17", value:154, hi:true},
          ]}/>
        </div>
        <div className="card" style={{flex:1}}>
          <div className="card-head">
            <h3>Segments</h3>
            <Icon.dots style={{width:16, height:16, color:'var(--ink-3)'}}/>
          </div>
          {[
            { n:"VIP (5+ orders)",     v:"1,284", p:62, c:"oklch(58% 0.19 275)" },
            { n:"Regular",             v:"6,418", p:48, c:"oklch(70% 0.15 265)" },
            { n:"New (last 30 d)",     v:"1,842", p:34, c:"oklch(80% 0.11 260)" },
            { n:"At-risk / dormant",   v:"2,864", p:24, c:"oklch(60% 0.18 25)" },
          ].map((s,i)=>(
            <div key={i} style={{padding:'10px 0', borderBottom: i<3 ? '1px solid var(--line-2)' : 'none'}}>
              <div style={{display:'flex', alignItems:'center', gap:8, marginBottom:6}}>
                <span style={{width:8, height:8, borderRadius:3, background:s.c}}/>
                <span style={{flex:1, fontSize:13, fontWeight:500}}>{s.n}</span>
                <span style={{fontSize:13, fontWeight:600}} className="mono">{s.v}</span>
              </div>
              <div style={{height:4, borderRadius:999, background:'var(--line-2)', overflow:'hidden'}}>
                <div style={{width:`${s.p}%`, height:'100%', background:s.c}}/>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Directory */}
      <div className="card" style={{padding:0, display:'flex', flexDirection:'column', flex:1, minHeight:0, overflow:'hidden'}}>
        <div style={{display:'flex', alignItems:'center', padding:'14px 18px', borderBottom:'1px solid var(--line)', gap:12}}>
          <h3 style={{margin:0, fontSize:15, fontWeight:600}}>Customer directory</h3>
          <span style={{fontSize:11, color:'var(--ink-3)'}}>12,408 records</span>
          <div style={{flex:1}}/>
          <div className="search" style={{margin:0, width:260, padding:'8px 12px'}}>
            <Icon.search style={{width:14, height:14}}/><span>Search by name, email…</span>
          </div>
          <button className="btn ghost"><Icon.filter style={{width:14, height:14}}/> Segment</button>
          <button className="btn ghost"><Icon.export style={{width:14, height:14}}/> Export CSV</button>
          <button className="btn primary"><Icon.plus style={{width:14, height:14}}/> Add customer</button>
        </div>

        <div style={{flex:1, overflow:'hidden'}}>
          <table className="table">
            <thead>
              <tr>
                <th style={{width:36}}><span className="cb"/></th>
                <th>Customer</th>
                <th>Location</th>
                <th>Orders</th>
                <th>Total spent</th>
                <th>Last order</th>
                <th>Tier</th>
                <th>Trend</th>
                <th style={{width:40}}></th>
              </tr>
            </thead>
            <tbody>
              {CUSTOMERS.map((c,i)=>(
                <tr key={i}>
                  <td><span className={"cb" + (i===0 ? " on" : "")}>{i===0 && <Icon.check style={{width:10, height:10}}/>}</span></td>
                  <td>
                    <div style={{display:'flex', alignItems:'center', gap:10}}>
                      <div className="avatar-sm" style={{background:c.color}}>{c.name.split(' ').map(s=>s[0]).join('').slice(0,2)}</div>
                      <div>
                        <div style={{fontWeight:600}}>{c.name}</div>
                        <div style={{fontSize:11, color:'var(--ink-3)'}}>{c.email}</div>
                      </div>
                    </div>
                  </td>
                  <td style={{color:'var(--ink-2)'}}>{c.loc}</td>
                  <td className="mono">{c.orders}</td>
                  <td style={{fontWeight:600}} className="mono">{c.spent}</td>
                  <td style={{color:'var(--ink-2)'}}>{c.last}</td>
                  <td>{tierChip(c.tier)}</td>
                  <td><Spark values={[20+i*3, 28, 22, 36, 30, 42, 38, 50+i*2]} width={80} height={24} color={c.tier==='VIP' ? 'oklch(55% 0.15 150)' : 'oklch(58% 0.19 275)'}/></td>
                  <td><Icon.dots style={{width:16, height:16, color:'var(--ink-3)'}}/></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div style={{display:'flex', alignItems:'center', padding:'12px 18px', borderTop:'1px solid var(--line)', fontSize:12, color:'var(--ink-3)'}}>
          <span>Showing 1–8 of 12,408 customers</span>
          <div style={{flex:1}}/>
          <div style={{display:'flex', gap:4}}>
            {["‹","1","2","3","4","…","1551","›"].map((p,i)=>(
              <div key={i} style={{
                minWidth:28, height:28, padding:'0 8px', display:'grid', placeItems:'center',
                borderRadius:8, fontSize:12, fontWeight:500,
                background: p==="1" ? 'var(--ink)' : 'transparent',
                color: p==="1" ? '#fff' : 'var(--ink-2)'
              }}>{p}</div>
            ))}
          </div>
        </div>
      </div>
    </div>
  </div>
);

Object.assign(window, { CustomersScreen });
