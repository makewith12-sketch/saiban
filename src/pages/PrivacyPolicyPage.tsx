import {
  ShieldCheck,
  Lock,
  FileText,
  Database,
  Share2,
  UserCheck,
  Mail,
  PhoneCall,
  MapPin,
  ArrowRight,
  Clock,
} from 'lucide-react';
import Header from '../components/header';
import Footer from '../components/footer';

export default function PrivacyPolicyPage() {
  const lastUpdated = 'December 1, 2026';

  const sections = [
    {
      id: 'overview',
      icon: ShieldCheck,
      title: '1. Overview & Commitment to Privacy',
      content: [
        'Saiban Capital Solutions Pvt. Ltd. ("Saiban Capital", "we", "our", or "us") respects your privacy and is committed to protecting the personal, financial, and business information you share with us. This Privacy Policy explains how we collect, use, store, share, and safeguard information when you visit our website, use our EMI or eligibility tools, or submit an inquiry or funding application.',
        'We operate as an independent financial consultancy, proposal structuring, and loan facilitation firm in India. By accessing our platform or submitting your details, you consent to the practices described in this policy in accordance with the Information Technology Act, 2000 and the Digital Personal Data Protection Act, 2023 (DPDPA).',
      ],
    },
    {
      id: 'information-collected',
      icon: Database,
      title: '2. Information We Collect',
      content: [
        'Depending on the service or funding category you explore (Home Loans, Personal Loans, Business Capital, Project Finance, or Mortgage/LAP), we may collect:',
      ],
      bullets: [
        'Contact & Identity Details: Full name, mobile number, email address, city, residential or business address, and basic KYC identifiers required for preliminary screening.',
        'Financial & Credit Profile Details: Income range, employment or business vintage, GST registration details, turnover figures, bank statement summaries, existing loan obligations, and self-declared credit score ranges.',
        'Project & Property Information: Property type, location, estimated valuation, Detailed Project Reports (DPR), or collateral details shared for funding assessment.',
        'Technical & Usage Data: IP address, browser type, device metadata, pages visited, and interaction logs collected via essential cookies and analytics to improve site performance and security.',
      ],
    },
    {
      id: 'how-we-use',
      icon: FileText,
      title: '3. How We Use Your Information',
      content: [
        'We process your information strictly for legitimate advisory, facilitation, and service-delivery purposes:',
      ],
      bullets: [
        'Evaluating your funding requirements, repayment capacity, and eligibility criteria.',
        'Structuring financial proposals and matching your profile with suitable Scheduled Commercial Banks, NBFCs, or private financial institutions.',
        'Communicating with you via phone call, SMS, WhatsApp, or email regarding your application, document checklist, or advisory updates.',
        'Maintaining internal compliance records, preventing fraud, and fulfilling statutory or regulatory obligations.',
      ],
    },
    {
      id: 'sharing-disclosure',
      icon: Share2,
      title: '4. Information Sharing & Institutional Disclosure',
      content: [
        'We do not sell, rent, or trade your personal data to third-party marketing agencies. Your information is shared only on a need-to-know basis with:',
      ],
      bullets: [
        'Partner Lending Institutions: Scheduled banks, NBFCs, and institutional funding partners solely to evaluate and process your loan or project finance request upon your consent.',
        'Authorized Service Providers: Trusted technology, cloud hosting, CRM, and communication infrastructure providers bound by strict confidentiality and data-protection obligations.',
        'Legal & Regulatory Authorities: Government bodies, law enforcement, or regulators when required under applicable Indian law or lawful court orders.',
      ],
    },
    {
      id: 'security-retention',
      icon: Lock,
      title: '5. Data Security & Retention',
      content: [
        'We implement industry-standard technical and organizational safeguards—including encrypted HTTPS transmission, role-based access controls, and secure database storage—to protect your records against unauthorized access, alteration, or disclosure.',
        'We retain personal and application data only for as long as necessary to fulfill the advisory mandate, maintain audit trails, or comply with applicable legal and regulatory retention requirements.',
      ],
    },
    {
      id: 'your-rights',
      icon: UserCheck,
      title: '6. Your Rights & Choices',
      content: [
        'As a data principal, you retain full control over your personal information and may exercise the following rights at any time:',
      ],
      bullets: [
        'Access & Correction: Request a summary of the personal details you have submitted or ask us to update inaccurate information.',
        'Withdrawal of Consent: Opt out of promotional calls, SMS, WhatsApp messages, or monthly rate-update newsletters by contacting us.',
        'Deletion Request: Request erasure of your personal records where retention is no longer required by law or active loan facilitation.',
      ],
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[#fcfcfd] text-[#0a192f] font-sans antialiased selection:bg-[#0052cc] selection:text-white">
      <Header />

      <main className="flex-1">
        {/* Hero Header */}
        <section className="relative overflow-hidden bg-gradient-to-br from-[#07172d] via-[#0d284e] to-[#0a192f] pt-16 pb-20 text-white border-b border-blue-900/40">
          <div className="pointer-events-none absolute -top-24 -right-24 h-96 w-96 rounded-full bg-blue-500/15 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 left-10 h-72 w-72 rounded-full bg-emerald-400/10 blur-3xl" />

          <div className="relative mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-sky-200 backdrop-blur-md mb-6">
              <ShieldCheck className="h-4 w-4 text-[#8ec843]" />
              <span>Legal & Data Protection</span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-bold tracking-tight leading-[1.1]">
              Privacy{' '}
              <span className="font-serif italic font-normal text-[#8ec843]">Policy</span>
            </h1>

            <p className="mt-4 max-w-2xl text-sm sm:text-base text-slate-300 leading-relaxed">
              How Saiban Capital Solutions Pvt. Ltd. collects, protects, and responsibly handles your
              personal and financial information across our advisory and facilitation services.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-4 text-xs text-slate-300">
              <span className="inline-flex items-center gap-1.5 rounded-lg bg-white/5 border border-white/10 px-3 py-1.5">
                <Clock className="h-3.5 w-3.5 text-sky-300" />
                Last Updated: {lastUpdated}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-lg bg-white/5 border border-white/10 px-3 py-1.5">
                <Lock className="h-3.5 w-3.5 text-[#8ec843]" />
                DPDPA 2023 & IT Act Aligned
              </span>
            </div>
          </div>
        </section>

        {/* Main Content */}
        <section className="py-14 sm:py-20">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 space-y-8">
            {sections.map((section) => {
              const Icon = section.icon;
              return (
                <article
                  key={section.id}
                  id={section.id}
                  className="rounded-3xl border border-slate-200/80 bg-white p-6 sm:p-9 shadow-[0_12px_35px_-28px_rgba(15,43,83,0.3)]"
                >
                  <div className="flex items-center gap-3.5 mb-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-[#0052cc] border border-blue-100">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-[#0a192f]">
                      {section.title}
                    </h2>
                  </div>

                  <div className="space-y-4 text-sm sm:text-[15px] leading-relaxed text-slate-600">
                    {section.content.map((paragraph, idx) => (
                      <p key={idx}>{paragraph}</p>
                    ))}

                    {section.bullets && (
                      <ul className="mt-3 space-y-2.5 pl-1">
                        {section.bullets.map((bullet, idx) => (
                          <li key={idx} className="flex items-start gap-2.5">
                            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0052cc]" />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </article>
              );
            })}

            {/* Grievance & Contact Card */}
            <div className="rounded-3xl bg-gradient-to-br from-[#0a192f] to-[#123d70] p-7 sm:p-10 text-white shadow-xl">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-7 space-y-3">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#8ec843]">
                    Grievance & Data Protection Desk
                  </span>
                  <h3 className="text-2xl font-bold tracking-tight">
                    Questions about your data or privacy?
                  </h3>
                  <p className="text-sm text-blue-100 leading-relaxed">
                    If you wish to review, update, or withdraw consent for your personal information,
                    reach out to our compliance desk at Saiban Capital Solutions Pvt. Ltd.
                  </p>

                  <div className="pt-2 space-y-2 text-xs sm:text-sm text-slate-200">
                    <p className="flex items-start gap-2.5">
                      <MapPin className="h-4 w-4 shrink-0 text-sky-300 mt-0.5" />
                      <span>
                        Office No - 101, Elite Residency, near Shrirang Society, Thane West,
                        Thane, Maharashtra 400601
                      </span>
                    </p>
                    <p className="flex items-center gap-2.5">
                      <Mail className="h-4 w-4 shrink-0 text-sky-300" />
                      <a href="mailto:info@saibancapital.com" className="hover:underline">
                        info@saibancapital.com
                      </a>
                    </p>
                    <p className="flex items-center gap-2.5">
                      <PhoneCall className="h-4 w-4 shrink-0 text-sky-300" />
                      <a href="tel:+918127727747" className="hover:underline">
                        +91 81277 27747
                      </a>
                    </p>
                  </div>
                </div>

                <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col gap-3">
                  <a
                    href="/contact"
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-5 py-3.5 text-sm font-semibold text-[#0a192f] hover:bg-blue-50 transition-colors"
                  >
                    <span>Contact Compliance Desk</span>
                    <ArrowRight className="h-4 w-4" />
                  </a>
                  <a
                    href="/terms-of-use"
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/10 px-5 py-3.5 text-sm font-semibold text-white hover:bg-white/15 transition-colors"
                  >
                    <span>Read Terms of Use</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}