const LoginScreen = () => (
  <div className="screen" style={{background:'var(--bg)'}}>
    {/* Left brand panel */}
    <div style={{
      width: 620, height: '100%',
      background: 'linear-gradient(160deg, oklch(62% 0.18 275), oklch(48% 0.21 285))',
      padding: '42px 48px',
      display: 'flex', flexDirection: 'column',
      color: '#fff',
      position: 'relative', overflow: 'hidden'
    }}>
      {/* decorative circles */}
      <svg style={{position:'absolute', right:-120, top:-120, opacity:0.2}} width="420" height="420">
        <circle cx="210" cy="210" r="200" fill="none" stroke="#fff" strokeWidth="1"/>
        <circle cx="210" cy="210" r="150" fill="none" stroke="#fff" strokeWidth="1"/>
        <circle cx="210" cy="210" r="100" fill="none" stroke="#fff" strokeWidth="1"/>
      </svg>
      <svg style={{position:'absolute', left:-80, bottom:-80, opacity:0.15}} width="320" height="320">
        <circle cx="160" cy="160" r="150" fill="none" stroke="#fff" strokeWidth="1"/>
        <circle cx="160" cy="160" r="100" fill="none" stroke="#fff" strokeWidth="1"/>
      </svg>

      <div className="logo" style={{padding:0, color:'#fff'}}>
        <div className="logo-mark" style={{background:'#fff', color:'oklch(50% 0.21 275)'}}>C</div>
        <div style={{color:'#fff'}}>Crate<span style={{fontWeight:400, opacity:.7, marginLeft:2}}>/admin</span></div>
      </div>

      <div style={{flex:1, display:'flex', flexDirection:'column', justifyContent:'center', maxWidth:440, position:'relative'}}>
        <div style={{fontSize:13, opacity:0.85, marginBottom:14, letterSpacing:'0.08em', textTransform:'uppercase'}}>Merchant console · v4.2</div>
        <h2 style={{fontSize:44, fontWeight:600, letterSpacing:'-0.03em', lineHeight:1.1, margin:'0 0 18px'}}>
          Run your whole storefront from one warm, quiet cockpit.
        </h2>
        <p style={{fontSize:15, opacity:0.9, lineHeight:1.55, margin:'0 0 30px', maxWidth:380}}>
          Orders, inventory, customers and campaigns — all in sync, all in real time. No tab juggling, no stale reports.
        </p>

        {/* Mini stat card */}
        <div style={{
          background:'rgba(255,255,255,0.16)',
          backdropFilter:'blur(6px)',
          border:'1px solid rgba(255,255,255,0.22)',
          borderRadius:18, padding:'18px 20px',
          display:'flex', gap:24, maxWidth:420
        }}>
          <div>
            <div style={{fontSize:11, opacity:0.8, textTransform:'uppercase', letterSpacing:'0.08em'}}>Today</div>
            <div style={{fontSize:24, fontWeight:600, marginTop:4}}>$18,204</div>
            <div style={{fontSize:11, opacity:0.8}}>342 orders · 2.4% conv.</div>
          </div>
          <div style={{width:1, background:'rgba(255,255,255,0.25)'}}/>
          <div style={{flex:1}}>
            <svg width="100%" height="54" viewBox="0 0 200 54" preserveAspectRatio="none">
              <path d="M0,40 C20,30 40,44 60,34 C80,24 100,42 120,28 C140,16 160,32 180,20 L200,14 L200,54 L0,54 Z" fill="rgba(255,255,255,0.25)"/>
              <path d="M0,40 C20,30 40,44 60,34 C80,24 100,42 120,28 C140,16 160,32 180,20 L200,14" fill="none" stroke="#fff" strokeWidth="2"/>
            </svg>
          </div>
        </div>
      </div>

      <div style={{display:'flex', gap:20, fontSize:12, opacity:0.85}}>
        <span>© 2026 Crate Commerce</span>
        <span>·</span>
        <span>Privacy</span>
        <span>·</span>
        <span>Status · All systems normal</span>
      </div>
    </div>

    {/* Right login */}
    <div style={{flex:1, display:'flex', alignItems:'center', justifyContent:'center', padding:40}}>
      <div style={{width:'100%', maxWidth:420}}>
        <div style={{fontSize:12, color:'var(--ink-3)', marginBottom:8, letterSpacing:'0.08em', textTransform:'uppercase'}}>Welcome back</div>
        <h1 style={{fontSize:34, fontWeight:600, letterSpacing:'-0.02em', margin:'0 0 8px'}}>Sign in to Crate</h1>
        <div style={{color:'var(--ink-2)', marginBottom:28}}>Use your merchant account. New here? <span style={{color:'var(--accent-ink)', fontWeight:600}}>Request access →</span></div>

        {/* OAuth buttons */}
        <div style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap:10, marginBottom:18}}>
          <button className="btn ghost" style={{justifyContent:'center', padding:'12px'}}>
            <Icon.google style={{width:18, height:18}} /> Google
          </button>
          <button className="btn ghost" style={{justifyContent:'center', padding:'12px'}}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="#1F1B16"><path d="M16.3 1.7c0 1.3-.5 2.6-1.4 3.5-1 1-2.2 1.6-3.5 1.5-.1-1.3.5-2.6 1.4-3.5.9-1 2.3-1.6 3.5-1.5Zm4.5 16.6c-.6 1.3-1.3 2.5-2.3 3.6-1 1-1.8 1.4-2.9 1.4-1.1 0-1.6-.6-2.9-.6-1.3 0-2 .6-3 .6-1 0-1.9-.6-2.9-1.4C4.2 20 2 16 2 12.2c0-3.8 2.4-5.8 4.8-5.8 1.1 0 2.2.6 2.9.6.7 0 2-.8 3.4-.7.6 0 2.4.2 3.5 1.8-.1.1-2.1 1.3-2 3.7 0 2.9 2.5 3.9 2.5 3.9-.1.1-.4 1.3-1.3 2.6Z"/></svg>
            Apple
          </button>
        </div>

        <div style={{display:'flex', alignItems:'center', gap:10, margin:'18px 0', color:'var(--ink-3)', fontSize:11, letterSpacing:'0.08em'}}>
          <div style={{flex:1, height:1, background:'var(--line)'}}/>
          OR WITH EMAIL
          <div style={{flex:1, height:1, background:'var(--line)'}}/>
        </div>

        {/* Email */}
        <label style={{display:'block', fontSize:12, fontWeight:600, color:'var(--ink-2)', marginBottom:6}}>Work email</label>
        <div style={{display:'flex', alignItems:'center', gap:10, padding:'0 14px', background:'var(--card)', border:'1px solid var(--line)', borderRadius:12, marginBottom:14}}>
          <Icon.mail style={{width:16, height:16, color:'var(--ink-3)'}}/>
          <input style={{flex:1, border:0, outline:'none', background:'transparent', padding:'13px 0', fontSize:14, color:'var(--ink)', fontFamily:'inherit'}} defaultValue="marisol@crate.shop"/>
          <Icon.check style={{width:16, height:16, color:'var(--pos)'}}/>
        </div>

        <label style={{display:'block', fontSize:12, fontWeight:600, color:'var(--ink-2)', marginBottom:6, display:'flex', justifyContent:'space-between'}}>
          <span>Password</span>
          <span style={{color:'var(--accent-ink)', fontWeight:600}}>Forgot?</span>
        </label>
        <div style={{display:'flex', alignItems:'center', gap:10, padding:'0 14px', background:'var(--card)', border:'1px solid var(--accent)', borderRadius:12, marginBottom:18, boxShadow:'0 0 0 4px oklch(92% 0.06 65)'}}>
          <Icon.lock style={{width:16, height:16, color:'var(--ink-3)'}}/>
          <input type="password" style={{flex:1, border:0, outline:'none', background:'transparent', padding:'13px 0', fontSize:14, color:'var(--ink)', fontFamily:'inherit', letterSpacing:'0.3em'}} defaultValue="••••••••••"/>
          <Icon.eye style={{width:16, height:16, color:'var(--ink-3)'}}/>
        </div>

        <div style={{display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:22, fontSize:13}}>
          <div style={{display:'flex', alignItems:'center', gap:8}}>
            <span className="cb on"><Icon.check style={{width:10, height:10}}/></span>
            <span>Keep me signed in for 30 days</span>
          </div>
        </div>

        <button className="btn primary" style={{width:'100%', justifyContent:'center', padding:'14px', fontSize:14, borderRadius:12}}>
          Sign in to dashboard <Icon.arrow style={{width:16, height:16}}/>
        </button>

        <div style={{marginTop:26, padding:'14px 16px', background:'var(--accent-softer)', border:'1px dashed var(--accent)', borderRadius:12, display:'flex', gap:12, alignItems:'flex-start'}}>
          <div style={{width:28, height:28, borderRadius:8, background:'var(--accent)', color:'#fff', display:'grid', placeItems:'center', flexShrink:0}}>
            <Icon.lock style={{width:14, height:14}}/>
          </div>
          <div>
            <div style={{fontWeight:600, fontSize:13}}>Single sign-on available</div>
            <div style={{fontSize:12, color:'var(--ink-2)', marginTop:2}}>Your team uses SAML via Okta. <span style={{color:'var(--accent-ink)', fontWeight:600}}>Use SSO instead →</span></div>
          </div>
        </div>
      </div>
    </div>
  </div>
);

Object.assign(window, { LoginScreen });
