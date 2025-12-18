
import React from 'react';
import { Link } from 'react-router-dom';

const Home: React.FC = () => {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative pt-12 pb-20 lg:pt-20 lg:pb-32 overflow-hidden">
        <div className="absolute top-0 right-0 -z-10 w-1/2 h-full bg-surface-light dark:bg-surface-dark rounded-bl-[100px] opacity-80 hidden lg:block"></div>
        <div className="absolute top-20 right-20 -z-10 w-96 h-96 bg-primary/20 rounded-full blur-3xl filter opacity-30"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div className="space-y-8">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-green-100 dark:bg-green-900/30 border border-green-200 dark:border-green-800 text-green-700 dark:text-green-400 text-sm font-semibold">
                <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                Approvals in 4 hours
              </div>
              <h1 className="text-5xl lg:text-7xl font-extrabold text-heading-light dark:text-white leading-[1.1] tracking-tight">
                Funding Your <br />
                <span className="relative">
                  Future, <span className="text-primary">Fast.</span>
                  <svg className="absolute w-full h-3 -bottom-1 left-0 text-primary opacity-50" preserveAspectRatio="none" viewBox="0 0 100 10">
                    <path d="M0 5 Q 50 10 100 5" fill="none" stroke="currentColor" strokeWidth="4"></path>
                  </svg>
                </span>
              </h1>
              <p className="text-lg lg:text-xl text-gray-600 dark:text-gray-300 max-w-lg leading-relaxed">
                Capital solutions tailored for American businesses. No collateral required, minimal paperwork, and funding as fast as 24 hours.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <a 
                  href="https://www.nationalbusinesscapital.com/apply-now/?ref=10025868" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="bg-primary hover:bg-primary-hover text-gray-900 px-8 py-4 rounded-full font-bold text-lg shadow-xl shadow-primary/25 transition-all transform hover:-translate-y-1 text-center flex items-center justify-center gap-2"
                >
                  Check Eligibility
                  <span className="material-icons-outlined text-xl">arrow_forward</span>
                </a>
                <Link 
                  to="/how-it-works"
                  className="bg-white dark:bg-surface-dark border border-gray-200 dark:border-gray-700 text-heading-light dark:text-white px-8 py-4 rounded-full font-semibold text-lg hover:border-primary dark:hover:border-primary transition-all text-center"
                >
                  How it Works
                </Link>
              </div>
              <div className="flex items-center gap-4 text-sm text-gray-500 dark:text-gray-400 pt-4">
                <div className="flex -space-x-3">
                  <img alt="User" className="w-10 h-10 rounded-full border-2 border-white dark:border-background-dark" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBThPk0GD-3HX6mXcOkJqIr7zyTE8shL-N8SbgCh5kscVfOHmS13yjeNFK0PP1V7eflNYKRUZwtcUtVzAIHjzPUKbG3ahSMl13kAJbWPhw1jWRQzVDmPxUtwNApxXgmKShu0uuMb_ltifBdLUeulXJMW-cA1J57yzY-TLWCipWBm5PtTbiCTnfhakd67INMPyVQd_IOg77bHwN_Fbpn7k55IQqXXG6Ex2mAMGubJJJXQws-CnkcgXWO8M4xtPjAWo945G-ax0-Y89M" />
                  <img alt="User" className="w-10 h-10 rounded-full border-2 border-white dark:border-background-dark" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBttQOuaAUSpALkXp-oHsnpPNT0DjbQePGOCOegDvZG84fSYY8aKZzfWWbL2fZtB3_vJb5tr9N-ZfFKtZ8orHYNwUB9Ploi6tv0y9dHxXv_bvFF4-LqTq8cxBL8Tf4m90iV13fT3Nh-52rLVWg4EVTlX5S5gpnkfWwccanfYnvLMFeC3qtjB4hZtmEWBXANI4EEdSrEq2o_ROKkwBbr8L1t9XUcnwfNawsGZsQJT8WaFROoXSoWx36YCFN1K0uUsQfv5ac8O6NjoNA" />
                  <img alt="User" className="w-10 h-10 rounded-full border-2 border-white dark:border-background-dark" src="https://lh3.googleusercontent.com/aida-public/AB6AXuADCHgzG5KSlbGP1onArNkbdk7CeAZtYxJon68Qxw6w2ZcFDgQAmx8m8ExXqzQoJaKqSOoEiRmI6iR-M7VtFk-zr7OfUgMJqUKmQSVHOtBUMivMUll1Ww_W3kJs21DSQEBFG2D_VdFBxhzOxLP20fu66wdFEWYCL7EoGHPaHWKBhBb01cetdTISZhY98uo19htpa2dV6mlOb3PPBajeeE9aySibINYWYXOKwYkXeg7MnCeEt5tKUEuF2m8o5KZPbS6h-G8Nl88HQeE" />
                </div>
                <p>Trusted by <span className="font-bold text-heading-light dark:text-white">2,000+</span> US Businesses</p>
              </div>
            </div>
            <div className="relative group">
              <div className="absolute inset-0 bg-primary rounded-[2.5rem] rotate-6 opacity-20 transform scale-95 group-hover:rotate-3 transition-transform duration-500"></div>
              <div className="relative rounded-[2.5rem] overflow-hidden shadow-2xl border-4 border-white dark:border-gray-800">
                <img alt="Diverse business owner smiling in a modern office" className="w-full h-[500px] lg:h-[600px] object-cover hover:scale-105 transition-transform duration-700" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDT5WLubHI-pAvu9sZ2OemAektlskl4ikJ7dcBMffjrpv272PIIYejs3ldbBPhas3Kcj--gxQC8oGBrbaoYby_O3Aj1n7ej6sRiWWJ8IFtrX5Vxp6uiLyZyHUpk0WrtbBcT-8SZWmtLGNdiqBHgoBuYWilqTQBetWG2ndCa65_cuwU5XQO1LXLhTI4xQyMecRZPS5qODUVxyz4912ZzyXJUNB2PAf1vcuwbj3zTbrIySovrNXdGLvw_lAa3CzA2QtW2NA_-v4jOnlk" />
                <div className="absolute bottom-8 left-8 bg-white/95 dark:bg-surface-dark/95 backdrop-blur p-4 rounded-2xl shadow-lg border border-gray-100 dark:border-gray-700 max-w-xs animate-bounce" style={{ animationDuration: '3s' }}>
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-10 h-10 rounded-full bg-green-100 dark:bg-green-900/40 flex items-center justify-center">
                      <span className="material-icons-outlined text-green-600 dark:text-green-400">check_circle</span>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500 dark:text-gray-400 uppercase tracking-wide">Status</p>
                      <p className="font-bold text-heading-light dark:text-white">Funds Deposited</p>
                    </div>
                  </div>
                  <div className="h-1.5 w-full bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                    <div className="h-full bg-primary w-full rounded-full"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Bar Section */}
      <section className="py-10 border-y border-gray-100 dark:border-gray-800 bg-surface-light dark:bg-surface-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-center text-sm font-medium text-gray-500 dark:text-gray-400 mb-6 uppercase tracking-wider">Secured & Trusted Partners</p>
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
            <div className="text-2xl font-bold font-serif text-gray-800 dark:text-white flex items-center gap-2"><span className="material-icons-outlined">account_balance</span> Forbes</div>
            <div className="text-2xl font-bold font-sans text-gray-800 dark:text-white flex items-center gap-2"><span className="material-icons-outlined">security</span> Norton</div>
            <div className="text-2xl font-bold font-mono text-gray-800 dark:text-white flex items-center gap-2"><span className="material-icons-outlined">verified_user</span> McAfee</div>
            <div className="text-2xl font-bold font-serif italic text-gray-800 dark:text-white flex items-center gap-2"><span className="material-icons-outlined">trending_up</span> Bloomberg</div>
            <div className="text-2xl font-bold font-sans text-gray-800 dark:text-white flex items-center gap-2"><span className="material-icons-outlined">gpp_good</span> BBB</div>
          </div>
        </div>
      </section>

      {/* Industries Section */}
      <section className="py-24 bg-background-light dark:bg-background-dark relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-primary font-bold tracking-wider uppercase text-sm">Industries We Serve</span>
            <h2 className="mt-3 text-3xl md:text-5xl font-bold text-heading-light dark:text-white leading-tight">
              Specialized Funding for <br className="hidden md:block" /> Your Industry
            </h2>
            <p className="mt-4 text-gray-600 dark:text-gray-300">We understand the unique cash flow cycles of different sectors. Select your industry to see tailored solutions.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Construction */}
            <Link to="/construction" className="group relative bg-white dark:bg-surface-dark rounded-3xl p-6 shadow-xl shadow-gray-200/50 dark:shadow-none border border-gray-100 dark:border-gray-800 hover:border-primary dark:hover:border-primary transition-all duration-300 hover:-translate-y-2 cursor-pointer overflow-hidden">
              <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                <span className="material-icons-outlined text-9xl text-primary transform rotate-12">construction</span>
              </div>
              <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary transition-colors duration-300">
                <span className="material-icons-outlined text-3xl text-primary-hover group-hover:text-gray-900">construction</span>
              </div>
              <h3 className="text-xl font-bold text-heading-light dark:text-white mb-2">Construction</h3>
              <p className="text-sm text-gray-500 dark:text-gray-400 mb-6">Equipment financing and project material costs covered upfront.</p>
              <div className="flex items-center text-primary font-semibold text-sm group-hover:gap-2 transition-all">
                Learn more <span className="material-icons-outlined text-sm ml-1">arrow_forward</span>
              </div>
            </Link>

            {/* Healthcare */}
            <Link to="/healthcare" className="group relative bg-white dark:bg-surface-dark rounded-3xl p-6 shadow-xl shadow-gray-200/50 dark:shadow-none border border-gray-100 dark:border-gray-800 hover:border-primary dark:hover:border-primary transition-all duration-300 hover:-translate-y-2 cursor-pointer overflow-hidden">
              <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                <span className="material-icons-outlined text-9xl text-primary transform rotate-12">medical_services</span>
              </div>
              <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary transition-colors duration-300">
                <span className="material-icons-outlined text-3xl text-primary-hover group-hover:text-gray-900">medical_services</span>
              </div>
              <h3 className="text-xl font-bold text-heading-light dark:text-white mb-2">Healthcare</h3>
              <p className="text-sm text-gray-500 dark:text-gray-400 mb-6">Gap funding for insurance reimbursements and medical equipment.</p>
              <div className="flex items-center text-primary font-semibold text-sm group-hover:gap-2 transition-all">
                Learn more <span className="material-icons-outlined text-sm ml-1">arrow_forward</span>
              </div>
            </Link>

            {/* Transportation */}
            <Link to="/transportation" className="group relative bg-white dark:bg-surface-dark rounded-3xl p-6 shadow-xl shadow-gray-200/50 dark:shadow-none border border-gray-100 dark:border-gray-800 hover:border-primary dark:hover:border-primary transition-all duration-300 hover:-translate-y-2 cursor-pointer overflow-hidden">
              <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                <span className="material-icons-outlined text-9xl text-primary transform rotate-12">local_shipping</span>
              </div>
              <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary transition-colors duration-300">
                <span className="material-icons-outlined text-3xl text-primary-hover group-hover:text-gray-900">local_shipping</span>
              </div>
              <h3 className="text-xl font-bold text-heading-light dark:text-white mb-2">Transportation</h3>
              <p className="text-sm text-gray-500 dark:text-gray-400 mb-6">Fleet expansion, repairs, and fuel cost management solutions.</p>
              <div className="flex items-center text-primary font-semibold text-sm group-hover:gap-2 transition-all">
                Learn more <span className="material-icons-outlined text-sm ml-1">arrow_forward</span>
              </div>
            </Link>

            {/* Restaurants */}
            <Link to="/restaurants" className="group relative bg-white dark:bg-surface-dark rounded-3xl p-6 shadow-xl shadow-gray-200/50 dark:shadow-none border border-gray-100 dark:border-gray-800 hover:border-primary dark:hover:border-primary transition-all duration-300 hover:-translate-y-2 cursor-pointer overflow-hidden">
              <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                <span className="material-icons-outlined text-9xl text-primary transform rotate-12">restaurant</span>
              </div>
              <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary transition-colors duration-300">
                <span className="material-icons-outlined text-3xl text-primary-hover group-hover:text-gray-900">restaurant</span>
              </div>
              <h3 className="text-xl font-bold text-heading-light dark:text-white mb-2">Restaurants</h3>
              <p className="text-sm text-gray-500 dark:text-gray-400 mb-6">Renovations, inventory stocking, and seasonal hiring capital.</p>
              <div className="flex items-center text-primary font-semibold text-sm group-hover:gap-2 transition-all">
                Learn more <span className="material-icons-outlined text-sm ml-1">arrow_forward</span>
              </div>
            </Link>
          </div>
          <div className="mt-12 text-center">
            <Link to="/how-it-works" className="inline-flex items-center gap-2 text-heading-light dark:text-white font-semibold hover:text-primary dark:hover:text-primary transition-colors">
              View all industries <span className="material-icons-outlined">arrow_forward</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-24 bg-surface-dark relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none" style={{ backgroundImage: "radial-gradient(#8CC63F 1px, transparent 1px)", backgroundSize: "32px 32px" }}></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center divide-y md:divide-y-0 md:divide-x divide-gray-700">
            <div className="p-4 group">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gray-800 mb-6 group-hover:scale-110 transition-transform">
                <span className="material-icons-outlined text-primary text-3xl">bolt</span>
              </div>
              <h3 className="text-5xl font-extrabold text-primary mb-2">24h</h3>
              <p className="text-gray-400 font-medium">Funding Speed</p>
              <p className="text-sm text-gray-500 mt-2">From application to wire</p>
            </div>
            <div className="p-4 group">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gray-800 mb-6 group-hover:scale-110 transition-transform">
                <span className="material-icons-outlined text-primary text-3xl">payments</span>
              </div>
              <h3 className="text-5xl font-extrabold text-primary mb-2">$1B+</h3>
              <p className="text-gray-400 font-medium">Capital Deployed</p>
              <p className="text-sm text-gray-500 mt-2">Helping businesses grow</p>
            </div>
            <div className="p-4 group">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gray-800 mb-6 group-hover:scale-110 transition-transform">
                <span className="material-icons-outlined text-primary text-3xl">thumb_up</span>
              </div>
              <h3 className="text-5xl font-extrabold text-primary mb-2">90%</h3>
              <p className="text-gray-400 font-medium">Approval Rate</p>
              <p className="text-sm text-gray-500 mt-2">We say yes more often</p>
            </div>
          </div>
          <div className="mt-16 text-center">
            <p className="text-gray-300 mb-6 text-xl">Ready to take your business to the next level?</p>
            <a 
              href="https://www.nationalbusinesscapital.com/apply-now/?ref=10025868" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-block bg-primary hover:bg-primary-hover text-gray-900 px-10 py-4 rounded-full font-bold text-lg shadow-lg shadow-primary/20 transition-all transform hover:-translate-y-1"
            >
              Get Funded Now
            </a>
          </div>
        </div>
      </section>

      {/* Features/Why Choose Us Section */}
      <section className="py-20 bg-surface-light dark:bg-background-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="text-primary font-bold tracking-wider uppercase text-sm">Why Choose Us</span>
              <h2 className="mt-3 text-3xl md:text-4xl font-bold text-heading-light dark:text-white leading-tight mb-6">
                We Listen, <span className="text-primary">Fund Responsibly</span>, and Help You Grow.
              </h2>
              <p className="text-gray-600 dark:text-gray-300 mb-8">
                Unlike traditional banks, we look at the potential of your business, not just your credit score. Our proprietary AI-driven underwriting allows us to approve deals others decline.
              </p>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <span className="material-icons-outlined text-primary mt-1">check_circle</span>
                  <div>
                    <h4 className="font-bold text-heading-light dark:text-white">Transparency First</h4>
                    <p className="text-sm text-gray-500 dark:text-gray-400">No hidden fees. You see the total cost upfront.</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="material-icons-outlined text-primary mt-1">check_circle</span>
                  <div>
                    <h4 className="font-bold text-heading-light dark:text-white">Dedicated Advisor</h4>
                    <p className="text-sm text-gray-500 dark:text-gray-400">A real human to guide you through the process.</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="material-icons-outlined text-primary mt-1">check_circle</span>
                  <div>
                    <h4 className="font-bold text-heading-light dark:text-white">Flexible Repayment</h4>
                    <p className="text-sm text-gray-500 dark:text-gray-400">Daily, weekly, or split-withholding options available.</p>
                  </div>
                </li>
              </ul>
            </div>
            <div className="relative">
              <img alt="Team meeting" className="rounded-[2rem] shadow-2xl" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBtXyRlCRFJT5tlSP2Rm6nA9-6EYV8vmtCNMFucAJ5I9q7Ox6i0yIFJGN45vNhxKI-1rwHJ7UBNUA4eb-hx48GHlNc1iVc5U1vQqNsTH-sjBP7Cxt0iMnNum5ytHWeJN73AoxRMx0V7uQaOOlNkmhTxFgFpPKfQSBE6vHo5nxZF_2H6XUBNmQ4abuL3HKlAmiPfXTSncrdcYqZ-qGDMGBQSUgussbHjPD_sXEAF-gzV5RjipQtiHS2l3mK_6R61SPh97rhaP7fXybU" />
              <div className="absolute -bottom-6 -left-6 bg-white dark:bg-surface-dark p-6 rounded-2xl shadow-xl max-w-xs border border-gray-100 dark:border-gray-700 hidden md:block">
                <div className="flex items-center gap-4">
                  <div className="bg-green-100 dark:bg-green-900/30 p-3 rounded-full">
                    <span className="material-icons text-green-600 dark:text-green-400">star</span>
                  </div>
                  <div>
                    <p className="font-bold text-2xl text-heading-light dark:text-white">4.9/5</p>
                    <p className="text-sm text-gray-500">Customer Satisfaction</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
