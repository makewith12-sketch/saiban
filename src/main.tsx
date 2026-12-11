import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'

import ApplyPage from './pages/ApplyPage.tsx'
import CalculatorPage from './pages/CalculatorPage.tsx'
import ContactPage from './pages/ContactPage.tsx'
import HomeLoansPage from './pages/HomeLoansPage.tsx'
import PersonalLoansPage from './pages/PersonalLoansPage.tsx'
import BusinessLoansPage from './pages/BusinessLoansPage.tsx'
import AboutPage from './pages/AboutPage.tsx'
import InsightsPage from './pages/InsightsPage.tsx'
import AdminLogin from './pages/AdminLogin.tsx'
import AdminDashboard from './pages/AdminDashboard.tsx'
import ProtectedRoute from './components/ProtectedRoute.tsx'
import ArticleDetailPage from './pages/ArticleDetailPage.tsx'
import CibilScorePage from './pages/CibilScorePage.tsx'
import SecuredTermLoan from './pages/SecuredTermLoan.tsx'
import WorkingCapital from './pages/WorkingCapital.tsx'
import MachineryEquiment from './pages/MachineryEquipment.tsx'
import InvoiceDiscounting from './pages/InvoiceDiscounting.tsx'
import SupplyChainFinance from './pages/SupplyChainFinance.tsx'
import LastMileFunding from './pages/LastMileFunding.tsx'
import BusinessEligibilityCheck from './pages/BusinessEligibilityCheck.tsx'
import PrivacyPolicyPage from './pages/PrivacyPolicyPage.tsx'
import TermsOfUsePage from './pages/TermsOfUsePage.tsx'

