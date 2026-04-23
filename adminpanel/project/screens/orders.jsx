const ORDERS = [
  { id:"#CR-10824", cust:"Amelia Patel",  email:"amelia@lumn.co",   date:"Apr 22, 11:42", items:3, total:"$248.00", status:"paid",    ship:"Shipped",    color:"oklch(70% 0.15 30)" },
  { id:"#CR-10823", cust:"Rohan Kapoor",  email:"rohan.k@gmail.com", date:"Apr 22, 11:18", items:1, total:"$89.50",  status:"pending", ship:"Processing", color:"oklch(70% 0.15 260)" },
  { id:"#CR-10822", cust:"Yuki Tanaka",   email:"y.tanaka@mail.jp", date:"Apr 22, 10:51", items:5, total:"$612.00", status:"paid",    ship:"Packed",     color:"oklch(70% 0.15 150)" },
  { id:"#CR-10821", cust:"Sofía Alarcón", email:"sofia@alarcon.mx", date:"Apr 22, 10:07", items:2, total:"$154.90", status:"paid",    ship:"Shipped",    color:"oklch(70% 0.15 330)" },
  { id:"#CR-10820", cust:"Jonas Lindgren", email:"jonas@lind.se",    date:"Apr 22, 09:44", items:1, total:"$42.00",  status:"refund",  ship:"Returned",   color:"oklch(70% 0.15 70)" },
  { id:"#CR-10819", cust:"Naledi Mokoena", email:"naledi@cape.za",    date:"Apr 22, 09:12", items:4, total:"$318.25", status:"paid",    ship:"Delivered",  color:"oklch(70% 0.15 200)" },
  { id:"#CR-10818", cust:"Theo Van Dyke",  email:"theo@vd.nl",        date:"Apr 21, 18:30", items:2, total:"$97.00",  status:"pending", ship:"Processing", color:"oklch(70% 0.15 110)" },
  { id:"#CR-10817", cust:"Priya Rau",      email:"priya.rau@hey.com", date:"Apr 21, 17:02", items:3, total:"$204.40", status:"paid",    ship:"Shipped",    color:"oklch(70% 0.15 40)"  },
];

