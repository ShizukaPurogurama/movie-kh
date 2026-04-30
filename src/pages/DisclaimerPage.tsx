import { siteConfig } from '../config/site';
import { Link } from 'react-router-dom';

export const DisclaimerPage = () => {
  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Disclaimer</h1>
        <nav className="text-sm text-gray-400">
          <Link to="/" className="hover:text-brand-blue">Home</Link>
          <span className="mx-2">/</span>
          <span className="text-gray-900 dark:text-white">Disclaimer</span>
        </nav>
      </div>

      {/* Main content */}
      <div className="max-w-4xl mx-auto">
        <div className="bg-slate-100 dark:bg-[#1a1a2e] rounded-lg p-6 mb-8">
          <div className="prose prose-invert max-w-none">
            <p className="text-gray-600 dark:text-gray-300 mb-6">
              Last updated: {new Date().toLocaleDateString()}
            </p>

            <section className="mb-8">
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">1. Website Disclaimer</h2>
              <p className="text-gray-600 dark:text-gray-300">
                The information provided on {siteConfig.name} is for general informational and entertainment purposes only. All content on this website is provided in good faith, however, we make no representation or warranty of any kind, express or implied, regarding the accuracy, adequacy, validity, reliability, availability, or completeness of any information on the website.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">2. External Links Disclaimer</h2>
              <p className="text-gray-600 dark:text-gray-300">
                The website may contain links to external websites that are not provided or maintained by us. We do not guarantee the accuracy, relevance, timeliness, or completeness of any information on these external websites. The inclusion of any links does not necessarily imply a recommendation or endorsement of the views expressed within them.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">3. Fair Use Disclaimer</h2>
              <p className="text-gray-600 dark:text-gray-300">
                This website may use copyrighted material which has not always been specifically authorized by the copyright owner. We are making such material available for criticism, comment, news reporting, teaching, scholarship, or research. We believe this constitutes a "fair use" of any such copyrighted material as provided for in section 107 of the US Copyright Law.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">4. No Responsibility Disclaimer</h2>
              <p className="text-gray-600 dark:text-gray-300">
                The information on the website is provided with the understanding that we are not herein engaged in rendering legal, accounting, tax, or other professional advice and services. As such, it should not be used as a substitute for consultation with professional accounting, tax, legal, or other competent advisers.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">5. "Use at Your Own Risk" Disclaimer</h2>
              <p className="text-gray-600 dark:text-gray-300">
                All information on this website is provided "as is," with no guarantee of completeness, accuracy, timeliness, or of the results obtained from the use of this information, and without warranty of any kind, express or implied. In no event will {siteConfig.name}, or its partners, employees, or agents, be liable to you or anyone else for any decision made or action taken in reliance on the information on this website.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">6. Content and Fan Translations</h2>
              <p className="text-gray-600 dark:text-gray-300">
                The translations, subtitles, and other content provided on this website are created by fans for fans. We do not claim ownership of the original content. All rights belong to their respective owners. If you are a copyright holder and believe your content has been used unfairly, please contact us for its removal.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">7. Errors and Omissions Disclaimer</h2>
              <p className="text-gray-600 dark:text-gray-300">
                While we have made every attempt to ensure that the information contained on this website is correct and reliable, {siteConfig.name} is not responsible for any errors or omissions, or for the results obtained from the use of this information. All information on this website is provided "as is," with no guarantee of completeness, accuracy, timeliness, or of the results obtained from the use of this information.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">8. Views Expressed Disclaimer</h2>
              <p className="text-gray-600 dark:text-gray-300">
                The views and opinions expressed in user comments, forum posts, and other user-generated content on this website are solely those of their respective contributors and do not necessarily reflect the official policy or position of {siteConfig.name}. Any content provided by our users is of their opinion and is not intended to malign any religion, ethnic group, club, organization, company, individual, or anyone or anything.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">9. Contact Us</h2>
              <p className="text-gray-600 dark:text-gray-300">
                If you have any questions about this Disclaimer, please contact us at{' '}
                <a href="mailto:support@{siteConfig.name}.in" className="text-brand-blue hover:underline">
                  support@{siteConfig.name}.in
                </a>
              </p>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}; 
