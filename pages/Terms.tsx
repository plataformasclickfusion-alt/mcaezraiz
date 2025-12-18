import React from 'react';

const Terms: React.FC = () => {
  return (
    <div className="flex flex-col min-h-screen bg-background-light dark:bg-background-dark font-display">
      
      <div className="layout-container flex flex-col grow w-full max-w-7xl mx-auto px-4 md:px-10 py-8 md:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Sidebar Table of Contents (Sticky) */}
          <aside className="hidden lg:block lg:col-span-3 relative sidebar-toc">
            <div className="sticky top-28">
              <h3 className="text-sm font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-4 px-3">Contents</h3>
              <nav>
                <ul className="space-y-1 border-l-2 border-slate-200 dark:border-slate-700">
                  <li>
                    <a className="block py-2 pl-4 text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-primary hover:border-l-2 hover:border-primary -ml-[2px] transition-all" href="#notice">Important Notice</a>
                  </li>
                  <li>
                    <a className="block py-2 pl-4 text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-primary hover:border-l-2 hover:border-primary -ml-[2px] transition-all" href="#acceptance">Acceptance of Terms</a>
                  </li>
                  <li>
                    <a className="block py-2 pl-4 text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-primary hover:border-l-2 hover:border-primary -ml-[2px] transition-all" href="#service-desc">Service Description</a>
                  </li>
                  <li>
                    <a className="block py-2 pl-4 text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-primary hover:border-l-2 hover:border-primary -ml-[2px] transition-all" href="#user-obligations">User Obligations</a>
                  </li>
                  <li>
                    <a className="block py-2 pl-4 text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-primary hover:border-l-2 hover:border-primary -ml-[2px] transition-all" href="#communications">Communications Policy</a>
                  </li>
                  <li>
                    <a className="block py-2 pl-4 text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-primary hover:border-l-2 hover:border-primary -ml-[2px] transition-all" href="#intellectual-property">Intellectual Property</a>
                  </li>
                  <li>
                    <a className="block py-2 pl-4 text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-primary hover:border-l-2 hover:border-primary -ml-[2px] transition-all" href="#liability">Disclaimers & Liability</a>
                  </li>
                  <li>
                    <a className="block py-2 pl-4 text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-primary hover:border-l-2 hover:border-primary -ml-[2px] transition-all" href="#governing-law">Governing Law</a>
                  </li>
                </ul>
              </nav>
            </div>
          </aside>

          {/* Main Document Content */}
          <main className="col-span-1 lg:col-span-9 content-wrapper">
            <div className="max-w-[800px] bg-white dark:bg-surface-dark rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 p-6 md:p-10 lg:p-14">
              
              {/* Page Heading */}
              <div className="flex flex-col gap-3 mb-10 border-b border-slate-100 dark:border-slate-700 pb-8">
                <h1 className="text-slate-900 dark:text-white text-4xl md:text-5xl font-black leading-tight tracking-[-0.033em]">Terms of Service</h1>
                <p className="text-slate-500 dark:text-slate-400 text-base font-normal leading-normal">Last Updated: March 21, 2025</p>
              </div>

              {/* Critical Disclaimer Alert */}
              <div className="mb-12 scroll-mt-28" id="notice">
                <div className="flex items-start gap-4 rounded-lg bg-blue-50 dark:bg-blue-900/20 border-l-4 border-primary p-5">
                  <div className="text-primary mt-1 shrink-0">
                    <span className="material-symbols-outlined text-2xl">info</span>
                  </div>
                  <div className="flex flex-col gap-1">
                    <p className="text-slate-900 dark:text-white text-base font-bold leading-tight">Important Strategic Notice</p>
                    <p className="text-slate-600 dark:text-slate-300 text-sm font-normal leading-relaxed">
                      MCA EZ is a strategic referral partner, not a direct lender. We connect businesses with potential funding sources but do not issue loans, make credit decisions, or originate capital directly.
                    </p>
                  </div>
                </div>
              </div>

              {/* Section 1 */}
              <section className="mb-10 group scroll-mt-28" id="acceptance">
                <h2 className="text-slate-900 dark:text-white tracking-tight text-2xl font-bold leading-tight pb-4 group-hover:text-primary transition-colors">1. Acceptance of Terms</h2>
                <div className="text-slate-700 dark:text-slate-300 text-base font-normal leading-relaxed space-y-4">
                  <p>
                    By accessing and using the MCA EZ platform, you agree to be bound by these Terms of Service and all applicable laws and regulations. If you do not agree with any of these terms, you are prohibited from using or accessing this site. These terms apply to all visitors, users, and others who wish to access or use the Service.
                  </p>
                  <p>
                    We reserve the right, at our sole discretion, to modify or replace these Terms at any time. If a revision is material we will try to provide at least 30 days notice prior to any new terms taking effect.
                  </p>
                </div>
              </section>

              {/* Section 2 */}
              <section className="mb-10 group scroll-mt-28" id="service-desc">
                <h2 className="text-slate-900 dark:text-white tracking-tight text-2xl font-bold leading-tight pb-4 group-hover:text-primary transition-colors">2. Service Description</h2>
                <div className="text-slate-700 dark:text-slate-300 text-base font-normal leading-relaxed space-y-4">
                  <p>
                    MCA EZ provides an online platform that connects small and medium-sized businesses with a network of third-party lenders and funding providers. Our service is designed to simplify the search for capital solutions.
                  </p>
                  <p>
                    You acknowledge that MCA EZ:
                  </p>
                  <ul className="list-disc pl-6 space-y-2 text-slate-700 dark:text-slate-400 marker:text-primary">
                    <li>Does not guarantee that your funding request will result in a loan offer.</li>
                    <li>Does not guarantee specific interest rates or terms.</li>
                    <li>Is not a party to any agreement you may make with a third-party lender.</li>
                  </ul>
                </div>
              </section>

              {/* Section 3 */}
              <section className="mb-10 group scroll-mt-28" id="user-obligations">
                <h2 className="text-slate-900 dark:text-white tracking-tight text-2xl font-bold leading-tight pb-4 group-hover:text-primary transition-colors">3. User Obligations</h2>
                <div className="text-slate-700 dark:text-slate-300 text-base font-normal leading-relaxed space-y-4">
                  <p>
                    When you create an account or submit an inquiry with us, you guarantee that the information you provide is accurate, complete, and current at all times. Inaccurate, incomplete, or obsolete information may result in the immediate termination of your account on our Service.
                  </p>
                  <p>
                    You are responsible for maintaining the confidentiality of your account and password, including but not limited to the restriction of access to your computer and/or account.
                  </p>
                </div>
              </section>

              {/* Section 4 - Communications & Marketing Consent (NEW) */}
              <section className="mb-10 group scroll-mt-28" id="communications">
                <h2 className="text-slate-900 dark:text-white tracking-tight text-2xl font-bold leading-tight pb-4 group-hover:text-primary transition-colors">4. Communications & Marketing Consent</h2>
                <div className="text-slate-700 dark:text-slate-300 text-base font-normal leading-relaxed space-y-4">
                  <p>
                    By voluntarily providing your personal information (including name, email address, and phone number) on our Site—whether through a form, eligibility checker, assessment, or appointment scheduler—you are entering into a business relationship with MCA EZ.
                  </p>
                  <div className="bg-slate-50 dark:bg-slate-800/50 p-6 rounded-lg border border-slate-100 dark:border-slate-700 my-4">
                    <p className="font-bold text-slate-900 dark:text-white mb-3">Express Written Consent:</p>
                    <p className="text-sm">
                      You explicitly consent to receive marketing and informational communications from us regarding your funding inquiry, account status, and related opportunities. This includes communications via:
                    </p>
                    <ul className="list-disc pl-5 mt-2 space-y-1 text-sm marker:text-primary">
                      <li><strong>Telephone calls:</strong> Including live calls, pre-recorded messages, and calls using automated telephone dialing systems (autodialers) or AI-assisted voice technology.</li>
                      <li><strong>Text Messages (SMS):</strong> Promotional and transactional alerts.</li>
                      <li><strong>Instant Messaging:</strong> Communications via WhatsApp or similar platforms.</li>
                      <li><strong>Email:</strong> Newsletters, funding offers, and follow-ups.</li>
                    </ul>
                  </div>
                  <p>
                    <strong>Cost & Frequency:</strong> Message and data rates may apply depending on your mobile carrier. Message frequency varies based on your interaction with our services.
                  </p>
                  <p>
                    <strong>Opt-Out Rights:</strong> You may revoke your consent at any time. To opt out of SMS messages, reply <strong>STOP</strong> to any message you receive. To opt out of emails, use the "Unsubscribe" link found in the footer of our emails. Opting out of marketing communications does not affect our ability to contact you regarding existing funding applications or necessary account security updates.
                  </p>
                  <p className="text-xs text-slate-500 italic">
                    Consent to receive automated marketing texts or calls is not a condition of purchasing any goods or services.
                  </p>
                </div>
              </section>

              {/* Section 5 */}
              <section className="mb-10 group scroll-mt-28" id="intellectual-property">
                <h2 className="text-slate-900 dark:text-white tracking-tight text-2xl font-bold leading-tight pb-4 group-hover:text-primary transition-colors">5. Intellectual Property</h2>
                <div className="text-slate-700 dark:text-slate-300 text-base font-normal leading-relaxed space-y-4">
                  <p>
                    The Service and its original content (excluding Content provided by users), features and functionality are and will remain the exclusive property of MCA EZ and its licensors. The Service is protected by copyright, trademark, and other laws of both the United States and foreign countries. Our trademarks and trade dress may not be used in connection with any product or service without the prior written consent of MCA EZ.
                  </p>
                </div>
              </section>

              {/* Section 6 */}
              <section className="mb-10 group scroll-mt-28" id="liability">
                <h2 className="text-slate-900 dark:text-white tracking-tight text-2xl font-bold leading-tight pb-4 group-hover:text-primary transition-colors">6. Disclaimers & Limitation of Liability</h2>
                <div className="text-slate-700 dark:text-slate-300 text-base font-normal leading-relaxed space-y-4">
                  <p>
                    In no event shall MCA EZ, nor its directors, employees, partners, agents, suppliers, or affiliates, be liable for any indirect, incidental, special, consequential or punitive damages, including without limitation, loss of profits, data, use, goodwill, or other intangible losses, resulting from (i) your access to or use of or inability to access or use the Service; (ii) any conduct or content of any third party on the Service; (iii) any content obtained from the Service; and (iv) unauthorized access, use or alteration of your transmissions or content, whether based on warranty, contract, tort (including negligence) or any other legal theory.
                  </p>
                </div>
              </section>

              {/* Section 7 */}
              <section className="mb-6 group scroll-mt-28" id="governing-law">
                <h2 className="text-slate-900 dark:text-white tracking-tight text-2xl font-bold leading-tight pb-4 group-hover:text-primary transition-colors">7. Governing Law</h2>
                <div className="text-slate-700 dark:text-slate-300 text-base font-normal leading-relaxed space-y-4">
                  <p>
                    These Terms shall be governed and construed in accordance with the laws of Delaware, United States, without regard to its conflict of law provisions. Our failure to enforce any right or provision of these Terms will not be considered a waiver of those rights.
                  </p>
                </div>
              </section>

            </div>
          </main>
        </div>
      </div>
    </div>
  );
};

export default Terms;