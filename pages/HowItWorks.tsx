
import React from 'react';

const HowItWorks: React.FC = () => {
  return (
    <div className="flex flex-col w-full bg-white dark:bg-[#1a1f13] transition-colors duration-200">
      
      {/* Hero Section */}
      <section className="relative pt-20 pb-16 px-4 md:px-8 bg-white dark:bg-[#1a1f13]">
        <div className="max-w-4xl mx-auto text-center flex flex-col items-center gap-6">
          <h1 className="text-4xl md:text-6xl font-black leading-tight tracking-tight text-slate-900 dark:text-white">
            From Application to <span className="text-primary">Capital</span> <br className="hidden md:block"/> in 24 Hours.
          </h1>
          <p className="text-lg md:text-xl text-gray-600 dark:text-gray-400 font-medium max-w-2xl leading-relaxed">
            No mountain of paperwork. No waiting weeks. Just a simple 3-step digital process designed for speed.
          </p>
        </div>
      </section>

      {/* Process Timeline */}
      <section className="py-16 px-4 md:px-8 bg-white dark:bg-[#1a1f13]">
        <div className="max-w-[1100px] mx-auto">
          <div className="relative grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8">
            {/* Connecting Line (Desktop Only) */}
            <div className="hidden md:block absolute top-[2.5rem] left-[16%] right-[16%] h-[2px] bg-gray-200 dark:bg-gray-800 -z-0"></div>
            
            {/* Step 1 */}
            <div className="flex flex-col items-center text-center group relative z-10">
              <div className="relative flex items-center justify-center w-20 h-20 rounded-full bg-primary text-white shadow-xl shadow-primary/20 mb-6 group-hover:scale-110 transition-transform duration-300">
                <span className="material-symbols-outlined text-4xl">laptop_mac</span>
                <div className="absolute -top-2 -right-2 bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-xs font-bold w-6 h-6 flex items-center justify-center rounded-full border-2 border-white dark:border-[#1a1f13]">1</div>
              </div>
              <h3 className="text-xl font-bold mb-3 text-slate-900 dark:text-white">Apply Online</h3>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed max-w-[280px]">
                Fill out our secure digital form in under 2 minutes. Basic business info only.
              </p>
            </div>

            {/* Step 2 */}
            <div className="flex flex-col items-center text-center group relative z-10">
              <div className="relative flex items-center justify-center w-20 h-20 rounded-full bg-primary text-white shadow-xl shadow-primary/20 mb-6 group-hover:scale-110 transition-transform duration-300">
                <span className="material-symbols-outlined text-4xl">content_paste_search</span>
                <div className="absolute -top-2 -right-2 bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-xs font-bold w-6 h-6 flex items-center justify-center rounded-full border-2 border-white dark:border-[#1a1f13]">2</div>
              </div>
              <h3 className="text-xl font-bold mb-3 text-slate-900 dark:text-white">Get Approved</h3>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed max-w-[280px]">
                Our partners review your revenue, not just your credit score. Offers sent in ~4 hours.
              </p>
            </div>

            {/* Step 3 */}
            <div className="flex flex-col items-center text-center group relative z-10">
              <div className="relative flex items-center justify-center w-20 h-20 rounded-full bg-primary text-white shadow-xl shadow-primary/20 mb-6 group-hover:scale-110 transition-transform duration-300">
                <span className="material-symbols-outlined text-4xl">savings</span>
                <div className="absolute -top-2 -right-2 bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-xs font-bold w-6 h-6 flex items-center justify-center rounded-full border-2 border-white dark:border-[#1a1f13]">3</div>
              </div>
              <h3 className="text-xl font-bold mb-3 text-slate-900 dark:text-white">Get Funded</h3>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed max-w-[280px]">
                Select your offer and receive funds in your business bank account the same or next day.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Qualification Section */}
      <section className="py-20 px-4 md:px-8">
        <div className="max-w-[960px] mx-auto">
          <div className="bg-slate-50 dark:bg-white/5 rounded-[2rem] p-8 md:p-16 flex flex-col md:flex-row gap-12 items-center justify-between border border-gray-100 dark:border-white/10">
            <div className="flex-1 space-y-4 text-center md:text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-primary/10 rounded-full text-primary font-bold text-xs uppercase tracking-wider mb-2">
                <span className="w-2 h-2 rounded-full bg-primary"></span>
                Green Light Check
              </div>
              <h2 className="text-3xl md:text-4xl font-black text-slate-900 dark:text-white">Do I Qualify?</h2>
              <p className="text-gray-600 dark:text-gray-400 text-lg">Check if your business is ready for the green light. Most businesses pass these three simple criteria.</p>
            </div>
            <div className="flex-1 w-full max-w-md">
              <div className="bg-white dark:bg-[#1a1f13] rounded-xl shadow-sm border border-gray-100 dark:border-gray-800 overflow-hidden">
                <ul className="divide-y divide-gray-100 dark:divide-gray-800">
                  <li className="flex items-center gap-4 p-5">
                    <div className="flex-shrink-0 text-primary">
                      <span className="material-symbols-outlined text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
                    </div>
                    <div>
                      <p className="font-bold text-slate-900 dark:text-white text-lg">6+ Months in Business</p>
                      <p className="text-sm text-gray-500 dark:text-gray-400">Established operational history</p>
                    </div>
                  </li>
                  <li className="flex items-center gap-4 p-5">
                    <div className="flex-shrink-0 text-primary">
                      <span className="material-symbols-outlined text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
                    </div>
                    <div>
                      <p className="font-bold text-slate-900 dark:text-white text-lg">$15,000+ Monthly Sales</p>
                      <p className="text-sm text-gray-500 dark:text-gray-400">Consistent monthly gross revenue</p>
                    </div>
                  </li>
                  <li className="flex items-center gap-4 p-5">
                    <div className="flex-shrink-0 text-primary">
                      <span className="material-symbols-outlined text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
                    </div>
                    <div>
                      <p className="font-bold text-slate-900 dark:text-white text-lg">Business Bank Account</p>
                      <p className="text-sm text-gray-500 dark:text-gray-400">Dedicated business transactions</p>
                    </div>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 px-4 md:px-8 max-w-[800px] mx-auto">
        <h2 className="text-2xl font-bold text-center mb-10 text-slate-900 dark:text-white">Frequently Asked Questions</h2>
        <div className="flex flex-col gap-4">
          {/* FAQ Item 1 */}
          <details className="group bg-white dark:bg-white/5 border border-gray-200 dark:border-gray-800 rounded-xl overflow-hidden transition-all duration-300 open:shadow-md">
            <summary className="flex items-center justify-between cursor-pointer p-6 font-bold text-lg text-slate-900 dark:text-white select-none list-none">
              Is this a loan?
              <span className="material-symbols-outlined transition-transform duration-300 group-open:rotate-180 text-gray-500 dark:text-gray-400">expand_more</span>
            </summary>
            <div className="px-6 pb-6 text-gray-600 dark:text-gray-400 leading-relaxed">
              Technically, a Merchant Cash Advance (MCA) is not a traditional loan. It is a purchase of your future receivables at a discount. This means there is no fixed term or interest rate in the traditional sense, offering more flexibility for businesses with fluctuating revenue.
            </div>
          </details>
          
          {/* FAQ Item 2 */}
          <details className="group bg-white dark:bg-white/5 border border-gray-200 dark:border-gray-800 rounded-xl overflow-hidden transition-all duration-300 open:shadow-md">
            <summary className="flex items-center justify-between cursor-pointer p-6 font-bold text-lg text-slate-900 dark:text-white select-none list-none">
              Will it hurt my credit?
              <span className="material-symbols-outlined transition-transform duration-300 group-open:rotate-180 text-gray-500 dark:text-gray-400">expand_more</span>
            </summary>
            <div className="px-6 pb-6 text-gray-600 dark:text-gray-400 leading-relaxed">
              Applying for an MCA typically involves a soft credit pull, which does not affect your credit score. We focus primarily on the health of your business revenue rather than just your personal FICO score.
            </div>
          </details>
          
          {/* FAQ Item 3 */}
          <details className="group bg-white dark:bg-white/5 border border-gray-200 dark:border-gray-800 rounded-xl overflow-hidden transition-all duration-300 open:shadow-md">
            <summary className="flex items-center justify-between cursor-pointer p-6 font-bold text-lg text-slate-900 dark:text-white select-none list-none">
              How do I repay?
              <span className="material-symbols-outlined transition-transform duration-300 group-open:rotate-180 text-gray-500 dark:text-gray-400">expand_more</span>
            </summary>
            <div className="px-6 pb-6 text-gray-600 dark:text-gray-400 leading-relaxed">
              Repayment is automated and hassle-free. It can be done via a small fixed daily or weekly ACH deduction from your business bank account, or as a split percentage of your credit card sales, adjusting automatically with your cash flow.
            </div>
          </details>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 px-4 text-center">
        <div className="max-w-3xl mx-auto flex flex-col items-center gap-8">
          <h2 className="text-3xl md:text-4xl font-black text-slate-900 dark:text-white">Ready to grow your business?</h2>
          <a 
            href="https://www.nationalbusinesscapital.com/apply-now/?ref=10025868"
            target="_blank" 
            rel="noopener noreferrer"
            className="flex min-w-[280px] cursor-pointer items-center justify-center overflow-hidden rounded-full h-16 px-10 bg-primary hover:bg-primary-hover text-slate-900 text-lg md:text-xl font-bold leading-normal tracking-wide shadow-xl shadow-primary/30 transition-all hover:scale-105"
          >
            Start Step 1 Now
          </a>
          <p className="text-sm text-gray-500 dark:text-gray-400">No obligation. No impact on credit score to apply.</p>
        </div>
      </section>
    </div>
  );
};

export default HowItWorks;