const OrdersScreen = () => (
  <div className="screen">
    <Sidebar active="orders"/>
    <div className="main">
      <Topbar title="Orders" crumb="Home / Orders · 24 need your attention"/>

      {/* KPI strip */}
      <div className="row">
        {[
          { label:"Open orders",    v:"1,284", delta:"+4.1%", hi:true },
          { label:"Awaiting fulfillment", v:"312", delta:"+12 today" },
          { label:"Returns pending",v:"28",    delta:"-6%",   neg:true },
          { label:"Avg order value",v:"$84.20",delta:"+2.8%" },
          { label:"Today's revenue",v:"$18,204",delta:"+9.4%" },
        ].map((k,i)=>(
          <div key={i} className={"card " + (k.hi ? "accent" : "")} style={{flex:1, padding:'16px 18px'}}>
            <div style={{fontSize:12, color:'var(--ink-2)'}}>{k.label}</div>
            <div style={{display:'flex', alignItems:'baseline', gap:8, marginTop:6}}>
              <div style={{fontSize:22, fontWeight:600, letterSpacing:'-0.02em'}}>{k.v}</div>
              <span className={"pill " + (k.neg ? "neg" : "")} style={{padding:'2px 7px', fontSize:10}}>{k.delta}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Tabs + toolbar */}
      <div className="card" style={{padding:0, display:'flex', flexDirection:'column', flex:1, minHeight:0, overflow:'hidden'}}>
        <div style={{display:'flex', alignItems:'center', padding:'14px 18px', borderBottom:'1px solid var(--line)', gap:6}}>
          {[
            {n:"All orders", c:1284, active:true},
            {n:"Unfulfilled", c:312},
            {n:"Paid", c:942},
            {n:"Returns", c:28},
            {n:"Draft", c:14},
          ].map((t,i)=>(
            <div key={i} style={{
              padding:'8px 14px', borderRadius:999, fontSize:13, fontWeight:500,
              background: t.active ? 'var(--ink)' : 'transparent',
              color: t.active ? '#fff' : 'var(--ink-2)',
              cursor:'pointer', display:'flex', gap:8, alignItems:'center'
            }}>
              {t.n}
              <span style={{
                fontSize:11,
                padding:'1px 7px', borderRadius:999,
                background: t.active ? 'rgba(255,255,255,0.2)' : 'var(--line-2)',
                color: t.active ? '#fff' : 'var(--ink-3)'
              }}>{t.c}</span>
            </div>
          ))}
          <div style={{flex:1}}/>
          <button className="btn ghost"><Icon.filter style={{width:14, height:14}}/> Filter · 2</button>
          <button className="btn ghost"><Icon.export style={{width:14, height:14}}/> Export</button>
          <button className="btn primary"><Icon.plus style={{width:14, height:14}}/> New order</button>
        </div>

        {/* Chips of active filters */}
        <div style={{display:'flex', gap:8, padding:'10px 18px', background:'var(--card-2)', borderBottom:'1px solid var(--line)'}}>
          <span style={{fontSize:11, color:'var(--ink-3)', alignSelf:'center', textTransform:'uppercase', letterSpacing:'0.06em'}}>Filters:</span>
          <span className="status-chip pending" style={{background:'var(--accent-soft)', color:'var(--accent-ink)'}}>Status: Paid, Pending ✕</span>
          <span className="status-chip" style={{background:'var(--line-2)', color:'var(--ink-2)'}}>Last 7 days ✕</span>
          <span style={{fontSize:12, color:'var(--accent-ink)', fontWeight:600, alignSelf:'center', marginLeft:'auto'}}>Clear all</span>
        </div>

        {/* Table */}
        <div style={{flex:1, overflow:'hidden'}}>
          <table className="table">
            <thead>
              <tr>
                <th style={{width:36}}><span className="cb"/></th>
                <th>Order</th>
                <th>Customer</th>
                <th>Date</th>
                <th>Items</th>
                <th>Total</th>
                <th>Payment</th>
                <th>Fulfillment</th>
                <th style={{width:40}}></th>
              </tr>
            </thead>
            <tbody>
              {ORDERS.map((o,i)=>(
                <tr key={i}>
                  <td><span className={"cb" + (i===0 || i===2 ? " on" : "")}>{(i===0 || i===2) && <Icon.check style={{width:10, height:10}}/>}</span></td>
                  <td style={{fontWeight:600}} className="mono">{o.id}</td>
                  <td>
                    <div style={{display:'flex', alignItems:'center', gap:10}}>
                      <div className="avatar-sm" style={{background:o.color}}>{o.cust.split(' ').map(s=>s[0]).join('').slice(0,2)}</div>
                      <div>
                        <div style={{fontWeight:600}}>{o.cust}</div>
                        <div style={{fontSize:11, color:'var(--ink-3)'}}>{o.email}</div>
                      </div>
                    </div>
                  </td>
                  <td style={{color:'var(--ink-2)'}} className="mono">{o.date}</td>
                  <td className="mono">{o.items}</td>
                  <td style={{fontWeight:600}} className="mono">{o.total}</td>
                  <td><span className={"status-chip " + o.status}>{o.status === 'paid' ? 'Paid' : o.status === 'pending' ? 'Pending' : 'Refunded'}</span></td>
                  <td><span className={"status-chip " + (o.ship === 'Shipped' || o.ship === 'Delivered' ? 'ship' : o.ship === 'Returned' ? 'refund' : 'pending')}>{o.ship}</span></td>
                  <td><Icon.dots style={{width:16, height:16, color:'var(--ink-3)'}}/></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div style={{display:'flex', alignItems:'center', padding:'12px 18px', borderTop:'1px solid var(--line)', fontSize:12, color:'var(--ink-3)'}}>
          <span>Showing 1–8 of 1,284 orders</span>
          <div style={{flex:1}}/>
          <div style={{display:'flex', gap:4}}>
            {["‹","1","2","3","4","…","161","›"].map((p,i)=>(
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

Object.assign(window, { OrdersScreen });