function ComingSoonPage() {
  return (
    <main className="coming-soon-page">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800&family=Manrope:wght@400;500;600;700;800&display=swap');
        .coming-soon-page{--cs-ink:#142b35;--cs-muted:#71838a;--cs-accent:#18a98b;min-height:100vh;position:relative;isolation:isolate;overflow:hidden;background:#f7faf9;color:var(--cs-ink);font-family:'DM Sans',sans-serif;display:flex;flex-direction:column}
        .coming-soon-page *{box-sizing:border-box}
        .cs-orb{position:absolute;border-radius:50%;filter:blur(2px);pointer-events:none;z-index:-1}
        .cs-orb-one{width:540px;height:540px;right:-180px;top:-220px;background:radial-gradient(circle,rgba(39,207,169,.16),rgba(39,207,169,0) 68%)}
        .cs-orb-two{width:520px;height:520px;left:-250px;bottom:-250px;background:radial-gradient(circle,rgba(50,148,180,.12),rgba(50,148,180,0) 70%)}
        .cs-header{width:min(1180px,calc(100% - 64px));margin:0 auto;padding:30px 0;display:flex;align-items:center;justify-content:space-between}
        .cs-logo{display:flex;align-items:center;gap:11px;text-decoration:none;color:var(--cs-ink)}
        .cs-logo-mark{width:39px;height:39px;border-radius:12px;background:#153b42;display:grid;place-items:center;color:#fff;font-family:Manrope,sans-serif;font-size:21px;font-weight:800;box-shadow:0 7px 18px rgba(21,59,66,.16)}
        .cs-logo-name{font-family:Manrope,sans-serif;font-size:21px;letter-spacing:2.5px;font-weight:800}
        .cs-header-note{font-size:12px;letter-spacing:1.5px;text-transform:uppercase;color:#71838a;font-weight:700}
        .cs-main{width:min(1180px,calc(100% - 64px));margin:auto;display:grid;grid-template-columns:1.05fr .95fr;align-items:center;gap:65px;padding:58px 0 85px}
        .cs-copy{max-width:610px}
        .cs-eyebrow{display:inline-flex;align-items:center;gap:9px;padding:9px 14px;border:1px solid #dcece7;background:rgba(255,255,255,.72);border-radius:30px;color:#198c75;font-size:11px;font-weight:800;letter-spacing:1.4px;text-transform:uppercase}
        .cs-live-dot{width:7px;height:7px;border-radius:50%;background:#1ab58e;box-shadow:0 0 0 4px rgba(26,181,142,.12);animation:cs-pulse 1.8s infinite}
        .cs-title{font-family:Manrope,sans-serif;font-size:clamp(48px,6.3vw,79px);line-height:1.08;letter-spacing:-4.5px;font-weight:800;margin:27px 0 22px;color:#17343d}
        .cs-title span{color:#18a98b;display:block}
        .cs-description{max-width:500px;font-size:16px;line-height:1.85;color:#71838a;margin:0}
        .cs-actions{display:flex;align-items:center;gap:14px;flex-wrap:wrap;margin-top:34px}
        .cs-primary{display:inline-flex;align-items:center;justify-content:center;gap:10px;padding:15px 22px;border-radius:10px;background:#173e45;color:white;text-decoration:none;font-size:14px;font-weight:700;box-shadow:0 10px 22px rgba(23,62,69,.14);transition:transform .2s,background .2s}
        .cs-primary:hover{transform:translateY(-3px);background:#20545b}
        .cs-secondary{color:#47616a;text-decoration:none;font-size:14px;font-weight:700;padding:14px 10px}
        .cs-divider{height:1px;width:100%;max-width:470px;background:#e3ece9;margin:42px 0 24px}
        .cs-footnote{font-size:12px;color:#91a0a4;letter-spacing:.2px}
        .cs-visual{position:relative;min-height:470px;display:grid;place-items:center}
        .cs-visual-glow{position:absolute;width:390px;height:390px;border-radius:50%;background:radial-gradient(circle,rgba(37,195,157,.18),rgba(37,195,157,0) 70%)}
        .cs-orbit{position:absolute;width:390px;height:390px;border:1px solid rgba(38,153,132,.17);border-radius:50%;transform:rotate(-24deg)}
        .cs-orbit:before,.cs-orbit:after{content:'';position:absolute;width:9px;height:9px;border-radius:50%;background:#21b994;box-shadow:0 0 0 7px rgba(33,185,148,.1)}
        .cs-orbit:before{top:55px;left:50px}.cs-orbit:after{bottom:43px;right:62px;background:#6ca9b1}
        .cs-card{position:relative;width:min(100%,390px);padding:29px;border:1px solid rgba(255,255,255,.9);border-radius:23px;background:rgba(255,255,255,.82);box-shadow:0 28px 80px rgba(35,76,77,.13);backdrop-filter:blur(16px);transform:rotate(2deg)}
        .cs-card-top{display:flex;align-items:center;justify-content:space-between;margin-bottom:30px}
        .cs-card-label{font-size:11px;font-weight:800;letter-spacing:1.5px;color:#839398;text-transform:uppercase}
        .cs-card-icon{width:38px;height:38px;display:grid;place-items:center;border-radius:12px;background:#e9f8f3;color:#159879;font-size:19px}
        .cs-card-heading{font-family:Manrope,sans-serif;font-size:25px;line-height:1.3;font-weight:800;color:#193a42;margin:0 0 8px}
        .cs-card-sub{font-size:13px;color:#829398;margin:0 0 27px}
        .cs-progress-head{display:flex;justify-content:space-between;align-items:center;font-size:12px;font-weight:700;color:#5f747a;margin-bottom:11px}
        .cs-progress-track{height:8px;background:#eaf1ef;border-radius:20px;overflow:hidden}
        .cs-progress-fill{height:100%;width:78%;border-radius:20px;background:linear-gradient(90deg,#20b78f,#72d9b6);animation:cs-grow 1.5s ease-out both}
        .cs-card-bottom{display:flex;align-items:center;gap:12px;border-top:1px solid #edf2f0;margin-top:26px;padding-top:21px}
        .cs-avatar-stack{display:flex;padding-left:4px}
        .cs-avatar{width:27px;height:27px;border-radius:50%;border:2px solid white;margin-left:-5px;background:#d9eee8;display:grid;place-items:center;color:#267b6a;font-size:10px;font-weight:800}
        .cs-card-bottom-text{font-size:11px;color:#829398;line-height:1.5}
        .cs-card-bottom-text strong{display:block;color:#42616a;font-size:12px}
        .cs-floating-note{position:absolute;right:-2px;bottom:45px;padding:13px 17px;border:1px solid #e7f0ed;border-radius:13px;background:white;box-shadow:0 12px 35px rgba(35,76,77,.1);font-size:12px;color:#71838a;transform:rotate(-3deg)}
        .cs-floating-note strong{color:#168c74}
        .cs-footer{width:min(1180px,calc(100% - 64px));margin:0 auto;padding:20px 0 27px;border-top:1px solid #e6eeeb;display:flex;justify-content:space-between;gap:15px;align-items:center;color:#91a0a4;font-size:11px}
        .cs-footer a{color:#617b80;text-decoration:none;font-weight:700}
        @keyframes cs-pulse{50%{box-shadow:0 0 0 7px rgba(26,181,142,0)}}
        @keyframes cs-grow{from{width:0}to{width:78%}}
        @media(max-width:850px){.cs-main{grid-template-columns:1fr;gap:20px;padding:48px 0 55px}.cs-copy{max-width:650px}.cs-visual{min-height:420px}.cs-title{font-size:clamp(48px,10vw,72px)}.cs-floating-note{right:4%}}
        @media(max-width:560px){.cs-header,.cs-main,.cs-footer{width:calc(100% - 40px)}.cs-header{padding:22px 0}.cs-header-note{font-size:9px;letter-spacing:.8px}.cs-logo-name{font-size:18px}.cs-main{padding:40px 0 38px}.cs-title{font-size:49px;letter-spacing:-3px;margin-top:23px}.cs-description{font-size:14px;line-height:1.8}.cs-actions{margin-top:26px}.cs-primary{width:100%}.cs-secondary{padding:8px 0}.cs-divider{margin:30px 0 18px}.cs-visual{min-height:350px}.cs-orbit{width:300px;height:300px}.cs-visual-glow{width:310px;height:310px}.cs-card{width:calc(100% - 20px);padding:23px}.cs-card-heading{font-size:22px}.cs-floating-note{bottom:8px;right:0}.cs-footer{flex-direction:column;align-items:flex-start;padding:18px 0 22px}}
        @media(prefers-reduced-motion:reduce){.cs-live-dot,.cs-progress-fill{animation:none}}
      `}</style>

      <div className="cs-orb cs-orb-one" />
      <div className="cs-orb cs-orb-two" />

      {/* <header className="cs-header">
        <a className="cs-logo" href="/" aria-label="Saiban home">
          <span className="cs-logo-mark">S</span>
          <span className="cs-logo-name">SAIBAN</span>
        </a>
        <span className="cs-header-note">A better way forward</span>
      </header> */}

      <section className="cs-main">
        <div className="cs-copy">
          <div className="cs-eyebrow"><span className="cs-live-dot" /> Something good is taking shape</div>
          <h1 className="cs-title">We’re building <span>what’s next.</span></h1>
          <p className="cs-description">
            A smarter, simpler way to move your financial goals forward is on its way.
            We’re putting the finishing touches on something built around you.
          </p>
          <div className="cs-actions">
            {/* <a className="cs-primary" href="/contact">Get in touch <span aria-hidden="true">↗</span></a> */}
            {/* <a className="cs-secondary" href="mailto:info@saiban.in">Have a question? <span aria-hidden="true">→</span></a> */}
          </div>
          <div className="cs-divider" />
          <div className="cs-footnote">Thoughtfully built. Almost ready to meet you.</div>
        </div>

        
      </section>

      <footer className="cs-footer">
        <span>© {new Date().getFullYear()} Saiban. All rights reserved.</span>
        {/* <a href="/privacy-policy">Privacy &amp; Terms</a> */}
      </footer>
    </main>
  )
}

const pathname = window.location.pathname
const articleMatch = pathname.match(/^\/insights\/([^/]+)\/?$/)
// const isAdminRoute = pathname.startsWith('/admin')

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    {pathname === '/home-loans' ? (
      <HomeLoansPage />
    ) : pathname === '/personal-loans' ? (
      <PersonalLoansPage />
    ) : pathname === '/business-loans' ? (
      <BusinessLoansPage />
    ) : pathname === '/about' ? (
      <AboutPage />
    ) : articleMatch ? (
      <ArticleDetailPage slug={decodeURIComponent(articleMatch[1])} />
    ) : pathname === '/insights' ? (
      <InsightsPage />
    ) : pathname === '/apply' ? (
      <ApplyPage />
    ) : pathname === '/calculator' ? (
      <CalculatorPage />
    ) : pathname === '/contact' ? (
      <ContactPage />
    ) : pathname === '/admin/login' ? (
      <AdminLogin />
    ) : pathname === '/admin' ? (
      <ProtectedRoute>
        <AdminDashboard />
      </ProtectedRoute>
    ) : pathname === '/cibil-score' ? (
      <CibilScorePage />
    ) : pathname === '/business-loans/secured-term-loan' ? (
      <SecuredTermLoan />
    ) : pathname === '/business-loans/working-capital' ? (
      <WorkingCapital />
    ) : pathname === '/business-loans/machinery-equipment' ? (
      <MachineryEquiment />
    ) : pathname === '/business-loans/invoice-discounting' ? (
      <InvoiceDiscounting />
    ) : pathname === '/business-loans/supply-chain-finance' ? (
      <SupplyChainFinance />
    ) : pathname === '/business-loans/last-mile-funding' ? (
      <LastMileFunding />
    ) : pathname === '/business-loans/eligibility-check' ? (
      <BusinessEligibilityCheck />
    ) : pathname === '/privacy-policy' ? (
      <PrivacyPolicyPage />
    ) : pathname === '/terms-of-use' ? (
      <TermsOfUsePage />
    ) : (
      <ComingSoonPage />
    )}

    {/* {!isAdminRoute && <FloatingContactActions phoneNumber="+918127727747" />} */}
  </StrictMode>,
)
