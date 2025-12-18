
import React from 'react';

const Restaurants: React.FC = () => {
  return (
    <div className="flex flex-col w-full bg-[#f6f8f6] dark:bg-[#112111] transition-colors duration-200">
      
      {/* Hero Section */}
      <section className="relative h-[600px] w-full flex items-center justify-center overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            alt="Busy commercial kitchen with chefs cooking in motion" 
            className="w-full h-full object-cover" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAgSobuhUq-sdsuH3hO7H02axIsdSfhyURto5eE1OoDffIiXcwANKd53xd-luzIRGEPO3wkqtBBEXT3-aVZIWle6qzsr5akyplYItdOY5fsdBiajC7AZJWnYkAmbt_lfsRIYLpH8lZtgxIIg5clcLe2b3cTHQFRw7VJg35uvefwejj2S3oi_CK7rt2-BD4JjJlh0CpOFBgP1PtJyPgEL-UMfi2BKIKgqGUXo3zRtwXAHgbVqiJrZc3kod7ZKz6k3-OiLQB8OhfRTsU" 
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent"></div>
        </div>
        <div className="relative z-10 w-full max-w-[1280px] px-4 sm:px-6 lg:px-8 flex flex-col justify-center h-full">
          <div className="max-w-2xl animate-fade-in-up">
            <span className="inline-block px-3 py-1 mb-4 text-xs font-bold tracking-wide uppercase bg-primary text-white rounded-full">
              Restaurant Financing
            </span>
            <h1 className="text-white text-5xl sm:text-6xl md:text-7xl font-black leading-tight tracking-tight mb-6 drop-shadow-sm">
              Serve More, <br/>
              <span className="text-primary">Worry Less.</span>
            </h1>
            <p className="text-gray-200 text-lg sm:text-xl font-normal leading-relaxed mb-8 max-w-lg">
              Capital for renovations, inventory, and seasonal staffing. Focus on your menu, while we handle the funding.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a 
                href="https://www.nationalbusinesscapital.com/apply-now/?ref=10025868"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 bg-primary hover:bg-primary/90 text-white px-8 py-4 rounded-lg text-base font-bold transition-all shadow-xl hover:scale-105 active:scale-95"
              >
                Get Started
                <span className="material-symbols-outlined text-sm">arrow_forward</span>
              </a>
              <button className="flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 backdrop-blur-md text-white border border-white/30 px-8 py-4 rounded-lg text-base font-bold transition-all">
                View Rates
              </button>
            </div>
            <div className="mt-12 flex items-center gap-6 text-white/60 text-sm font-medium">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-primary">verified_user</span>
                <span>Secure & Private</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-primary">bolt</span>
                <span>24h Approval</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Intro / Value Proposition Section */}
      <section className="py-20 bg-[#f6f8f6] dark:bg-[#112111]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
            <div className="flex-1 order-2 lg:order-1 relative">
              <div className="absolute -top-4 -left-4 w-24 h-24 bg-primary/20 rounded-full blur-2xl"></div>
              <div className="relative overflow-hidden rounded-2xl shadow-2xl">
                <img 
                  alt="Chef plating a gourmet dish with precision tweezers" 
                  className="w-full h-auto object-cover hover:scale-105 transition-transform duration-700" 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCLou57fqNZGnMN-SG8dK0WeEYwGSZ8HiCuWK1lA8vWyczGebeZsI0rEaM8nbGw87fEwY3CLhPlW0pdb0nalHjp5o2GkcDrjSugzzga10o6ZY3ZCd2rBBBh5ANEGLbWmc91JZ40sYrJtcs6gFXyHRTFALd7p6ZZv5M8U3ZIIgHJaKDlwm6VzEFfGcjQMDLuEyMJOtSGfx5qYvfWt7b0i3G23ohLMtV2awQ0baQ0Z45oNHTAneZEY38s3SL68M7Uxx0X3ZK1zO3i63w" 
                />
              </div>
              <div className="absolute -bottom-6 -right-6 bg-white dark:bg-[#2a2a2a] p-6 rounded-xl shadow-xl border border-gray-100 dark:border-gray-800 max-w-xs hidden md:block">
                <div className="flex items-start gap-3">
                  <div className="bg-primary/10 p-2 rounded-lg text-primary">
                    <span className="material-symbols-outlined">trending_up</span>
                  </div>
                  <div>
                    <p className="text-sm font-bold text-gray-900 dark:text-white">Revenue Growth</p>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">Restaurants using MCA EZ grow 2.5x faster in their first year.</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="flex-1 order-1 lg:order-2">
              <h2 className="text-primary font-bold text-lg mb-2 uppercase tracking-wide">Ingredients for Growth</h2>
              <h3 className="text-4xl md:text-5xl font-black text-[#1c140d] dark:text-white mb-6 leading-tight">
                The Secret Sauce to Your Success
              </h3>
              <p className="text-lg text-gray-600 dark:text-gray-300 mb-8 leading-relaxed">
                Running a kitchen is art and chaos combined. We provide the financial ingredients you need to expand your menu, renovate your dining room, and keep your pantry fully stocked without dipping into your daily cash flow.
              </p>
              <ul className="space-y-4 mb-8">
                <li className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-primary">check_circle</span>
                  <span className="text-[#1c140d] dark:text-gray-200 font-medium">No collateral required</span>
                </li>
                <li className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-primary">check_circle</span>
                  <span className="text-[#1c140d] dark:text-gray-200 font-medium">Flexible repayment options based on sales</span>
                </li>
                <li className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-primary">check_circle</span>
                  <span className="text-[#1c140d] dark:text-gray-200 font-medium">Approval in as little as 4 hours</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Pain Points / Feature Grid */}
      <section className="py-20 bg-white dark:bg-[#1c140d]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-black text-[#1c140d] dark:text-white mb-4">Recipes for Success</h2>
            <p className="text-gray-600 dark:text-gray-400 text-lg">Whether you need to fix the walk-in freezer or launch a new seasonal menu, we have a specialized funding recipe for you.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Card 1 */}
            <div className="group bg-[#f6f8f6] dark:bg-[#251e18] rounded-xl overflow-hidden hover:shadow-2xl hover:shadow-primary/10 transition-all duration-300 border border-transparent hover:border-primary/20">
              <div className="h-48 overflow-hidden relative">
                <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors z-10"></div>
                <img 
                  alt="Modern commercial kitchen equipment and stainless steel surfaces" 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDB5v7sbNmAjwP2qbJYNe4UfritOZakOR2NDfMLPwnkgTZCV1-FITlkvDQtgXpW3zpH7596er2ODbfQCkcspqMEM_o3T7FBd2Z7b8rkQoRILKPtUWk8VQl2FAoFflx26j0ISd8s1qtyvt1jvd8IZdGAWQtnCqPWqISw7K9slyDNKKoctl0NycgaaeE32i20J71yusflDldBeh65uKKcIXpdjEn3yL-yYuEp7jyLO2-49uh8LtBWhgUb1IdBTtThNdMHDitsxa5pwSU" 
                />
                <div className="absolute top-4 right-4 z-20 bg-white dark:bg-black p-2 rounded-full shadow-lg text-primary">
                  <span className="material-symbols-outlined">kitchen</span>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-[#1c140d] dark:text-white mb-2">Kitchen Renovation</h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed mb-4">Upgrade equipment and remodel dining spaces to increase efficiency without draining cash reserves.</p>
                <a className="inline-flex items-center text-primary font-bold text-sm hover:underline" href="#">
                  Learn more <span className="material-symbols-outlined text-sm ml-1">arrow_forward</span>
                </a>
              </div>
            </div>
            {/* Card 2 */}
            <div className="group bg-[#f6f8f6] dark:bg-[#251e18] rounded-xl overflow-hidden hover:shadow-2xl hover:shadow-primary/10 transition-all duration-300 border border-transparent hover:border-primary/20">
              <div className="h-48 overflow-hidden relative">
                <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors z-10"></div>
                <img 
                  alt="Fresh vegetables and ingredients in crates" 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuAgZsz7v1DZgxRlFGtWOercAHZtuSNiJqy4S78vvbKu5T-OIcrd6eHd5slON12--y8l6gnDx8GSgAEMwKw1WYkwbi4jplD5T_7Cm9XxK2B2RemhTtNUs_4dYglq0RdY1aV1kiIfLAV0onQYlIL9XLLesXxk1zW2JsNo8y5KajgIYaZ7KYjWaOGdg3blP7VT8-qbBGxlrkYKR0_35psCCMA-7ui7ScdkT1gPWkygx05m0s_WYKrYG7txDYX5G11XL8hhH1B8EABgNzI" 
                />
                <div className="absolute top-4 right-4 z-20 bg-white dark:bg-black p-2 rounded-full shadow-lg text-primary">
                  <span className="material-symbols-outlined">inventory_2</span>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-[#1c140d] dark:text-white mb-2">Seasonal Inventory</h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed mb-4">Purchase bulk ingredients and seasonal stock upfront to meet fluctuating demand periods.</p>
                <a className="inline-flex items-center text-primary font-bold text-sm hover:underline" href="#">
                  Learn more <span className="material-symbols-outlined text-sm ml-1">arrow_forward</span>
                </a>
              </div>
            </div>
            {/* Card 3 */}
            <div className="group bg-[#f6f8f6] dark:bg-[#251e18] rounded-xl overflow-hidden hover:shadow-2xl hover:shadow-primary/10 transition-all duration-300 border border-transparent hover:border-primary/20">
              <div className="h-48 overflow-hidden relative">
                <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors z-10"></div>
                <img 
                  alt="Busy restaurant dining room with happy customers" 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBRTf9EJCKFT5_J350zYDTp5agmWANedxPupDekwTxQ2OXJV3Ap1ZJo_zJk8Y0oD93zYkrl0Jvcp25lEqUkmuGbTADeqn_6oFmTlSwkbrjfHxgiqnvSlXoaL_wzBrPAguFSOhkCRicaz9ROUEtv7aNU_RAwlEbNskx20bWSFodCFsREbKelyWQX2ueY08iOie786E96m7CvOWv4coPnbSvGBRCmWV3y69aASyINt5upnQPImZMoE1h9rBqHQZ77noSRdKEcIzzfbp8" 
                />
                <div className="absolute top-4 right-4 z-20 bg-white dark:bg-black p-2 rounded-full shadow-lg text-primary">
                  <span className="material-symbols-outlined">campaign</span>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-[#1c140d] dark:text-white mb-2">Marketing Campaigns</h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed mb-4">Launch social media ads and local promotions to fill tables during slow nights.</p>
                <a className="inline-flex items-center text-primary font-bold text-sm hover:underline" href="#">
                  Learn more <span className="material-symbols-outlined text-sm ml-1">arrow_forward</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-20 bg-[#f6f8f6] dark:bg-[#112111]">
        <div className="max-w-[960px] mx-auto px-4 sm:px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-black text-[#1c140d] dark:text-white">How It Works</h2>
            <p className="mt-4 text-gray-600 dark:text-gray-400">From application to plated dish in 3 simple steps.</p>
          </div>
          <div className="relative">
            {/* Connecting Line for Desktop */}
            <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-gray-200 dark:bg-gray-700 -translate-x-1/2"></div>
            {/* Step 1 */}
            <div className="relative z-10 flex flex-col md:flex-row items-center gap-8 mb-12 md:mb-24">
              <div className="flex-1 text-center md:text-right">
                <h3 className="text-xl font-bold text-[#1c140d] dark:text-white">Apply Online</h3>
                <p className="text-primary font-medium mb-2">Simple 5-minute form</p>
                <p className="text-gray-500 dark:text-gray-400 text-sm">Fill out a basic application with your monthly sales data. No complex paperwork.</p>
              </div>
              <div className="w-16 h-16 rounded-full bg-white dark:bg-[#251e18] border-4 border-primary flex items-center justify-center shadow-lg shrink-0">
                <span className="material-symbols-outlined text-primary text-3xl">description</span>
              </div>
              <div className="flex-1 hidden md:block"></div>
            </div>
            {/* Step 2 */}
            <div className="relative z-10 flex flex-col md:flex-row items-center gap-8 mb-12 md:mb-24">
              <div className="flex-1 hidden md:block"></div>
              <div className="w-16 h-16 rounded-full bg-white dark:bg-[#251e18] border-4 border-primary flex items-center justify-center shadow-lg shrink-0">
                <span className="material-symbols-outlined text-primary text-3xl">task_alt</span>
              </div>
              <div className="flex-1 text-center md:text-left">
                <h3 className="text-xl font-bold text-[#1c140d] dark:text-white">Fast Approval</h3>
                <p className="text-primary font-medium mb-2">Decisions in 24 hours</p>
                <p className="text-gray-500 dark:text-gray-400 text-sm">Our team reviews your application instantly so you don't lose momentum.</p>
              </div>
            </div>
            {/* Step 3 */}
            <div className="relative z-10 flex flex-col md:flex-row items-center gap-8">
              <div className="flex-1 text-center md:text-right">
                <h3 className="text-xl font-bold text-[#1c140d] dark:text-white">Funds Deposited</h3>
                <p className="text-primary font-medium mb-2">Capital ready to use</p>
                <p className="text-gray-500 dark:text-gray-400 text-sm">Money hits your bank account immediately. Start spending on what matters.</p>
              </div>
              <div className="w-16 h-16 rounded-full bg-white dark:bg-[#251e18] border-4 border-primary flex items-center justify-center shadow-lg shrink-0">
                <span className="material-symbols-outlined text-primary text-3xl">paid</span>
              </div>
              <div className="flex-1 hidden md:block"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonial Strip */}
      <section className="py-16 bg-white dark:bg-[#1c140d] border-y border-gray-100 dark:border-white/5">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div className="relative h-64 md:h-80 rounded-xl overflow-hidden">
              <img 
                alt="Restaurant owner smiling in front of his restaurant" 
                className="absolute inset-0 w-full h-full object-cover" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBNjTZr-SVIuWq9lL1KVXYX3nkYzu0Ma6gbhIBRYHLb1RVDZL7PqjQ1HO_k-byNjDU46VP_pz-n6c9xXXs607l3I8XA52CiNSDcSF1-k5ILgQKDkxwhqEm4JJwWz7LJ4Ali3WYX_cG5Oa9M7Dg4dyOORrkQo2Yo9ASaSk1PSdWzOV4JijHexozKph0fWnNHEEiud7E8R_iOOg_z1T50GIXTxBhh2RlrBA7A78o8wF6wyeRcjBC3Fo574crV-2VmWUNJ33rtt1e4Fps" 
              />
            </div>
            <div className="flex flex-col gap-6">
              <div className="flex text-primary">
                <span className="material-symbols-outlined fill-current">star</span>
                <span className="material-symbols-outlined fill-current">star</span>
                <span className="material-symbols-outlined fill-current">star</span>
                <span className="material-symbols-outlined fill-current">star</span>
                <span className="material-symbols-outlined fill-current">star</span>
              </div>
              <blockquote className="text-xl md:text-2xl font-medium text-[#1c140d] dark:text-white leading-relaxed">
                "The seasonal inventory loan was a lifesaver. We stocked up for the holiday rush without draining our savings, and our revenue hit an all-time high."
              </blockquote>
              <div>
                <p className="font-bold text-[#1c140d] dark:text-white">Marco Rossi</p>
                <p className="text-gray-500 dark:text-gray-400">Owner, Rossi's Trattoria</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Boost Inventory CTA Section */}
      <section className="relative py-24 px-4 overflow-hidden bg-[#221910]">
        {/* Abstract Culinary Background Pattern */}
        <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/food.png')]"></div>
        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-black text-white mb-6 tracking-tight">
            Running Low on Supplies?
          </h2>
          <p className="text-xl text-gray-300 mb-10 max-w-2xl mx-auto">
            Don't 86 your best-sellers. Get the capital you need to bulk up your inventory and maximize your margins today.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a 
              href="https://www.nationalbusinesscapital.com/apply-now/?ref=10025868"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-primary hover:bg-orange-600 text-white text-lg font-bold py-4 px-10 rounded-lg shadow-xl shadow-orange-500/30 transform hover:-translate-y-1 transition-all duration-200 flex items-center gap-2 w-full sm:w-auto justify-center"
            >
              <span className="material-symbols-outlined">shopping_basket</span>
              Boost Kitchen Inventory
            </a>
            <button className="text-white font-semibold py-4 px-8 rounded-lg border border-white/20 hover:bg-white/10 transition-colors w-full sm:w-auto">
              Speak to an Advisor
            </button>
          </div>
          <p className="mt-6 text-sm text-gray-500">No impact to personal credit score to check eligibility.</p>
        </div>
      </section>
    </div>
  );
};

export default Restaurants;
