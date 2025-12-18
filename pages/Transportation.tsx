
import React from 'react';

const Transportation: React.FC = () => {
  return (
    <div className="flex flex-col w-full bg-[#f7f8f6] dark:bg-[#1a1f13] transition-colors duration-200">
      
      {/* Split Screen Hero Section */}
      <div className="flex flex-col lg:flex-row h-auto min-h-[calc(100vh-80px)]">
        {/* Left: Dynamic Image */}
        <div className="relative w-full lg:w-1/2 h-[400px] lg:h-auto overflow-hidden order-first">
          <div className="absolute inset-0 bg-black/10 z-10"></div>
          {/* Motion blur truck image */}
          <img 
            alt="Semi-truck on highway" 
            className="absolute inset-0 w-full h-full object-cover object-center" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBEUBsRocajQQxWq5P-zvkAR_gb1liLunVZlJsz8eWQBQlgCLH0KgatKt7Ic30Bh4NKPF2tPO0Wzdtdb0OhdkSlpbgBCHY1hhRRV3V-RYHnSjRo64YF35D1R_biYlt8wiUmY_1O6UimcIyLLeWWs2KFf_tD6mkuoQVz-nuOQlXEZOOY-1rXyb2nk5cwMLxUIQgqS0UBf1FIyFJIW3zEB6JfEASrPkFQQPA-ms5fLemRUUDuczHc9vGgNsI7ka76gchNxEUkrKzkRb8" 
          />
          <div className="absolute bottom-6 left-6 z-20 hidden lg:block">
            <div className="bg-white/90 backdrop-blur-md px-4 py-2 rounded-lg shadow-lg">
              <p className="text-xs font-bold text-[#2D3E40] uppercase tracking-wider">Logistics Capital</p>
            </div>
          </div>
        </div>
        
        {/* Right: Content */}
        <div className="w-full lg:w-1/2 bg-white dark:bg-[#1a1f13] flex flex-col justify-center px-6 py-12 lg:px-20 lg:py-12">
          <div className="max-w-[600px] mx-auto lg:mx-0 flex flex-col gap-8">
            <div className="flex flex-col gap-4">
              <span className="text-primary font-bold tracking-wider uppercase text-sm">Financing for Logistics</span>
              <h1 className="text-[#2D3E40] dark:text-white text-4xl lg:text-6xl font-black leading-[1.1] tracking-[-0.033em]">
                Keep Your Fleet <br />on the Road.
              </h1>
              <h2 className="text-[#55696b] dark:text-gray-400 text-lg lg:text-xl font-medium leading-relaxed">
                Instant capital for fuel, engine repairs, and insurance. Don't let cash flow park your trucks.
              </h2>
            </div>
            
            {/* Feature Icons Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 border-y border-gray-100 dark:border-white/10 py-6">
              <div className="flex items-center gap-3">
                <div className="size-10 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0">
                  <span className="material-symbols-outlined">local_gas_station</span>
                </div>
                <span className="font-bold text-sm text-[#2D3E40] dark:text-white">Fuel Costs</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="size-10 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0">
                  <span className="material-symbols-outlined">build_circle</span>
                </div>
                <span className="font-bold text-sm text-[#2D3E40] dark:text-white">Repairs</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="size-10 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0">
                  <span className="material-symbols-outlined">location_on</span>
                </div>
                <span className="font-bold text-sm text-[#2D3E40] dark:text-white">New Routes</span>
              </div>
            </div>
            
            {/* CTA Form Area */}
            <div className="flex flex-col sm:flex-row gap-4">
              <a 
                href="https://www.nationalbusinesscapital.com/apply-now/?ref=10025868" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex-1 min-h-[56px] flex items-center justify-center rounded-full bg-primary hover:bg-[#7ab332] transition-all text-[#2D3E40] text-lg font-bold shadow-lg hover:shadow-xl hover:-translate-y-0.5"
              >
                Get Fleet Funding
              </a>
            </div>
            <p className="text-xs text-gray-400 font-medium">No impact on credit score to apply.</p>
          </div>
        </div>
      </div>

      {/* Trust Bar Section */}
      <section className="bg-[#2D3E40] text-white py-12">
        <div className="max-w-7xl mx-auto px-4 lg:px-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center divide-y md:divide-y-0 md:divide-x divide-white/10">
            <div className="flex flex-col items-center text-center p-4">
              <span className="text-4xl font-black text-primary mb-2">90%</span>
              <p className="text-base font-medium text-gray-300">Approval Rate for qualified fleets</p>
            </div>
            <div className="flex flex-col items-center text-center p-4">
              <div className="flex items-center gap-2 mb-2">
                <span className="material-symbols-outlined text-primary">verified_user</span>
                <span className="text-xl font-bold">Owner-Operators</span>
              </div>
              <p className="text-base font-medium text-gray-300">Funding tailored for small & large fleets</p>
            </div>
            <div className="flex flex-col items-center text-center p-4">
              <div className="flex items-center gap-2 mb-2">
                <span className="material-symbols-outlined text-primary">bolt</span>
                <span className="text-xl font-bold">Same-Day</span>
              </div>
              <p className="text-base font-medium text-gray-300">Funds deposited in as little as 4 hours</p>
            </div>
          </div>
        </div>
      </section>

      {/* Feature Details Section */}
      <section className="relative bg-[#f7f8f6] dark:bg-[#1a1f13] py-20 px-4 lg:px-10 overflow-hidden">
        <div className="max-w-7xl mx-auto flex flex-col gap-12 relative z-10">
          <div className="text-center max-w-3xl mx-auto flex flex-col gap-4">
            <h2 className="text-3xl lg:text-4xl font-black text-[#2D3E40] dark:text-white tracking-tight">Capital for Every Mile</h2>
            <p className="text-lg text-gray-600 dark:text-gray-400">We understand the unique costs of the logistics industry. Our funding moves as fast as your trucks.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {/* Card 1 */}
            <div className="bg-white dark:bg-white/5 p-8 rounded-2xl shadow-sm border border-gray-100 dark:border-white/10 flex flex-col gap-4 hover:border-primary/50 transition-colors group">
              <div className="size-12 rounded-xl bg-primary/20 text-primary flex items-center justify-center group-hover:scale-110 transition-transform">
                <span className="material-symbols-outlined" style={{ fontSize: '28px' }}>local_shipping</span>
              </div>
              <div>
                <h3 className="text-xl font-bold text-[#2D3E40] dark:text-white mb-2">Operations & Fuel</h3>
                <p className="text-gray-600 dark:text-gray-400">Diesel prices fluctuate. Your cash flow shouldn't. Cover fuel cards and operating expenses instantly.</p>
              </div>
            </div>
            {/* Card 2 */}
            <div className="bg-white dark:bg-white/5 p-8 rounded-2xl shadow-sm border border-gray-100 dark:border-white/10 flex flex-col gap-4 hover:border-primary/50 transition-colors group">
              <div className="size-12 rounded-xl bg-primary/20 text-primary flex items-center justify-center group-hover:scale-110 transition-transform">
                <span className="material-symbols-outlined" style={{ fontSize: '28px' }}>car_repair</span>
              </div>
              <div>
                <h3 className="text-xl font-bold text-[#2D3E40] dark:text-white mb-2">Unexpected Repairs</h3>
                <p className="text-gray-600 dark:text-gray-400">Blowouts and engine trouble happen. Get the capital to pay the shop and get back on the road.</p>
              </div>
            </div>
            {/* Card 3 */}
            <div className="bg-white dark:bg-white/5 p-8 rounded-2xl shadow-sm border border-gray-100 dark:border-white/10 flex flex-col gap-4 hover:border-primary/50 transition-colors group">
              <div className="size-12 rounded-xl bg-primary/20 text-primary flex items-center justify-center group-hover:scale-110 transition-transform">
                <span className="material-symbols-outlined" style={{ fontSize: '28px' }}>add_road</span>
              </div>
              <div>
                <h3 className="text-xl font-bold text-[#2D3E40] dark:text-white mb-2">Expand Your Fleet</h3>
                <p className="text-gray-600 dark:text-gray-400">Secure down payments for new cabs or trailers. Add routes and increase your revenue.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-20 px-4 lg:px-10 bg-white dark:bg-[#1a1f13]">
        <div className="max-w-5xl mx-auto rounded-[3rem] overflow-hidden relative">
          {/* Background Image for CTA */}
          <div className="absolute inset-0 bg-gray-900">
            <img 
              alt="Highway at sunset" 
              className="w-full h-full object-cover opacity-40 mix-blend-overlay" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBC9EzCMkugU61565ByDzdY3jjMhBmCxb6_WThbLVwaTW3eRUunjqiWBJIemefQLjEoZjSpPHBUKE2CzccVhKcAAnVKHbOCSbQ54ksdVOeNFgknhyiGXVM8eDVHqaQVZMeI601WLJyBWlfRFuaF-OLupTjALeNNPwQ2fPKOR6CYvEEMdV8XfVZjVMs0ipDZlD5fZJgwkFQ-Q6IVb0e6TBD7x2VpNQkfzkaqQNXKp6ZyLdtCkAwUZcAAD1bbqgWso2OdELdC-1OpLDo" 
            />
          </div>
          <div className="relative z-10 flex flex-col items-center justify-center gap-8 py-20 px-4 text-center">
            <div className="max-w-2xl flex flex-col gap-4">
              <h2 className="text-3xl md:text-5xl font-black text-white tracking-tight leading-tight">
                Ready to haul more?
              </h2>
              <p className="text-lg md:text-xl text-gray-200">
                Get the working capital you need to grow your fleet today. Applications take less than 5 minutes.
              </p>
            </div>
            <a 
              href="https://www.nationalbusinesscapital.com/apply-now/?ref=10025868" 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex min-w-[200px] cursor-pointer items-center justify-center overflow-hidden rounded-full h-14 px-8 bg-primary hover:bg-white hover:text-[#2D3E40] transition-all text-[#2D3E40] text-lg font-bold shadow-2xl"
            >
              Get Fleet Funding
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Transportation;
