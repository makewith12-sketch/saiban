import {
  Scale,
  Building2,
  AlertTriangle,
  CheckCircle2,
  Ban,
  Calculator,
  BookOpen,
  Gavel,
  ArrowRight,
  Clock,
} from 'lucide-react';
import Header from '../components/header';
import Footer from '../components/footer';

export default function TermsOfUsePage() {
  const lastUpdated = 'December 1, 2026';

  const terms = [
    {
      id: 'acceptance',
      icon: BookOpen,
      title: '1. Acceptance of Terms',
      content: [
        'Welcome to Saiban Capital Solutions Pvt. Ltd. ("Saiban Capital", "we", "our", or "us"). These Terms of Use govern your access to and use of our website, calculators, eligibility tools, and financial consultancy services.',
        'By accessing or using this website, you acknowledge that you have read, understood, and agreed to be bound by these Terms of Use and our Privacy Policy. If you do not agree, please discontinue use of the website.',
      ],
    },
    {
      id: 'nature-of-service',
      icon: Building2,
      title: '2. Nature of Services (Advisory & Facilitation Role)',
      content: [
        'Saiban Capital Solutions Pvt. Ltd. is an independent financial consultancy, proposal structuring, and funding facilitation firm—not a bank, Non-Banking Financial Company (NBFC), or direct deposit-taking lender.',
        'Our role includes requirement evaluation, financial proposal structuring, documentation alignment, and facilitating discussions between applicants and Scheduled Commercial Banks, NBFCs, or private financial institutions across India.',
      ],
    },
    {
      id: 'no-guarantee',
      icon: AlertTriangle,
      title: '3. No Guarantee of Loan Sanction or Terms',
      content: [
        'All loan sanctions, credit limits, interest rates, processing fees, tenure, collateral requirements, and disbursal timelines are determined solely at the discretion of the respective partner bank, NBFC, or financial institution.',
        'Submission of an inquiry or application through Saiban Capital does not constitute a commitment or guarantee of funding approval. Final offers depend on independent credit, legal, technical, and financial due diligence by the lender.',
      ],
    },
    {
      id: 'calculators-indicative',
      icon: Calculator,
      title: '4. Indicative Figures & Online Calculators',
      content: [
        'Interest rates, funding ranges, EMI figures, and eligibility estimates displayed across the website (including the EMI Calculator and CIBIL/eligibility tools) are for informational and planning purposes only.',
        'Actual EMIs, applicable taxes, legal/valuation charges, and repayment schedules may vary based on the lending institution’s sanction letter and prevailing RBI guidelines.',
      ],
    },
    {
      id: 'eligibility-exclusions',
      icon: Ban,
      title: '5. User Obligations & Restricted Business Categories',
      content: [
        'You agree to provide accurate, complete, and authentic KYC, income, business, and property documents. Misrepresentation or submission of forged records may result in immediate termination of facilitation and reporting as required by law.',
        'In alignment with our internal compliance policy and institutional lender guidelines, Saiban Capital currently does not facilitate funding for excluded categories, including:',
      ],
      bullets: [
        'Gold-related businesses (bullion trading, gold merchant operations, or jewellery businesses).',
        'Diamond-related businesses (diamond trading, cutting, polishing, or merchant activities).',
        'Standalone retail wine shops and liquor vending outlets (licensed restaurants may be evaluated separately subject to valid statutory licenses and lender policy).',
      ],
    },
    {
      id: 'ip-liability',
      icon: Scale,
      title: '6. Intellectual Property & Limitation of Liability',
      content: [
        'All trademarks, brand logos, text, graphics, layout designs, and software components on this website are the intellectual property of Saiban Capital Solutions Pvt. Ltd. and may not be reproduced or redistributed without prior written permission.',
        'To the fullest extent permitted under Indian law, Saiban Capital shall not be liable for any indirect, incidental, or consequential damages arising from your reliance on indicative website content, third-party lender decisions, or temporary technical unavailability.',
      ],
    },
    {
      id: 'governing-law',
      icon: Gavel,
      title: '7. Governing Law & Jurisdiction',
      content: [
        'These Terms of Use shall be governed by and construed in accordance with the laws of India. Any disputes arising out of or relating to these terms or our services shall be subject to the exclusive jurisdiction of the competent courts in Thane / Mumbai, Maharashtra.',
      ],
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[#fcfcfd] text-[#0a192f] font-sans antialiased selection:bg-[#0052cc] selection:text-white">
      <Header />

      <main className="flex-1">
        {/* Hero Header */}
        <section className="relative overflow-hidden bg-gradient-to-br from-[#07172d] via-[#0d284e] to-[#0a192f] pt-16 pb-20 text-white border-b border-blue-900/40">
          <div className="pointer-events-none absolute -top-24 -left-24 h-96 w-96 rounded-full bg-blue-500/15 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 right-10 h-72 w-72 rounded-full bg-sky-400/10 blur-3xl" />

          <div className="relative mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-sky-200 backdrop-blur-md mb-6">
              <Scale className="h-4 w-4 text-[#8ec843]" />
              <span>Service Terms & Disclaimers</span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-bold tracking-tight leading-[1.1]">
              Terms of{' '}
              <span className="font-serif italic font-normal text-[#8ec843]">Use</span>
            </h1>

            <p className="mt-4 max-w-2xl text-sm sm:text-base text-slate-300 leading-relaxed">
              Please review the terms governing your use of the Saiban Capital Solutions Pvt. Ltd.
              website, financial calculators, and loan facilitation services.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-4 text-xs text-slate-300">
              <span className="inline-flex items-center gap-1.5 rounded-lg bg-white/5 border border-white/10 px-3 py-1.5">
                <Clock className="h-3.5 w-3.5 text-sky-300" />
                Last Updated: {lastUpdated}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-lg bg-white/5 border border-white/10 px-3 py-1.5">
                <CheckCircle2 className="h-3.5 w-3.5 text-[#8ec843]" />
                Jurisdiction: Thane, Maharashtra, India
              </span>
            </div>
          </div>
        </section>

        {/* Main Content */}
        <section className="py-14 sm:py-20">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 space-y-8">
            {terms.map((item) => {
              const Icon = item.icon;
              return (
                <article
                  key={item.id}
                  id={item.id}
                  className="rounded-3xl border border-slate-200/80 bg-white p-6 sm:p-9 shadow-[0_12px_35px_-28px_rgba(15,43,83,0.3)]"
                >
                  <div className="flex items-center gap-3.5 mb-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-[#0052cc] border border-blue-100">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-[#0a192f]">
                      {item.title}
                    </h2>
                  </div>

                  <div className="space-y-4 text-sm sm:text-[15px] leading-relaxed text-slate-600">
                    {item.content.map((paragraph, idx) => (
                      <p key={idx}>{paragraph}</p>
                    ))}

                    {item.bullets && (
                      <ul className="mt-3 space-y-2.5 pl-1">
                        {item.bullets.map((bullet, idx) => (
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

            {/* Bottom Navigation Banner */}
            <div className="rounded-3xl border border-blue-100 bg-blue-50/70 p-7 sm:p-9 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#0052cc]">
                  Need Clarification?
                </p>
                <h3 className="mt-1 text-xl font-bold text-[#0a192f]">
                  Speak with our advisory team before applying.
                </h3>
                <p className="mt-1.5 text-sm text-slate-600 max-w-xl">
                  We are happy to walk you through our facilitation process, documentation
                  standards, and lender criteria.
                </p>
              </div>
              <div className="flex flex-wrap gap-3 shrink-0">
                <a
                  href="/privacy-policy"
                  className="inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-[#0a192f] hover:bg-slate-50 transition-colors"
                >
                  Privacy Policy
                </a>
                <a
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#0052cc] px-5 py-3 text-sm font-semibold text-white hover:bg-[#003d8f] transition-colors"
                >
                  <span>Contact Us</span>
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}