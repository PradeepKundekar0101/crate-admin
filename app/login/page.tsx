"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Icon } from "../components/icons";
import { useAppToast } from "../components/app-toast";

export default function LoginPage() {
  const router = useRouter();
  const toast = useAppToast();
  const [signingIn, setSigningIn] = useState(false);
  const [showPw, setShowPw] = useState(false);
  const [remember, setRemember] = useState(true);

  async function signIn(via?: string) {
    setSigningIn(true);
    try {
      const res = await fetch("/api/auth/login", { method: "POST" });
      if (!res.ok) throw new Error("Sign in failed");
      if (via) toast(`Signed in with ${via}.`, "success");
      else toast("Welcome back! Redirecting…", "success");
      router.push("/dashboard");
      router.refresh();
    } catch {
      toast("Sign-in failed. Check your connection and try again.", "error");
    } finally {
      setSigningIn(false);
    }
  }

  return (
    <div
      className="login-page"
      style={{
        fontSize: 14,
        lineHeight: 1.45,
        color: "var(--ink)",
        fontFamily: "'Inter', ui-sans-serif, system-ui, sans-serif",
      }}
    >
      <div
        className="login-page-hero"
        style={{
        background: 'linear-gradient(160deg, oklch(62% 0.18 275), oklch(48% 0.21 285))',
        padding: 'clamp(24px,5vw,48px) clamp(20px,4vw,48px)', display: 'flex', flexDirection: 'column',
        color: '#fff', position: 'relative', overflow: 'hidden', flexShrink: 0,
      }}
      >
        <svg style={{ position: 'absolute', right: -120, top: -120, opacity: 0.2 }} width="420" height="420">
          <circle cx="210" cy="210" r="200" fill="none" stroke="#fff" strokeWidth="1" />
          <circle cx="210" cy="210" r="150" fill="none" stroke="#fff" strokeWidth="1" />
          <circle cx="210" cy="210" r="100" fill="none" stroke="#fff" strokeWidth="1" />
        </svg>
        <svg style={{ position: 'absolute', left: -80, bottom: -80, opacity: 0.15 }} width="320" height="320">
          <circle cx="160" cy="160" r="150" fill="none" stroke="#fff" strokeWidth="1" />
          <circle cx="160" cy="160" r="100" fill="none" stroke="#fff" strokeWidth="1" />
        </svg>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, fontWeight: 600, fontSize: 18, letterSpacing: '-0.02em' }}>
          <div style={{
            width: 28, height: 28, borderRadius: 8,
            background: '#fff', color: 'oklch(50% 0.21 275)',
            display: 'grid', placeItems: 'center', fontWeight: 700, fontSize: 14,
          }}>C</div>
          <div style={{ color: '#fff' }}>Crate<span style={{ fontWeight: 400, opacity: 0.7, marginLeft: 2 }}>/admin</span></div>
        </div>
        <div className="login-hero-body" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', maxWidth: 440, position: 'relative', padding: '12px 0' }}>
          <div style={{ fontSize: 13, opacity: 0.85, marginBottom: 14, letterSpacing: '0.08em', textTransform: 'uppercase' }}>Merchant console · v4.2</div>
          <h2 style={{ fontSize: 'clamp(28px, 6vw, 44px)', fontWeight: 600, letterSpacing: '-0.03em', lineHeight: 1.1, margin: '0 0 18px' }}>
            Run your whole storefront from one warm, quiet cockpit.
          </h2>
          <p style={{ fontSize: 15, opacity: 0.9, lineHeight: 1.55, margin: '0 0 30px', maxWidth: 380 }}>
            Orders, inventory, customers and campaigns — all in sync, all in real time.
          </p>
          <div style={{
            background: 'rgba(255,255,255,0.16)', backdropFilter: 'blur(6px)',
            border: '1px solid rgba(255,255,255,0.22)',
            borderRadius: 18, padding: '18px 20px', display: 'flex', gap: 24, maxWidth: 420,
          }}>
            <div>
              <div style={{ fontSize: 11, opacity: 0.8, textTransform: 'uppercase', letterSpacing: '0.08em' }}>Today</div>
              <div style={{ fontSize: 24, fontWeight: 600, marginTop: 4 }}>$18,204</div>
              <div style={{ fontSize: 11, opacity: 0.8 }}>342 orders</div>
            </div>
            <div style={{ width: 1, background: 'rgba(255,255,255,0.25)' }} />
            <div style={{ flex: 1 }}>
              <svg width="100%" height="54" viewBox="0 0 200 54" preserveAspectRatio="none">
                <path d="M0,40 C20,30 40,44 60,34 C80,24 100,42 120,28 C140,16 160,32 180,20 L200,14 L200,54 L0,54 Z" fill="rgba(255,255,255,0.25)" />
                <path d="M0,40 C20,30 40,44 60,34 C80,24 100,42 120,28 C140,16 160,32 180,20 L200,14" fill="none" stroke="#fff" strokeWidth="2" />
              </svg>
            </div>
          </div>
        </div>
        <div style={{ display: 'flex', gap: 20, fontSize: 12, opacity: 0.85, flexWrap: 'wrap' }}>
          <span>© 2026 Crate Commerce</span>
          <button type="button" onClick={() => toast("Privacy: data handling and DPA are on crate.shop/legal", "default")} style={{ background: 'none', border: 'none', color: 'inherit', cursor: 'pointer', textDecoration: 'underline', fontSize: 12 }}>Privacy</button>
          <button type="button" onClick={() => toast("Status: all regions operational. API 99.98% last 30d.", "success")} style={{ background: 'none', border: 'none', color: 'inherit', cursor: 'pointer', textDecoration: 'underline', fontSize: 12 }}>Status</button>
        </div>
      </div>

      <div
        className="login-form-panel"
        style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 'clamp(20px,5vw,40px)', background: 'var(--bg)', minWidth: 0, boxSizing: 'border-box' }}
      >
        <div style={{ width: '100%', maxWidth: 420 }}>
          <div style={{ fontSize: 12, color: 'var(--ink-3)', marginBottom: 8, letterSpacing: '0.08em', textTransform: 'uppercase' }}>Welcome back</div>
          <h1 style={{ fontSize: 34, fontWeight: 600, letterSpacing: '-0.02em', margin: '0 0 8px' }}>Sign in to Crate</h1>
          <div style={{ color: 'var(--ink-2)', marginBottom: 28 }}>
            New here?{' '}
            <button type="button" onClick={() => toast("Request sent to your admin. We’ll email onboarding steps within 1 business day.", "success")} style={{ color: 'var(--accent-ink)', fontWeight: 600, cursor: 'pointer', background: 'none', border: 'none', font: 'inherit', padding: 0 }}>Request access →</button>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginBottom: 18 }}>
            <button type="button" disabled={signingIn} onClick={() => void signIn("Google")} style={{
              display: 'inline-flex', alignItems: 'center', gap: 8, justifyContent: 'center', padding: 12, borderRadius: 10,
              fontSize: 13, fontWeight: 600, border: '1px solid var(--line)', background: 'var(--card)', color: 'var(--ink)', cursor: signingIn ? 'wait' : 'pointer',
            }}>
              <Icon.google style={{ width: 18, height: 18 }} /> Google
            </button>
            <button type="button" disabled={signingIn} onClick={() => void signIn("Apple")} style={{
              display: 'inline-flex', alignItems: 'center', gap: 8, justifyContent: 'center', padding: 12, borderRadius: 10,
              fontSize: 13, fontWeight: 600, border: '1px solid var(--line)', background: 'var(--card)', color: 'var(--ink)', cursor: signingIn ? 'wait' : 'pointer',
            }}>
              Apple
            </button>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 10, margin: '18px 0', color: 'var(--ink-3)', fontSize: 11, letterSpacing: '0.08em' }}>
            <div style={{ flex: 1, height: 1, background: 'var(--line)' }} />
            OR WITH EMAIL
            <div style={{ flex: 1, height: 1, background: 'var(--line)' }} />
          </div>

          <label style={{ display: 'block', fontSize: 12, fontWeight: 600, color: 'var(--ink-2)', marginBottom: 6 }}>Work email</label>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '0 14px', background: 'var(--card)', border: '1px solid var(--line)', borderRadius: 12, marginBottom: 14 }}>
            <Icon.mail style={{ width: 16, height: 16, color: 'var(--ink-3)' }} />
            <input
              defaultValue="marisol@crate.shop"
              style={{ flex: 1, border: 0, outline: 'none', background: 'transparent', padding: '13px 0', fontSize: 14, color: 'var(--ink)', fontFamily: 'inherit' }}
            />
            <Icon.check style={{ width: 16, height: 16, color: 'var(--pos)' }} />
          </div>

          <label style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, fontWeight: 600, color: 'var(--ink-2)', marginBottom: 6 }}>
            <span>Password</span>
            <button type="button" onClick={() => toast("Reset link sent to your work email (demo).", "success")} style={{ color: 'var(--accent-ink)', fontWeight: 600, cursor: 'pointer', background: 'none', border: 'none', font: 'inherit', padding: 0 }}>Forgot?</button>
          </label>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '0 14px', background: 'var(--card)', border: '1px solid var(--accent)', borderRadius: 12, marginBottom: 18, boxShadow: '0 0 0 4px oklch(92% 0.06 275)' }}>
            <Icon.lock style={{ width: 16, height: 16, color: 'var(--ink-3)' }} />
            <input
              type={showPw ? "text" : "password"}
              defaultValue="password123"
              style={{ flex: 1, border: 0, outline: 'none', background: 'transparent', padding: '13px 0', fontSize: 14, color: 'var(--ink)', fontFamily: 'inherit', letterSpacing: showPw ? 'inherit' : '0.3em' }}
            />
            <button type="button" onClick={() => setShowPw((s) => !s)} style={{ background: 'none', border: 'none', padding: 0, cursor: 'pointer', color: 'var(--ink-3)' }} aria-label={showPw ? "Hide password" : "Show password"}>
              <Icon.eye style={{ width: 16, height: 16 }} />
            </button>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 22, fontSize: 13 }}>
            <button type="button" onClick={() => setRemember((r) => !r)} style={{ display: 'flex', alignItems: 'center', gap: 8, background: 'none', border: 'none', font: 'inherit', cursor: 'pointer', color: 'var(--ink)' }}>
              <span style={{
                width: 16, height: 16, borderRadius: 5, display: 'inline-grid', placeItems: 'center',
                background: remember ? 'var(--accent)' : 'var(--line-2)', border: remember ? 'none' : '1.5px solid var(--line)', color: '#fff',
              }}>
                {remember && <Icon.check style={{ width: 10, height: 10 }} />}
              </span>
              <span>Keep me signed in for 30 days</span>
            </button>
          </div>

          <button
            type="button"
            onClick={() => void signIn()}
            disabled={signingIn}
            style={{
              width: '100%', display: 'inline-flex', alignItems: 'center', gap: 8, justifyContent: 'center', padding: 14, borderRadius: 12,
              fontSize: 14, fontWeight: 600, border: 'none', background: 'var(--accent)', color: '#fff', cursor: signingIn ? 'wait' : 'pointer', opacity: signingIn ? 0.85 : 1,
            }}
          >
            {signingIn ? "Signing in…" : "Sign in to dashboard"} <Icon.arrow style={{ width: 16, height: 16 }} />
          </button>

          <div style={{ marginTop: 26, padding: '14px 16px', background: 'var(--accent-softer)', border: '1px dashed var(--accent)', borderRadius: 12, display: 'flex', gap: 12, alignItems: 'flex-start' }}>
            <div style={{ width: 28, height: 28, borderRadius: 8, background: 'var(--accent)', color: '#fff', display: 'grid', placeItems: 'center', flexShrink: 0 }}>
              <Icon.lock style={{ width: 14, height: 14 }} />
            </div>
            <div>
              <div style={{ fontWeight: 600, fontSize: 13 }}>Single sign-on available</div>
              <div style={{ fontSize: 12, color: 'var(--ink-2)', marginTop: 2 }}>
                <button type="button" onClick={() => void signIn("Okta SSO")} style={{ color: 'var(--accent-ink)', fontWeight: 600, cursor: 'pointer', background: 'none', border: 'none', font: 'inherit', padding: 0 }}>Use SSO instead →</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
