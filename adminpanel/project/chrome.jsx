// Shared chrome: Sidebar + Topbar
const Sidebar = ({ active = "dash" }) => {
  const nav = [
    { id: "dash",      label: "Dashboard", icon: Icon.dash },
    { id: "orders",    label: "Orders",    icon: Icon.orders, count: 24 },
    { id: "products",  label: "Products",  icon: Icon.products },
    { id: "customers", label: "Customers", icon: Icon.customers },
    { id: "reports",   label: "Reports",   icon: Icon.reports },
    { id: "discounts", label: "Discounts", icon: Icon.discounts },
  ];
  const bottomNav = [
    { id: "integ",    label: "Integrations", icon: Icon.integ },
    { id: "help",     label: "Help Center",  icon: Icon.help },
    { id: "settings", label: "Settings",     icon: Icon.settings },
  ];
  return (
    <aside className="sidebar">
      <div className="logo">
        <div className="logo-mark">C</div>
        <div>Crate<span style={{fontWeight:400, color:'var(--ink-3)', marginLeft:2}}>/admin</span></div>
      </div>
      <div className="nav-section-label">Workspace</div>
      {nav.map(n => {
        const I = n.icon;
        return (
          <div key={n.id} className={"nav-item " + (active === n.id ? "active" : "")}>
            <I />
            <span>{n.label}</span>
            {n.count != null && <span className="count">{n.count}</span>}
          </div>
        );
      })}
      <div className="nav-section-label">Support</div>
      {bottomNav.map(n => {
        const I = n.icon;
        return (
          <div key={n.id} className={"nav-item " + (active === n.id ? "active" : "")}>
            <I /><span>{n.label}</span>
          </div>
        );
      })}
      <div className="spacer" />
      <div className="user-chip">
        <div className="avatar">MG</div>
        <div style={{flex:1}}>
          <div className="name">Marisol Greer</div>
          <div className="role">Store owner</div>
        </div>
        <Icon.chev style={{width:14, height:14, color:'var(--ink-3)'}} />
      </div>
    </aside>
  );
};

const Topbar = ({ title, crumb, children }) => (
  <div className="topbar">
    <div>
      <h1>{title}</h1>
      {crumb && <div className="crumb">{crumb}</div>}
    </div>
    {children}
    <div className="search">
      <Icon.search style={{width:16, height:16}} />
      <span>Search orders, customers, SKUs…</span>
      <span style={{marginLeft:'auto', fontSize:11, padding:'2px 6px', border:'1px solid var(--line)', borderRadius:4, color:'var(--ink-3)'}}>⌘K</span>
    </div>
    <div className="icon-btn"><Icon.chat style={{width:18, height:18}} /></div>
    <div className="icon-btn"><Icon.bell style={{width:18, height:18}} /><span className="dot" /></div>
    <div className="user">
      <div className="avatar">MG</div>
      <div>
        <div className="name">Marisol Greer</div>
        <div className="role">Owner · Portland</div>
      </div>
      <Icon.chev style={{width:14, height:14, color:'var(--ink-3)'}} />
    </div>
  </div>
);

Object.assign(window, { Sidebar, Topbar });
