
import React from 'react';
import { Link } from 'react-router-dom';

const Healthcare: React.FC = () => {
  return (
    <div className="flex flex-col w-full">
      {/* Hero Section */}
      <section className="relative py-12 md:py-20 lg:py-24 overflow-hidden bg-white dark:bg-background-dark">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-8 items-center">
            {/* Left Content */}
            <div className="flex flex-col gap-6 max-w-2xl">
              <div className="inline-flex w-fit items-center gap-2 rounded-full border border-gray-200 bg-white px-3 py-1 text-xs font-semibold uppercase tracking-wider text-gray-600 dark:border-gray-800 dark:bg-slate-900 dark:text-gray-400">
                <span className="h-2 w-2 rounded-full bg-primary animate-pulse"></span>
                For Medical Professionals
              </div>
              <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-5xl md:text-6xl leading-[1.1]">
                Healthy Cash Flow <br />
                <span className="text-primary">For Your Practice.</span>
              </h1>
              <p className="text-lg text-gray-600 dark:text-gray-400 sm:text-xl max-w-lg">
                Bridge the gap between insurance claims and payroll. We provide fast, secure capital so you can focus on patients, not payments.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 mt-2">
                <a 
                  href="https://www.nationalbusinesscapital.com/apply-now/?ref=10025868"
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center justify-center rounded-lg bg-primary hover:bg-primary-hover px-8 py-3 text-base font-bold text-slate-900 shadow-lg shadow-primary/25 transition-all hover:shadow-primary/40 hover:-translate-y-0.5"
                >
                  Accelerate Revenue
                </a>
                <Link 
                  to="/how-it-works"
                  className="flex items-center justify-center gap-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-transparent px-8 py-3 text-base font-medium text-slate-900 dark:text-white hover:bg-gray-50 dark:hover:bg-slate-800 transition-colors"
                >
                  <span className="material-symbols-outlined text-[20px]">play_circle</span>
                  How it works
                </Link>
              </div>
              <div className="flex items-center gap-4 text-sm text-gray-500 dark:text-gray-500 mt-2">
                <div className="flex items-center gap-1">
                  <span className="material-symbols-outlined text-[18px] text-primary">verified_user</span>
                  <span>HIPAA Compliant</span>
                </div>
                <div className="flex items-center gap-1">
                  <span className="material-symbols-outlined text-[18px] text-primary">lock</span>
                  <span>256-bit Secure</span>
                </div>
              </div>
            </div>

            {/* Right Image */}
            <div className="relative lg:ml-auto w-full">
              <div className="relative rounded-2xl overflow-hidden aspect-[4/3] shadow-2xl">
                <div className="absolute inset-0 bg-gradient-to-tr from-black/20 to-transparent z-10"></div>
                <img 
                  alt="Modern clean dental clinic with state of the art equipment" 
                  className="h-full w-full object-cover" 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuAZsX_4rUW2EiAUOcA6dqcB5ylzedd2YxBaArOKxuipJQy3RNtvWa6G5FSB2vi8hFCIcE44r1Hw2oHLWr7vR490HgWwM6-uuyO-oqhCzpX5ol7NJ4fAxuaYubBu2nTrPUJbINnGRGaMGpo6LKLx4GkOSkKSUnQiDXiM4LIaKilboRMiSRzlCWJHWmQOyT32R4JZH0Vi_QEG5-RY4dTMeM6sk4GJ1GHxNepu2yVbSplBUvDsLYRyRGUGKJoTnlTI6KvtFK3AHg35haU" 
                />
              </div>
              {/* Floating Card */}
              <div className="absolute -bottom-6 -left-6 z-20 hidden md:flex items-center gap-3 rounded-xl bg-white dark:bg-slate-800 p-4 shadow-xl border border-gray-100 dark:border-gray-700 max-w-[260px]">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-green-100 dark:bg-green-900/30">
                  <span className="material-symbols-outlined text-green-600 dark:text-primary">payments</span>
                </div>
                <div>
                  <p className="text-xs font-medium text-gray-500 dark:text-gray-400">Funding Approved</p>
                  <p className="text-sm font-bold text-slate-900 dark:text-white">$150,000.00 Available</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Indicators */}
      <section className="border-y border-gray-200 dark:border-gray-800 bg-slate-50 dark:bg-background-dark/50">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <p className="text-center text-sm font-medium text-gray-500 dark:text-gray-400 mb-6 uppercase tracking-wider">TRUSTED BY OVER 2,500 MEDICAL PRACTICES ACROSS THE US</p>
          <div className="flex flex-wrap justify-center gap-8 md:gap-16 opacity-60 grayscale transition-all hover:grayscale-0">
            {/* Logos placeholders */}
            <div className="flex items-center gap-2 text-xl font-bold text-gray-700 dark:text-gray-300">
              <span className="material-symbols-outlined">dentistry</span>
              <span>DentalPlus</span>
            </div>
            <div className="flex items-center gap-2 text-xl font-bold text-gray-700 dark:text-gray-300">
              <span className="material-symbols-outlined">cardiology</span>
              <span>HeartCare</span>
            </div>
            <div className="flex items-center gap-2 text-xl font-bold text-gray-700 dark:text-gray-300">
              <span className="material-symbols-outlined">orthopedics</span>
              <span>OrthoPro</span>
            </div>
            <div className="flex items-center gap-2 text-xl font-bold text-gray-700 dark:text-gray-300">
              <span className="material-symbols-outlined">local_pharmacy</span>
              <span>MedRx</span>
            </div>
          </div>
        </div>
      </section>

      {/* Pain Points / Features */}
      <section className="py-16 md:py-24 bg-surface-light dark:bg-background-dark">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 md:text-center max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl mb-4">Focus on patients, not payments</h2>
            <p className="text-lg text-gray-600 dark:text-gray-400">
              Designed for the unique financial needs of medical professionals. We solve the liquidity challenges that slow down your practice.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {/* Card 1 */}
            <div className="group relative overflow-hidden rounded-2xl bg-white dark:bg-slate-900 border border-gray-200 dark:border-gray-800 p-8 hover:border-primary/50 transition-colors">
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary group-hover:bg-primary group-hover:text-slate-900 transition-colors">
                <span className="material-symbols-outlined text-3xl">hourglass_disabled</span>
              </div>
              <h3 className="mb-2 text-xl font-bold text-slate-900 dark:text-white">Insurance Delays</h3>
              <p className="text-gray-600 dark:text-gray-400">Stop waiting Net-60 for insurance claims to process. Get immediate liquidity for completed procedures.</p>
            </div>
            {/* Card 2 */}
            <div className="group relative overflow-hidden rounded-2xl bg-white dark:bg-slate-900 border border-gray-200 dark:border-gray-800 p-8 hover:border-primary/50 transition-colors">
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary group-hover:bg-primary group-hover:text-slate-900 transition-colors">
                <span className="material-symbols-outlined text-3xl">medical_services</span>
              </div>
              <h3 className="mb-2 text-xl font-bold text-slate-900 dark:text-white">New Equipment</h3>
              <p className="text-gray-600 dark:text-gray-400">Finance state-of-the-art MRI machines or Dental chairs immediately to stay competitive.</p>
            </div>
            {/* Card 3 */}
            <div className="group relative overflow-hidden rounded-2xl bg-white dark:bg-slate-900 border border-gray-200 dark:border-gray-800 p-8 hover:border-primary/50 transition-colors">
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary group-hover:bg-primary group-hover:text-slate-900 transition-colors">
                <span className="material-symbols-outlined text-3xl">group_add</span>
              </div>
              <h3 className="mb-2 text-xl font-bold text-slate-900 dark:text-white">Staff Expansion</h3>
              <p className="text-gray-600 dark:text-gray-400">Hire the specialists and nursing staff you need to grow your practice without payroll stress.</p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works (Process) */}
      <section className="py-16 bg-white dark:bg-slate-900 border-t border-gray-200 dark:border-gray-800">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1 relative rounded-2xl overflow-hidden h-full min-h-[400px]">
              <img 
                alt="Professional doctor analyzing financial data on a tablet" 
                className="absolute inset-0 h-full w-full object-cover" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBx3STawWsuc5CLIv5Pa7JcWZqGOwI5Qxys048PVsaHGj-GdlzTAIDoYj2y9VsbbOFopuEb1gq1O_PnqIoCTDVRO8eoVarlL4Kmo5Jvcb8_Ok5wA-TjR6Ddn5aRIvOC-nr1E49266qk9_t-sdkFp-r1QllYhP_sRFpk6OkubaePCG-i95Zys9PAZHapuJM8is0Wy9LyhnQNKrHq0IEHBMNP3EVgmgEjjOXxWrjUZVuXRXZ-Gsv9vAbpZTxkHoZnbhpC6YY2l3-b0Rg" 
              />
            </div>
            <div className="order-1 lg:order-2 flex flex-col gap-8">
              <div>
                <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white mb-4">Simple, transparent process</h2>
                <p className="text-lg text-gray-600 dark:text-gray-400">We understand your time is valuable. Our process is streamlined to get you funded in as little as 24 hours.</p>
              </div>
              <div className="flex flex-col gap-6">
                <div className="flex gap-4">
                  <div className="flex-shrink-0 flex h-10 w-10 items-center justify-center rounded-full border-2 border-primary text-primary font-bold">1</div>
                  <div>
                    <h4 className="text-lg font-bold text-slate-900 dark:text-white">Apply Online</h4>
                    <p className="text-gray-600 dark:text-gray-400 mt-1">Complete a secure 5-minute application tailored for medical practices.</p>
                  </div>
                </div>
                <div className="w-px h-8 bg-gray-200 dark:bg-gray-700 ml-5"></div>
                <div className="flex gap-4">
                  <div className="flex-shrink-0 flex h-10 w-10 items-center justify-center rounded-full border-2 border-primary text-primary font-bold">2</div>
                  <div>
                    <h4 className="text-lg font-bold text-slate-900 dark:text-white">Fast Approval</h4>
                    <p className="text-gray-600 dark:text-gray-400 mt-1">Receive an offer based on your practice's cash flow, not just credit score.</p>
                  </div>
                </div>
                <div className="w-px h-8 bg-gray-200 dark:bg-gray-700 ml-5"></div>
                <div className="flex gap-4">
                  <div className="flex-shrink-0 flex h-10 w-10 items-center justify-center rounded-full bg-primary text-slate-900 font-bold">3</div>
                  <div>
                    <h4 className="text-lg font-bold text-slate-900 dark:text-white">Get Funded</h4>
                    <p className="text-gray-600 dark:text-gray-400 mt-1">Funds deposited directly into your business account, often same-day.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonial */}
      <section className="py-20 bg-surface-light dark:bg-background-dark">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <span className="material-symbols-outlined text-6xl text-primary/30 mb-6">format_quote</span>
          <blockquote className="text-2xl font-medium leading-relaxed text-slate-900 dark:text-white md:text-3xl">
            "As a growing dental practice, waiting for insurance reimbursements was stifling our ability to upgrade equipment. MCA EZ bridged that gap seamlessly, allowing us to open two new operatories this year."
          </blockquote>
          <div className="mt-8 flex items-center justify-center gap-4">
            <img 
              alt="Portrait of Dr. Sarah Chen" 
              className="h-12 w-12 rounded-full object-cover ring-2 ring-primary" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAvhh3PojSZg80QEw1f0eXlkg8kDlR_ujeQOxo9hr5KZiT1B43jpPRN9_J5Xm0LuZQcKagps2mYzWX_joPg8arVjRQUS5xJlr6hYGYCPyqPZJDH4eX3T0cWOwDlyfQV4SN0fZpVuyDExYVUgYiCDQUaadN4-bY9r8mwegirDwWL-Fz279OPTSsG2BLYnGaHK1RFko44CfLS5bofPF_CfRpXNUcrgYffVyQUK3_JAqJbr4LrVtGB9NE5agIE-Jq2BLcxtIkQwv_sltQ" 
            />
            <div className="text-left">
              <div className="font-bold text-slate-900 dark:text-white">Dr. Sarah Chen, DDS</div>
              <div className="text-sm text-gray-500 dark:text-gray-400">Founder, Bright Smile Dentistry</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-background-dark relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute -top-24 -right-24 h-96 w-96 rounded-full bg-primary blur-3xl"></div>
          <div className="absolute -bottom-24 -left-24 h-96 w-96 rounded-full bg-primary blur-3xl"></div>
        </div>
        <div className="relative mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl mb-6">Ready to grow your practice?</h2>
          <p className="mx-auto max-w-2xl text-lg text-gray-300 mb-10">
            Join thousands of healthcare providers who trust MCA EZ for their capital needs. No hidden fees, secure process, and expert support.
          </p>
          <a 
            href="https://www.nationalbusinesscapital.com/apply-now/?ref=10025868"
            target="_blank" 
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded-lg bg-primary hover:bg-primary-hover px-8 py-4 text-lg font-bold text-slate-900 shadow-lg shadow-primary/25 transition-all hover:scale-105 hover:shadow-primary/40"
          >
            Accelerate Revenue
          </a>
          <p className="mt-4 text-sm text-gray-500">No obligation. No impact on credit score to apply.</p>
        </div>
      </section>
    </div>
  );
};

export default Healthcare;
