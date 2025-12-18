
import React from 'react';

const About: React.FC = () => {
  return (
    <div className="flex flex-col w-full bg-[#f6f8f6] dark:bg-[#112111] transition-colors duration-200">
      
      {/* Hero Section */}
      <section className="px-6 py-12 md:px-10 md:py-20 lg:px-40 bg-white dark:bg-[#1a1f13]">
        <div className="mx-auto max-w-[1200px]">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
            <div className="flex flex-col gap-6 text-left">
              <h1 className="text-4xl font-black leading-tight tracking-[-0.033em] text-[#1c1c0d] dark:text-white md:text-5xl lg:text-6xl">
                Bridging the Gap Between You and Capital.
              </h1>
              <h2 className="text-lg font-normal leading-relaxed text-gray-600 dark:text-gray-300 md:text-xl">
                We simplify the complex world of business lending so you can focus on what matters most: your growth.
              </h2>
              <div className="flex flex-col gap-3 pt-4 sm:flex-row">
                <a 
                  href="https://www.nationalbusinesscapital.com/apply-now/?ref=10025868"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-12 items-center justify-center rounded-lg bg-primary px-8 text-base font-bold text-[#1c1c0d] shadow-md transition-transform hover:scale-105 active:scale-95"
                >
                  Get Started
                </a>
                <button className="flex h-12 items-center justify-center rounded-lg border border-gray-200 bg-transparent px-8 text-base font-bold text-[#1c1c0d] hover:bg-gray-50 dark:border-gray-700 dark:text-white dark:hover:bg-gray-800">
                  Learn More
                </button>
              </div>
            </div>
            <div className="relative h-[400px] w-full overflow-hidden rounded-2xl shadow-xl lg:h-[500px]">
              <div 
                className="absolute inset-0 bg-gray-200 bg-cover bg-center" 
                style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuAzhlFtaDRst0yffh5wI78QaZSMTtbuAkCDJVeNQNE58EmiY3051u9r1FJYUyLWZcXOh56BqyrwaprahJEcmE5J6WlrPshixtEXXa7pdO6phAmjiPO379fMPsKC2DejUJzQkXd89y4s3rW8b6wbsobwv0GktMIyveyw7RvA_rdrV8515phEgttEFgoQrUthHBmgu1VQOe16FelgIaM69um0LtY1fgnjv8BrSr4m0ZNn7WF_Yx3y7tYBdGHK0lP4IyGYJv61CcQOYoA')" }}
              >
              </div>
              {/* Decorative element */}
              <div className="absolute -bottom-6 -left-6 h-24 w-24 rounded-full bg-primary opacity-20 blur-2xl"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="bg-[#fcfcf8] dark:bg-[#2a2a18] px-6 py-16 md:px-10 lg:px-40">
        <div className="mx-auto flex max-w-[960px] flex-col items-center text-center">
          <div className="mb-4 flex size-12 items-center justify-center rounded-full bg-primary/20 text-[#192210]">
            <span className="material-symbols-outlined text-3xl text-yellow-700 dark:text-primary">flag</span>
          </div>
          <h2 className="mb-6 text-3xl font-bold tracking-tight text-[#1c1c0d] dark:text-white md:text-4xl">Our Mission</h2>
          <p className="max-w-[720px] text-lg leading-relaxed text-gray-600 dark:text-gray-300 md:text-xl">
            Our commitment is to empower American small business owners through accessible financial tools and transparent lending practices. We believe that access to capital shouldn't be a barrier to success, but a bridge to your future.
          </p>
        </div>
      </section>

      {/* Partnership Section */}
      <section className="px-6 py-16 md:px-10 lg:px-40 bg-white dark:bg-[#1a1f13]">
        <div className="mx-auto max-w-[1200px]">
          <div className="mb-12 text-center">
            <span className="mb-2 block text-sm font-bold uppercase tracking-wider text-yellow-600 dark:text-primary">Strategic Alliance</span>
            <h2 className="text-3xl font-bold text-[#1c1c0d] dark:text-white md:text-4xl">Proud Premier Partner</h2>
          </div>
          <div className="relative flex flex-col items-center justify-center gap-8 md:flex-row md:gap-16">
            {/* Card 1 */}
            <div className="flex w-full max-w-sm flex-col items-center gap-4 rounded-xl border border-gray-100 bg-[#fcfcf8] p-8 text-center shadow-sm dark:border-gray-800 dark:bg-[#2a2a18] transition-all hover:shadow-md">
              <div className="flex size-16 items-center justify-center rounded-full bg-primary text-[#1c1c0d]">
                <svg className="size-8" fill="currentColor" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
                  <path d="M24 4C25.7818 14.2173 33.7827 22.2182 44 24C33.7827 25.7818 25.7818 33.7827 24 44C22.2182 33.7827 14.2173 25.7818 4 24C14.2173 22.2182 22.2182 14.2173 24 4Z"></path>
                </svg>
              </div>
              <div>
                <h3 className="text-xl font-bold text-[#1c1c0d] dark:text-white">MCA EZ</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400">Seamless Capital Solutions</p>
              </div>
            </div>
            {/* Connector */}
            <div className="flex size-10 items-center justify-center rounded-full bg-gray-100 dark:bg-gray-800 text-gray-400">
              <span className="material-symbols-outlined">close</span>
            </div>
            {/* Card 2 */}
            <div className="flex w-full max-w-sm flex-col items-center gap-4 rounded-xl border border-gray-100 bg-[#fcfcf8] p-8 text-center shadow-sm dark:border-gray-800 dark:bg-[#2a2a18] transition-all hover:shadow-md">
              <div className="flex size-16 items-center justify-center rounded-full bg-[#2a2a2a] text-white">
                <span className="material-symbols-outlined text-3xl">account_balance</span>
              </div>
              <div>
                <h3 className="text-xl font-bold text-[#1c1c0d] dark:text-white">National Business Capital</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400">Premier Financing Partner</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="bg-[#fcfcf8] dark:bg-[#2a2a18] px-6 py-16 md:px-10 lg:px-40">
        <div className="mx-auto max-w-[1200px]">
          <div className="mb-12 text-left md:text-center">
            <h2 className="text-3xl font-bold text-[#1c1c0d] dark:text-white md:text-4xl">Our Core Values</h2>
            <p className="mt-4 text-gray-600 dark:text-gray-300">The principles that guide every decision we make.</p>
          </div>
          <div className="grid gap-8 md:grid-cols-3">
            {/* Value 1 */}
            <div className="group flex flex-col items-start gap-4 rounded-xl bg-white p-8 shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg dark:bg-[#1f1f12] md:items-center md:text-center">
              <div className="flex size-14 items-center justify-center rounded-full bg-primary/20 text-[#1c1c0d] dark:text-white group-hover:bg-primary transition-colors duration-300">
                <span className="material-symbols-outlined text-3xl">visibility</span>
              </div>
              <h3 className="text-xl font-bold text-[#1c1c0d] dark:text-white">Transparency</h3>
              <p className="text-gray-600 dark:text-gray-300">No hidden fees or confusing jargon. Just clear terms and honest communication from start to finish.</p>
            </div>
            {/* Value 2 */}
            <div className="group flex flex-col items-start gap-4 rounded-xl bg-white p-8 shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg dark:bg-[#1f1f12] md:items-center md:text-center">
              <div className="flex size-14 items-center justify-center rounded-full bg-primary/20 text-[#1c1c0d] dark:text-white group-hover:bg-primary transition-colors duration-300">
                <span className="material-symbols-outlined text-3xl">bolt</span>
              </div>
              <h3 className="text-xl font-bold text-[#1c1c0d] dark:text-white">Speed</h3>
              <p className="text-gray-600 dark:text-gray-300">Funding at the speed of business. We've optimized our process to get you capital when you need it most.</p>
            </div>
            {/* Value 3 */}
            <div className="group flex flex-col items-start gap-4 rounded-xl bg-white p-8 shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg dark:bg-[#1f1f12] md:items-center md:text-center">
              <div className="flex size-14 items-center justify-center rounded-full bg-primary/20 text-[#1c1c0d] dark:text-white group-hover:bg-primary transition-colors duration-300">
                <span className="material-symbols-outlined text-3xl">security</span>
              </div>
              <h3 className="text-xl font-bold text-[#1c1c0d] dark:text-white">Advocacy</h3>
              <p className="text-gray-600 dark:text-gray-300">We fight for the best rates for you. Consider us your financial ally in a competitive market.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="bg-primary px-6 py-16 md:px-10">
        <div className="mx-auto flex max-w-[1200px] flex-col items-center justify-between gap-8 text-center md:flex-row md:text-left">
          <div>
            <h2 className="text-3xl font-black tracking-tight text-[#1c1c0d] md:text-4xl">Ready to work with a partner who cares?</h2>
            <p className="mt-2 text-lg font-medium text-[#1c1c0d]/80">Find out how much capital you qualify for in minutes.</p>
          </div>
          <a 
            href="https://www.nationalbusinesscapital.com/apply-now/?ref=10025868"
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-14 min-w-[200px] items-center justify-center rounded-xl bg-[#1c1c0d] px-8 text-lg font-bold text-white shadow-xl transition-transform hover:scale-105 hover:bg-black"
          >
            Check Eligibility
          </a>
        </div>
      </section>
    </div>
  );
};

export default About;
