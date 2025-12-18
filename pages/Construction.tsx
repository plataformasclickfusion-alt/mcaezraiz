
import React from 'react';

const Construction: React.FC = () => {
  return (
    <div className="flex flex-col w-full bg-[#f7f8f5] dark:bg-[#192210] transition-colors duration-200">
      
      {/* Hero Section */}
      <section className="relative w-full py-12 lg:py-20 px-4 md:px-6 lg:px-20 flex justify-center">
        <div className="w-full max-w-7xl">
          <div className="relative overflow-hidden rounded-2xl bg-[#141c0d] min-h-[560px] flex flex-col justify-end p-8 lg:p-16">
            {/* Hero Background Image */}
            <div className="absolute inset-0 z-0">
              <img 
                alt="Construction site with workers and blueprints overlay" 
                className="w-full h-full object-cover opacity-60" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuB6OBjB7_zcBOPTiAzyVrJZBoUrJmA64zGIZvZN_UQQ4WUao99XGeOnXmMiVRKw1VHHFV0s4p130ZKWiuDc23bb-xeqb6YwDmXoMWQvQF9AcpS0qL8qbVXKAgCW0fNZgRE42N9-uxFVaS3nKk2QRdMvoFIcRmORd05i7y2nPJEPHQYiHAXkwHCBCPBXqQdpgy9mdGd5iiNSqESXUlDDy5d0JLKsevNKuKvFeAW5lkIgIEVV4KDWvaHp_lFTyRSeasEUF42aJnGOeTo" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>
            </div>
            
            {/* Hero Content */}
            <div className="relative z-10 max-w-2xl flex flex-col gap-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/20 backdrop-blur-md border border-primary/30 w-fit">
                <span className="material-symbols-outlined text-primary text-sm">engineering</span>
                <span className="text-primary text-xs font-bold uppercase tracking-wider">For General Contractors</span>
              </div>
              <h1 className="text-white text-4xl sm:text-5xl lg:text-6xl font-black leading-tight tracking-tight">
                Build Without <span className="text-primary">Delays.</span>
              </h1>
              <p className="text-gray-200 text-lg sm:text-xl font-normal leading-relaxed max-w-lg">
                Get capital for materials, payroll, and equipment before the client pays. Keep your projects moving forward.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 mt-4">
                <a 
                  href="https://www.nationalbusinesscapital.com/apply-now/?ref=10025868" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="bg-primary hover:bg-primary-hover transition-all text-[#141c0d] text-base font-bold h-12 px-8 rounded-lg flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(140,198,63,0.3)]"
                >
                  <span>Secure Project Capital</span>
                  <span className="material-symbols-outlined text-lg">arrow_forward</span>
                </a>
                <div className="flex items-center gap-3 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-lg border border-white/10">
                  <span className="material-symbols-outlined text-primary">bolt</span>
                  <div className="flex flex-col">
                    <span className="text-white text-xs font-medium">Approval in</span>
                    <span className="text-white text-sm font-bold">24 Hours</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Indicators */}
      <section className="w-full px-4 md:px-6 lg:px-20 pb-12 flex justify-center">
        <div className="w-full max-w-7xl border-b border-[#edf4e7] dark:border-[#2a361d] pb-8">
          <p className="text-center text-sm font-medium text-gray-500 mb-6 uppercase tracking-wider">Trusted by builders across America</p>
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 opacity-60 grayscale hover:grayscale-0 transition-all duration-500 text-[#141c0d] dark:text-white">
            <div className="text-2xl font-bold flex items-center gap-2"><span className="material-symbols-outlined">shield</span>SECURE FUNDING</div>
            <div className="text-2xl font-bold flex items-center gap-2"><span className="material-symbols-outlined">verified</span>BBB ACCREDITED</div>
            <div className="text-2xl font-bold flex items-center gap-2"><span className="material-symbols-outlined">lock</span>256-BIT ENCRYPTION</div>
          </div>
        </div>
      </section>

      {/* Pain Points / Features Section */}
      <section className="w-full py-16 px-4 md:px-6 lg:px-20 flex justify-center">
        <div className="w-full max-w-7xl flex flex-col gap-12">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
            <div className="max-w-2xl">
              <h2 className="text-3xl md:text-4xl font-bold mb-4 text-[#141c0d] dark:text-white">Don't let cash flow stop your project.</h2>
              <p className="text-gray-600 dark:text-gray-400 text-lg">We understand the unique financial pressures of the construction industry. Traditional banks are too slow for the job site.</p>
            </div>
            <a 
              href="https://www.nationalbusinesscapital.com/apply-now/?ref=10025868"
              target="_blank" 
              rel="noopener noreferrer"
              className="text-primary font-bold flex items-center gap-1 hover:gap-2 transition-all"
            >
              View all solutions <span className="material-symbols-outlined text-sm">arrow_forward</span>
            </a>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Card 1 */}
            <div className="group flex flex-col gap-6 rounded-2xl border border-[#dbe8ce] dark:border-[#2a361d] bg-white dark:bg-[#1e2915] p-8 hover:shadow-xl hover:border-primary/50 transition-all duration-300">
              <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-[#141c0d] transition-colors">
                <span className="material-symbols-outlined text-3xl">foundation</span>
              </div>
              <div>
                <h3 className="text-xl font-bold mb-2 text-[#141c0d] dark:text-white">Material Costs</h3>
                <p className="text-gray-600 dark:text-gray-400 leading-relaxed">Secure funds to purchase raw materials upfront. Don't wait for invoices to clear before buying lumber, steel, or concrete.</p>
              </div>
            </div>
            {/* Card 2 */}
            <div className="group flex flex-col gap-6 rounded-2xl border border-[#dbe8ce] dark:border-[#2a361d] bg-white dark:bg-[#1e2915] p-8 hover:shadow-xl hover:border-primary/50 transition-all duration-300">
              <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-[#141c0d] transition-colors">
                <span className="material-symbols-outlined text-3xl">groups</span>
              </div>
              <div>
                <h3 className="text-xl font-bold mb-2 text-[#141c0d] dark:text-white">Payroll Gaps</h3>
                <p className="text-gray-600 dark:text-gray-400 leading-relaxed">Ensure your crew gets paid on time every week. Keep your best workers happy regardless of slow client payment schedules.</p>
              </div>
            </div>
            {/* Card 3 */}
            <div className="group flex flex-col gap-6 rounded-2xl border border-[#dbe8ce] dark:border-[#2a361d] bg-white dark:bg-[#1e2915] p-8 hover:shadow-xl hover:border-primary/50 transition-all duration-300">
              <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-[#141c0d] transition-colors">
                <span className="material-symbols-outlined text-3xl">home_repair_service</span>
              </div>
              <div>
                <h3 className="text-xl font-bold mb-2 text-[#141c0d] dark:text-white">Equipment Repairs</h3>
                <p className="text-gray-600 dark:text-gray-400 leading-relaxed">Cover unexpected breakdowns immediately. Fix or replace heavy machinery to keep the job site running efficiently.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works / Timeline */}
      <section className="w-full py-16 px-4 md:px-6 lg:px-20 bg-[#f1f4ee] dark:bg-[#141c0d] flex justify-center">
        <div className="w-full max-w-5xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4 text-[#141c0d] dark:text-white">Funding in 3 Simple Steps</h2>
            <p className="text-gray-600 dark:text-gray-400">No complex paperwork. No waiting months for approval.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
            {/* Connector Line (Desktop) */}
            <div className="hidden md:block absolute top-12 left-[16%] right-[16%] h-0.5 bg-[#dbe8ce] dark:bg-[#2a361d] -z-0"></div>
            
            {/* Step 1 */}
            <div className="flex flex-col items-center text-center relative z-10">
              <div className="w-24 h-24 rounded-full bg-white dark:bg-[#1e2915] border-4 border-[#f1f4ee] dark:border-[#141c0d] flex items-center justify-center shadow-sm mb-6">
                <span className="material-symbols-outlined text-4xl text-[#141c0d] dark:text-white">edit_document</span>
              </div>
              <h3 className="text-lg font-bold mb-1 text-[#141c0d] dark:text-white">1. Apply Online</h3>
              <p className="text-sm text-gray-500">Takes 5 minutes</p>
            </div>
            {/* Step 2 */}
            <div className="flex flex-col items-center text-center relative z-10">
              <div className="w-24 h-24 rounded-full bg-white dark:bg-[#1e2915] border-4 border-[#f1f4ee] dark:border-[#141c0d] flex items-center justify-center shadow-sm mb-6">
                <span className="material-symbols-outlined text-4xl text-primary">check_circle</span>
              </div>
              <h3 className="text-lg font-bold mb-1 text-[#141c0d] dark:text-white">2. Fast Approval</h3>
              <p className="text-sm text-gray-500">Within 24 hours</p>
            </div>
            {/* Step 3 */}
            <div className="flex flex-col items-center text-center relative z-10">
              <div className="w-24 h-24 rounded-full bg-white dark:bg-[#1e2915] border-4 border-[#f1f4ee] dark:border-[#141c0d] flex items-center justify-center shadow-sm mb-6">
                <span className="material-symbols-outlined text-4xl text-[#141c0d] dark:text-white">account_balance</span>
              </div>
              <h3 className="text-lg font-bold mb-1 text-[#141c0d] dark:text-white">3. Funding Deposited</h3>
              <p className="text-sm text-gray-500">Same day availability</p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonial Section */}
      <section className="w-full py-20 px-4 md:px-6 lg:px-20 flex justify-center">
        <div className="w-full max-w-4xl">
          <div className="relative rounded-3xl bg-[#141c0d] text-white p-8 md:p-12 overflow-hidden shadow-2xl">
            {/* Abstract Background Pattern */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/20 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/2"></div>
            <div className="relative z-10 flex flex-col md:flex-row gap-8 items-center md:items-start">
              <div className="shrink-0">
                <div className="w-20 h-20 md:w-24 md:h-24 rounded-full border-4 border-primary/30 overflow-hidden bg-gray-600">
                  <img 
                    alt="Portrait of a construction worker wearing a hard hat" 
                    className="w-full h-full object-cover" 
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuDf-gKH0D8YqpTkgz97dn3aeFRF6A5lM2uPiE2HzOKLNAN5zTS1UMtE3Ybrjj--eNu0JBZ1lSgXly-JXMm_3LrnfmSgJU4uisDtEw3Ys_KK042qFAI9aUHlajSr92Sq6IgO4LZnkyXOHdSgoFHYXSVMXFbVcCvoq2fKTJD44zRXw9IiSUJm3Zi8_wjIsaxdA3zIkRb4eWZXLT8FiyVmo1Zgha_TeK7DVEESJ27X73iDX9eFmHljYtNwqGTBxKh90DtoBo6RWtthvJg" 
                  />
                </div>
              </div>
              <div className="flex-1 text-center md:text-left">
                <div className="mb-6">
                  <span className="text-primary text-5xl font-serif leading-none">"</span>
                  <h3 className="text-xl md:text-2xl font-medium leading-relaxed -mt-4">
                    The speed of funding saved our timeline on the downtown project. We didn't have to wait for the invoice to clear to buy the steel we needed. It was seamless.
                  </h3>
                </div>
                <div className="flex flex-col md:flex-row justify-between items-center border-t border-white/10 pt-6">
                  <div>
                    <p className="font-bold text-lg">Mike R.</p>
                    <p className="text-gray-400 text-sm">General Contractor, 15+ years exp.</p>
                  </div>
                  <div className="mt-4 md:mt-0 flex gap-1 text-primary">
                    <span className="material-symbols-outlined fill-current text-sm">star</span>
                    <span className="material-symbols-outlined fill-current text-sm">star</span>
                    <span className="material-symbols-outlined fill-current text-sm">star</span>
                    <span className="material-symbols-outlined fill-current text-sm">star</span>
                    <span className="material-symbols-outlined fill-current text-sm">star</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="w-full py-16 px-4 md:px-6 lg:px-20 flex justify-center mb-12">
        <div className="w-full max-w-7xl rounded-2xl bg-[#edf4e7] dark:bg-[#1e2915] p-10 md:p-16 flex flex-col md:flex-row items-center justify-between gap-10">
          <div className="max-w-xl">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-[#141c0d] dark:text-white">Ready to secure your next project?</h2>
            <p className="text-gray-600 dark:text-gray-300 text-lg">Apply now and get the capital you need to keep building without interruption.</p>
          </div>
          <div className="flex flex-col gap-3 w-full md:w-auto">
            <a 
              href="https://www.nationalbusinesscapital.com/apply-now/?ref=10025868"
              target="_blank" 
              rel="noopener noreferrer"
              className="bg-primary hover:bg-primary-hover transition-colors text-[#141c0d] text-lg font-bold h-14 px-8 rounded-lg shadow-lg w-full md:w-auto whitespace-nowrap flex items-center justify-center"
            >
              Secure Project Capital
            </a>
            <p className="text-center text-xs text-gray-500">No impact on credit score to apply</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Construction;
