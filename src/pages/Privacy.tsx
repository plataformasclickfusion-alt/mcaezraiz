import React from 'react';
import { Link } from 'react-router-dom';

const Privacy: React.FC = () => {
  return (
    <div className="flex flex-col min-h-screen bg-background-light dark:bg-background-dark">
      {/* Page Header */}
      <div className="bg-white dark:bg-[#0f172a] border-b border-gray-200 dark:border-gray-800 pt-12 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="flex items-center gap-2 mb-4 text-sm font-medium text-gray-500 dark:text-gray-400">
              <span className="hover:text-primary cursor-pointer">Legal</span>
              <span className="text-gray-300 dark:text-gray-700">/</span>
              <span className="text-slate-900 dark:text-gray-200">Privacy Policy</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-black tracking-tight text-slate-900 dark:text-white mb-4">Privacy Policy</h1>
            <div className="flex items-center gap-2 text-gray-500 dark:text-gray-400 text-base">
              <span className="material-symbols-outlined text-[20px]">schedule</span>
              <p>Last Updated: March 21, 2025</p>
            </div>
          </div>
        </div>
      </div>

      {/* Content Area with Sidebar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col lg:flex-row gap-12">
          {/* Sticky Sidebar Navigation */}
          <aside className="w-full lg:w-64 flex-shrink-0">
            <div className="sticky top-24">
              <h5 className="text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-wider mb-4 pl-3">Contents</h5>
              <nav className="flex flex-col space-y-1">
                <a className="block pl-3 py-2 border-l-2 border-primary text-sm font-semibold text-primary bg-primary/5 rounded-r-md" href="#introduction">
                  Introduction
                </a>
                <a className="block pl-3 py-2 border-l-2 border-transparent text-sm font-medium text-gray-600 hover:text-slate-900 hover:border-gray-300 dark:text-gray-400 dark:hover:text-gray-200 transition-colors" href="#data-collection">
                  Data Collection
                </a>
                <a className="block pl-3 py-2 border-l-2 border-transparent text-sm font-medium text-gray-600 hover:text-slate-900 hover:border-gray-300 dark:text-gray-400 dark:hover:text-gray-200 transition-colors" href="#how-we-use-data">
                  How We Use Data
                </a>
                <a className="block pl-3 py-2 border-l-2 border-transparent text-sm font-medium text-gray-600 hover:text-slate-900 hover:border-gray-300 dark:text-gray-400 dark:hover:text-gray-200 transition-colors" href="#cookies">
                  Cookies & Tracking
                </a>
                <a className="block pl-3 py-2 border-l-2 border-transparent text-sm font-medium text-gray-600 hover:text-slate-900 hover:border-gray-300 dark:text-gray-400 dark:hover:text-gray-200 transition-colors" href="#sharing">
                  Information Sharing
                </a>
                 <a className="block pl-3 py-2 border-l-2 border-transparent text-sm font-medium text-gray-600 hover:text-slate-900 hover:border-gray-300 dark:text-gray-400 dark:hover:text-gray-200 transition-colors" href="#security">
                  Data Security
                </a>
                <a className="block pl-3 py-2 border-l-2 border-transparent text-sm font-medium text-gray-600 hover:text-slate-900 hover:border-gray-300 dark:text-gray-400 dark:hover:text-gray-200 transition-colors" href="#your-rights">
                  Your Rights
                </a>
                <a className="block pl-3 py-2 border-l-2 border-transparent text-sm font-medium text-gray-600 hover:text-slate-900 hover:border-gray-300 dark:text-gray-400 dark:hover:text-gray-200 transition-colors" href="#contact">
                  Contact Us
                </a>
              </nav>
              <div className="mt-8 p-4 bg-gray-50 dark:bg-gray-800 rounded-xl border border-gray-100 dark:border-gray-700">
                <p className="text-sm font-medium text-slate-900 dark:text-white mb-2">Need help?</p>
                <p className="text-xs text-gray-600 dark:text-gray-400 mb-3">
                  If you have questions about our privacy practices, please contact our support team.
                </p>
                <Link to="/contact" className="text-xs font-semibold text-primary hover:text-primary-hover flex items-center gap-1">
                  Contact Support 
                  <span className="material-symbols-outlined text-[14px]">arrow_forward</span>
                </Link>
              </div>
            </div>
          </aside>

          {/* Document Content */}
          <article className="flex-1 max-w-3xl prose prose-slate dark:prose-invert prose-headings:font-bold prose-a:text-primary">
            <section className="mb-12 scroll-mt-24" id="introduction">
              <p className="lead text-xl text-gray-600 dark:text-gray-300 mb-6">
                MCA EZ ("we," "us," or "our") is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website and use our services (collectively, the "Site"). Please read this privacy policy carefully. If you do not agree with the terms of this privacy policy, please do not access the site.
              </p>
              <p className="text-gray-600 dark:text-gray-300">
                When you use our services, you’re trusting us with your information. We understand this is a big responsibility and work hard to protect your information and put you in control. This Privacy Policy is meant to help you understand what information we collect, why we collect it, and how you can update, manage, export, and delete your information.
              </p>
            </section>
            
            <hr className="border-gray-200 dark:border-gray-700 my-8"/>
            
            <section className="mb-12 scroll-mt-24" id="data-collection">
              <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
                <span className="material-symbols-outlined text-primary">dataset</span>
                Data Collection
              </h2>
              <p className="text-gray-600 dark:text-gray-300 mb-4">
                We may collect information about you in a variety of ways. The information we may collect on the Site includes:
              </p>
              <ul className="list-disc pl-5 space-y-2 text-gray-600 dark:text-gray-300 mb-4 marker:text-primary">
                <li><strong>Personal Data:</strong> Personally identifiable information, such as your name, email address, telephone number, and in some cases, information related to your business interests, financial capacity, and professional goals that you voluntarily give to us when you fill out a form, take our eligibility assessment, schedule a call, or otherwise contact us.</li>
                <li><strong>Derivative Data:</strong> Information our servers automatically collect when you access the Site, such as your IP address, browser type, operating system, and access times. This data is collected primarily through analytics services.</li>
                <li><strong>Financial Data:</strong> Includes business bank account details and payment card details required for processing funding applications.</li>
              </ul>
            </section>

            <section className="mb-12 scroll-mt-24" id="how-we-use-data">
              <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
                <span className="material-symbols-outlined text-primary">manage_search</span>
                How We Use Data
              </h2>
              <p className="text-gray-600 dark:text-gray-300 mb-4">
                Having accurate information about you permits us to provide you with a smooth, efficient, and customized experience. Specifically, we may use information collected about you via the Site to:
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                <div className="bg-white dark:bg-gray-800 p-4 rounded-lg border border-gray-200 dark:border-gray-700">
                  <h4 className="font-semibold text-slate-900 dark:text-white mb-2">Account Management</h4>
                  <p className="text-sm text-gray-500 dark:text-gray-400">Create and manage your profile in our Customer Relationship Management (CRM) system to track your funding progress.</p>
                </div>
                <div className="bg-white dark:bg-gray-800 p-4 rounded-lg border border-gray-200 dark:border-gray-700">
                  <h4 className="font-semibold text-slate-900 dark:text-white mb-2">Multi-Channel Communication</h4>
                  <p className="text-sm text-gray-500 dark:text-gray-400">Contact you regarding your interest in funding opportunities and respond to inquiries via email, phone, SMS, and WhatsApp (where express consent is provided).</p>
                </div>
                <div className="bg-white dark:bg-gray-800 p-4 rounded-lg border border-gray-200 dark:border-gray-700">
                  <h4 className="font-semibold text-slate-900 dark:text-white mb-2">Scheduling</h4>
                  <p className="text-sm text-gray-500 dark:text-gray-400">Schedule calls and appointments with our funding specialists via third-party services like Cal.com.</p>
                </div>
                <div className="bg-white dark:bg-gray-800 p-4 rounded-lg border border-gray-200 dark:border-gray-700">
                  <h4 className="font-semibold text-slate-900 dark:text-white mb-2">Security & Quality</h4>
                  <p className="text-sm text-gray-500 dark:text-gray-400">Prevent fraudulent activity and verify the quality of data using third-party verification services.</p>
                </div>
              </div>
            </section>

            <section className="mb-12 scroll-mt-24" id="cookies">
              <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
                <span className="material-symbols-outlined text-primary">cookie</span>
                Cookies & Tracking
              </h2>
              <p className="text-gray-600 dark:text-gray-300 mb-4">
                We may use cookies, web beacons, and other tracking technologies on the Site to help customize the Site and improve your experience. We use services like Google Analytics to monitor and analyze web traffic and user behavior.
              </p>
              <p className="text-gray-600 dark:text-gray-300">
                You can instruct your browser to refuse all cookies or to indicate when a cookie is being sent. However, if you do not accept cookies, you may not be able to use some portions of our Service.
              </p>
            </section>

            <section className="mb-12 scroll-mt-24" id="sharing">
              <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
                <span className="material-symbols-outlined text-primary">share</span>
                Information Sharing
              </h2>
              <p className="text-gray-600 dark:text-gray-300 mb-4">
                We may share information we have collected about you in certain situations. Your information may be disclosed as follows:
              </p>
              <ul className="list-disc pl-5 space-y-2 text-gray-600 dark:text-gray-300 marker:text-primary">
                <li><strong>Third-Party Service Providers:</strong> We may share your information with third parties that perform services for us or on our behalf, including CRM management, appointment scheduling, data validation, marketing automation, and communications (email, SMS, WhatsApp). We only share the minimum information necessary for them to perform their designated functions.</li>
                <li><strong>Legal Requirements:</strong> If we believe the release of information about you is necessary to respond to legal process, to investigate or remedy potential violations of our policies, or to protect the rights, property, and safety of others.</li>
                <li><strong>With Your Consent:</strong> We may share your information with your consent or at your direction, such as when you submit a funding application to be reviewed by our network of lending partners.</li>
              </ul>
            </section>

            <section className="mb-12 scroll-mt-24" id="security">
              <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
                <span className="material-symbols-outlined text-primary">security</span>
                Data Security
              </h2>
              <p className="text-gray-600 dark:text-gray-300 mb-4">
                We use administrative, technical, and physical security measures to help protect your personal information. While we have taken reasonable steps to secure the personal information you provide to us, please be aware that despite our efforts, no security measures are perfect or impenetrable, and no method of data transmission can be guaranteed against any interception or other type of misuse.
              </p>
            </section>

            <section className="mb-12 scroll-mt-24" id="your-rights">
              <div className="bg-primary/5 border border-primary/10 rounded-xl p-6">
                <h2 className="text-2xl font-bold text-primary mb-4 flex items-center gap-2">
                  <span className="material-symbols-outlined">gavel</span>
                  Your Rights
                </h2>
                <p className="text-gray-700 dark:text-gray-300 mb-4">
                  Depending on your location, you may have certain rights regarding the personal data we hold about you, such as the right to:
                </p>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <span className="material-symbols-outlined text-primary mt-0.5">check_circle</span>
                    <span className="text-gray-700 dark:text-gray-300"><strong>Access:</strong> Request a copy of the personal data we hold about you.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="material-symbols-outlined text-primary mt-0.5">check_circle</span>
                    <span className="text-gray-700 dark:text-gray-300"><strong>Correction:</strong> Request correction of any incomplete or inaccurate data we hold about you.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="material-symbols-outlined text-primary mt-0.5">check_circle</span>
                    <span className="text-gray-700 dark:text-gray-300"><strong>Erasure:</strong> Request us to delete or remove personal data where there is no good reason for us continuing to process it.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="material-symbols-outlined text-primary mt-0.5">check_circle</span>
                    <span className="text-gray-700 dark:text-gray-300"><strong>Objection:</strong> Object to the processing of your personal data where we are relying on a legitimate interest.</span>
                  </li>
                </ul>
              </div>
            </section>

            <section className="mb-12 scroll-mt-24" id="contact">
              <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
                <span className="material-symbols-outlined text-primary">mail</span>
                Contact Us
              </h2>
              <p className="text-gray-600 dark:text-gray-300 mb-6">
                If you have any questions about this Privacy Policy, please contact us:
              </p>
              <div className="flex flex-col sm:flex-row gap-6">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center flex-shrink-0">
                    <span className="material-symbols-outlined text-gray-600 dark:text-gray-400">email</span>
                  </div>
                  <div>
                    <h5 className="text-sm font-bold text-slate-900 dark:text-white">Email</h5>
                    <a href="mailto:privacy@mcaez.com" className="text-primary hover:underline">privacy@mcaez.com</a>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center flex-shrink-0">
                    <span className="material-symbols-outlined text-gray-600 dark:text-gray-400">location_on</span>
                  </div>
                  <div>
                    <h5 className="text-sm font-bold text-slate-900 dark:text-white">Headquarters</h5>
                    <p className="text-gray-600 dark:text-gray-400 text-sm">8735 Dunwoody Place, Suite 6<br/>Atlanta, GA 30350</p>
                  </div>
                </div>
              </div>
            </section>
          </article>
        </div>
      </div>
    </div>
  );
};

export default Privacy;