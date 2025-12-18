import React, { useState } from 'react';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    interest: 'MCA Business Funding',
    message: '',
    consent: false
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    const checked = (e.target as HTMLInputElement).checked;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.consent) {
      alert("Please agree to the communications consent to proceed.");
      return;
    }
    
    // Construct email body
    const subject = `New Website Inquiry: ${formData.interest}`;
    const body = `Name: ${formData.firstName} ${formData.lastName}
Email: ${formData.email}
Phone: ${formData.phone}
Interest: ${formData.interest}

Message:
${formData.message}

Consent Provided: Yes
Timestamp: ${new Date().toLocaleString()}`;

    // Functional action: Open mail client
    window.location.href = `mailto:info@mcaez.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    
    // Optional: Log to console
    console.log("Form Submitted", formData);
  };

  return (
    <div className="flex flex-col w-full font-display">
      
      {/* Hero Split Section */}
      <section className="flex flex-col lg:flex-row min-h-[calc(100vh-80px)] relative z-0">
        
        {/* Left Column: Apply Now (Dark) */}
        <div className="lg:w-1/2 bg-[#221910] text-white p-8 sm:p-12 lg:p-20 flex flex-col justify-center relative overflow-hidden">
          {/* Background Effects */}
          <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-primary/10 rounded-full blur-3xl pointer-events-none"></div>
          <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 bg-primary/10 rounded-full blur-3xl pointer-events-none"></div>
          
          <div className="relative z-10 max-w-xl mx-auto lg:mx-0">
            <div className="inline-flex items-center gap-2 px-3 py-1 mb-8 rounded-full bg-white/10 border border-white/20 text-primary text-xs font-bold uppercase tracking-wider">
              <span className="material-symbols-outlined text-sm">rocket_launch</span>
              Fastest Path to Funding
            </div>
            <h1 className="text-5xl sm:text-6xl font-black mb-6 leading-tight tracking-tight">
              Ready to <br/><span className="text-primary">start?</span>
            </h1>
            <p className="text-xl text-gray-300 mb-10 leading-relaxed font-light">
              Skip the paperwork and the wait. Our intelligent online application takes less than 5 minutes to complete, with automated decisions in as little as 24 hours.
            </p>
            
            <div className="flex flex-col items-start gap-4 w-full">
              <a 
                href="https://www.nationalbusinesscapital.com/apply-now/?ref=10025868"
                target="_blank"
                rel="noopener noreferrer"
                className="group relative bg-primary hover:bg-primary-hover text-[#1c140d] text-lg font-bold px-8 py-5 rounded-xl shadow-[0_0_20px_rgba(140,198,63,0.4)] hover:shadow-[0_0_30px_rgba(140,198,63,0.6)] transition-all duration-300 transform hover:-translate-y-1 w-full sm:w-auto text-center flex items-center justify-center gap-3"
              >
                Start Online Application
                <span className="material-symbols-outlined transition-transform group-hover:translate-x-1">arrow_forward</span>
              </a>
              <p className="text-white/40 text-sm mt-2 flex items-center gap-2">
                <span className="material-symbols-outlined text-sm">lock</span>
                256-bit encrypted secure application
              </p>
            </div>
            
            <div className="mt-16 grid grid-cols-2 gap-8 border-t border-white/10 pt-8 w-full">
              <div>
                <div className="text-3xl font-black text-white mb-1">98%</div>
                <div className="text-sm text-gray-400">Approval Rate</div>
              </div>
              <div>
                <div className="text-3xl font-black text-white mb-1">4h</div>
                <div className="text-sm text-gray-400">Avg. Processing Time</div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Schedule Call (Light) */}
        <div className="lg:w-1/2 bg-white dark:bg-[#2c241b] p-8 sm:p-12 lg:p-20 flex flex-col justify-center border-l border-gray-100 dark:border-white/5 relative z-10">
          <div className="max-w-xl mx-auto lg:mx-0 w-full">
            <h2 className="text-3xl sm:text-4xl font-black text-[#1c140d] dark:text-white mb-4">
              Need to talk to a human?
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 mb-10">
              Complex situation? Looking for a custom structured deal? Schedule a video call with a dedicated funding specialist.
            </p>
            
            {/* Cal.com Trigger Card */}
            <div className="w-full bg-white dark:bg-[#1a140e] rounded-xl shadow-xl border border-gray-200 dark:border-white/10 overflow-hidden">
              <div className="p-4 border-b border-gray-100 dark:border-white/5 flex items-center justify-between bg-gray-50 dark:bg-white/5">
                <div className="flex items-center gap-3">
                  <div className="size-8 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold">FS</div>
                  <div>
                    <p className="text-xs font-bold text-gray-900 dark:text-white">Funding Specialist</p>
                    <p className="text-[10px] text-gray-500">15 Min Discovery Call</p>
                  </div>
                </div>
                <span className="material-symbols-outlined text-gray-400">videocam</span>
              </div>
              
              <div className="p-8 flex flex-col items-center justify-center text-center gap-6">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                  <span className="material-symbols-outlined text-3xl">calendar_clock</span>
                </div>
                <div>
                  <h4 className="text-lg font-bold text-[#1c140d] dark:text-white mb-2">Book a time that works for you</h4>
                  <p className="text-sm text-gray-500 dark:text-gray-400 max-w-xs mx-auto">
                    Select a slot on our calendar to discuss your specific funding needs.
                  </p>
                </div>
                <button
                  data-cal-link="info-mca-ez-oysyy0/business-financing-consultation"
                  data-cal-namespace="business-financing-consultation"
                  data-cal-config='{"layout":"month_view"}'
                  className="w-full bg-primary hover:bg-primary-hover text-[#1c140d] font-bold py-3 px-6 rounded-lg transition-colors flex items-center justify-center gap-2"
                >
                  <span className="material-symbols-outlined">calendar_month</span>
                  Schedule Discovery Call
                </button>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="py-24 bg-slate-50 dark:bg-slate-900 border-b border-gray-100 dark:border-gray-800 relative z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            
            {/* Text Side */}
            <div className="lg:sticky lg:top-24">
              <span className="text-primary font-bold tracking-wider uppercase text-sm mb-2 block">Contact Us</span>
              <h2 className="text-4xl md:text-5xl font-black text-[#1c140d] dark:text-white mb-6 leading-tight">Send Us a Message</h2>
              <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed mb-8">
                Whether you have a specific question, want to explore an opportunity, or are ready to start your journey, we’re here to help. The best way to begin is by telling us a little about what you’re looking for. Fill out the form below, and a member of our expert team will get back to you shortly.
              </p>
              <div className="hidden lg:block relative rounded-2xl overflow-hidden shadow-2xl mt-8 aspect-[4/3]">
                <img 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBThPk0GD-3HX6mXcOkJqIr7zyTE8shL-N8SbgCh5kscVfOHmS13yjeNFK0PP1V7eflNYKRUZwtcUtVzAIHjzPUKbG3ahSMl13kAJbWPhw1jWRQzVDmPxUtwNApxXgmKShu0uuMb_ltifBdLUeulXJMW-cA1J57yzY-TLWCipWBm5PtTbiCTnfhakd67INMPyVQd_IOg77bHwN_Fbpn7k55IQqXXG6Ex2mAMGubJJJXQws-CnkcgXWO8M4xtPjAWo945G-ax0-Y89M" 
                  alt="Customer Support Representative" 
                  className="object-cover w-full h-full transform hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                <div className="absolute bottom-6 left-6 text-white">
                  <p className="font-bold text-lg">Expert Support</p>
                  <p className="text-sm opacity-90">Real humans, ready to help.</p>
                </div>
              </div>
            </div>

            {/* Form Side */}
            <div className="bg-white dark:bg-[#1e293b] p-8 md:p-10 rounded-3xl shadow-2xl border border-gray-100 dark:border-gray-700 relative z-30">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* First Name */}
                  <div>
                    <label htmlFor="firstName" className="block text-sm font-bold text-gray-700 dark:text-gray-200 mb-2">First Name <span className="text-red-500">*</span></label>
                    <input 
                      type="text" 
                      id="firstName" 
                      name="firstName" 
                      required
                      value={formData.firstName}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-lg bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-600 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all dark:text-white dark:placeholder-gray-500"
                      placeholder="First Name"
                    />
                  </div>
                  {/* Last Name */}
                  <div>
                    <label htmlFor="lastName" className="block text-sm font-bold text-gray-700 dark:text-gray-200 mb-2">Last Name <span className="text-red-500">*</span></label>
                    <input 
                      type="text" 
                      id="lastName" 
                      name="lastName" 
                      required
                      value={formData.lastName}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-lg bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-600 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all dark:text-white dark:placeholder-gray-500"
                      placeholder="Last Name"
                    />
                  </div>
                </div>

                {/* Email */}
                <div>
                  <label htmlFor="email" className="block text-sm font-bold text-gray-700 dark:text-gray-200 mb-2">Email <span className="text-red-500">*</span></label>
                  <input 
                    type="email" 
                    id="email" 
                    name="email" 
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-600 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all dark:text-white dark:placeholder-gray-500"
                    placeholder="you@email.com"
                  />
                </div>

                {/* Phone */}
                <div>
                  <label htmlFor="phone" className="block text-sm font-bold text-gray-700 dark:text-gray-200 mb-2">Phone <span className="text-red-500">*</span></label>
                  <input 
                    type="tel" 
                    id="phone" 
                    name="phone" 
                    required
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-600 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all dark:text-white dark:placeholder-gray-500"
                    placeholder="(555) 000-0000"
                  />
                </div>

                {/* Interest */}
                <div>
                  <label htmlFor="interest" className="block text-sm font-bold text-gray-700 dark:text-gray-200 mb-2">I'm interested in... <span className="text-red-500">*</span></label>
                  <div className="relative">
                    <select 
                      id="interest" 
                      name="interest" 
                      required
                      value={formData.interest}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-lg bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-600 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all dark:text-white appearance-none cursor-pointer"
                    >
                      <option value="MCA Business Funding">MCA Business Funding</option>
                      <option value="Franchise Opportunities">Franchise Opportunities</option>
                      <option value="Partnership Opportunities">Partnership Opportunities</option>
                      <option value="General Inquiry">General Inquiry</option>
                    </select>
                    <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-gray-500">
                      <span className="material-symbols-outlined text-sm">expand_more</span>
                    </div>
                  </div>
                </div>

                {/* Message */}
                <div>
                  <label htmlFor="message" className="block text-sm font-bold text-gray-700 dark:text-gray-200 mb-2">Message <span className="text-red-500">*</span></label>
                  <textarea 
                    id="message" 
                    name="message" 
                    required
                    rows={4}
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-600 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all dark:text-white resize-none dark:placeholder-gray-500"
                    placeholder="How can we help you?"
                  ></textarea>
                </div>

                {/* Consent Checkbox */}
                <div className="flex items-start gap-3 p-4 bg-gray-50 dark:bg-black/20 rounded-lg border border-gray-100 dark:border-gray-700">
                  <div className="flex h-6 items-center">
                    <input 
                      id="consent" 
                      name="consent" 
                      type="checkbox" 
                      required
                      checked={formData.consent}
                      onChange={handleChange}
                      className="h-5 w-5 rounded border-gray-300 text-primary focus:ring-primary cursor-pointer"
                    />
                  </div>
                  <div className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed">
                    <label htmlFor="consent" className="cursor-pointer">
                      By checking this box, I provide my express written consent to receive communications from <strong>MCA EZ</strong> via SMS, WhatsApp, email, and phone calls regarding my inquiry and other offers. Message & data rates may apply. Reply STOP to opt-out.
                    </label>
                  </div>
                </div>

                {/* Submit Button */}
                <button 
                  type="submit" 
                  className="w-full bg-primary hover:bg-primary-hover text-[#1c140d] font-bold text-lg py-4 rounded-lg shadow-lg shadow-primary/20 transition-all transform hover:-translate-y-1 active:translate-y-0"
                >
                  SEND MY REQUEST
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Info & FAQ Section */}
      <section className="py-24 bg-white dark:bg-[#1a140e] border-t border-gray-100 dark:border-white/5 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">
            
            {/* Contact Details */}
            <div className="lg:col-span-5 space-y-8">
              <div>
                <h3 className="text-2xl font-bold text-[#1c140d] dark:text-white mb-6">Get in touch</h3>
                <p className="text-gray-500 dark:text-gray-400 mb-8 leading-relaxed">
                  Our support team is available Monday through Friday, 9am to 6pm EST. For urgent funding requests, please use the online application for fastest service.
                </p>
              </div>
              
              <div className="flex items-start gap-4 p-6 bg-[#f6f8f6] dark:bg-[#251e18] rounded-xl border border-transparent hover:border-primary/20 transition-colors">
                <div className="bg-white dark:bg-black p-3 rounded-lg text-primary shadow-sm shrink-0">
                  <span className="material-symbols-outlined">location_on</span>
                </div>
                <div>
                  <h4 className="font-bold text-[#1c140d] dark:text-white mb-1">Corporate Headquarters</h4>
                  <address className="not-italic text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                    8735 Dunwoody Place, Suite 6<br/>
                    Atlanta, GA 30350<br/>
                    United States
                  </address>
                </div>
              </div>
              
              <div className="flex items-start gap-4 p-6 bg-[#f6f8f6] dark:bg-[#251e18] rounded-xl border border-transparent hover:border-primary/20 transition-colors">
                <div className="bg-white dark:bg-black p-3 rounded-lg text-primary shadow-sm shrink-0">
                  <span className="material-symbols-outlined">mail</span>
                </div>
                <div>
                  <h4 className="font-bold text-[#1c140d] dark:text-white mb-1">Email Support</h4>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">For general inquiries and partnership opportunities.</p>
                  <a className="text-primary font-medium hover:underline" href="mailto:info@mcaez.com">info@mcaez.com</a>
                </div>
              </div>
            </div>

            {/* FAQs */}
            <div className="lg:col-span-7">
              <h3 className="text-2xl font-bold text-[#1c140d] dark:text-white mb-6">Frequently Asked Questions</h3>
              <div className="space-y-4">
                <details className="group bg-[#f6f8f6] dark:bg-[#251e18] rounded-xl overflow-hidden transition-all duration-300 open:bg-white open:shadow-lg dark:open:bg-[#2c241b] border border-transparent open:border-gray-100 dark:open:border-white/5">
                  <summary className="flex items-center justify-between p-6 cursor-pointer select-none list-none">
                    <span className="font-bold text-[#1c140d] dark:text-white group-hover:text-primary transition-colors">What documents do I need to apply?</span>
                    <span className="material-symbols-outlined transform transition-transform group-open:rotate-180 text-gray-400">expand_more</span>
                  </summary>
                  <div className="px-6 pb-6 pt-0 text-gray-600 dark:text-gray-400 leading-relaxed text-sm">
                    We keep it simple. For the initial application, we only require your last 3 months of business bank statements. No tax returns or P&L statements are needed for approvals under $150k.
                  </div>
                </details>
                
                <details className="group bg-[#f6f8f6] dark:bg-[#251e18] rounded-xl overflow-hidden transition-all duration-300 open:bg-white open:shadow-lg dark:open:bg-[#2c241b] border border-transparent open:border-gray-100 dark:open:border-white/5">
                  <summary className="flex items-center justify-between p-6 cursor-pointer select-none list-none">
                    <span className="font-bold text-[#1c140d] dark:text-white group-hover:text-primary transition-colors">Does applying affect my credit score?</span>
                    <span className="material-symbols-outlined transform transition-transform group-open:rotate-180 text-gray-400">expand_more</span>
                  </summary>
                  <div className="px-6 pb-6 pt-0 text-gray-600 dark:text-gray-400 leading-relaxed text-sm">
                    No. We perform a soft credit pull during the application process, which does not impact your personal credit score. A hard inquiry is only performed once you accept an offer and funds are being released.
                  </div>
                </details>
                
                <details className="group bg-[#f6f8f6] dark:bg-[#251e18] rounded-xl overflow-hidden transition-all duration-300 open:bg-white open:shadow-lg dark:open:bg-[#2c241b] border border-transparent open:border-gray-100 dark:open:border-white/5">
                  <summary className="flex items-center justify-between p-6 cursor-pointer select-none list-none">
                    <span className="font-bold text-[#1c140d] dark:text-white group-hover:text-primary transition-colors">How quickly can I get funded?</span>
                    <span className="material-symbols-outlined transform transition-transform group-open:rotate-180 text-gray-400">expand_more</span>
                  </summary>
                  <div className="px-6 pb-6 pt-0 text-gray-600 dark:text-gray-400 leading-relaxed text-sm">
                    Speed is our priority. Most applicants receive a decision within 4 hours during business days. Once approved and documents are signed, funds are typically wired to your account the same or next business day.
                  </div>
                </details>
                
                <details className="group bg-[#f6f8f6] dark:bg-[#251e18] rounded-xl overflow-hidden transition-all duration-300 open:bg-white open:shadow-lg dark:open:bg-[#2c241b] border border-transparent open:border-gray-100 dark:open:border-white/5">
                  <summary className="flex items-center justify-between p-6 cursor-pointer select-none list-none">
                    <span className="font-bold text-[#1c140d] dark:text-white group-hover:text-primary transition-colors">Are there any restricted industries?</span>
                    <span className="material-symbols-outlined transform transition-transform group-open:rotate-180 text-gray-400">expand_more</span>
                  </summary>
                  <div className="px-6 pb-6 pt-0 text-gray-600 dark:text-gray-400 leading-relaxed text-sm">
                    We fund a wide variety of industries including restaurants, retail, healthcare, and construction. We generally do not fund adult entertainment, gambling, or non-profit organizations. Contact support if you are unsure about your eligibility.
                  </div>
                </details>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;