import { siteConfig } from '../config/site';
import { Link } from 'react-router-dom';

export const DMCAPage = () => {
  return (
    <div className="main-container py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">DMCA Policy</h1>
        <nav className="text-sm text-gray-400">
          <Link to="/" className="hover:text-brand-blue">Home</Link>
          <span className="mx-2">/</span>
          <span className="text-gray-900 dark:text-white">DMCA Policy</span>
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
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">DMCA Notice & Takedown Policy</h2>
              <p className="text-gray-600 dark:text-gray-300">
                {siteConfig.name} respects the intellectual property rights of others and expects its users to do the same. In accordance with the Digital Millennium Copyright Act of 1998, the text of which may be found on the U.S. Copyright Office website at http://www.copyright.gov/legislation/dmca.pdf, {siteConfig.name} will respond expeditiously to claims of copyright infringement committed using the {siteConfig.name} website that are reported to our Designated Copyright Agent identified in the sample notice below.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">2. How to File a DMCA Notice</h2>
              <p className="text-gray-600 dark:text-gray-300 mb-4">
                If you believe that your copyrighted work has been copied in a way that constitutes copyright infringement and is accessible on our website, please send a written notification to our designated copyright agent containing the following information:
              </p>
              <ul className="list-decimal list-inside text-gray-600 dark:text-gray-300 space-y-2">
                <li>A physical or electronic signature of the copyright owner or a person authorized to act on their behalf</li>
                <li>Identification of the copyrighted work claimed to have been infringed</li>
                <li>Identification of the material that is claimed to be infringing and where it is located on our website</li>
                <li>Your contact information, including address, telephone number, and email address</li>
                <li>A statement that you have a good faith belief that use of the material is not authorized by the copyright owner</li>
                <li>A statement that the information in your notice is accurate and that you are the copyright owner or authorized to act on the copyright owner's behalf</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">3. DMCA Counter-Notice</h2>
              <p className="text-gray-600 dark:text-gray-300 mb-4">
                If you believe your content was wrongly removed due to a mistake or misidentification, you may submit a counter-notice containing the following information:
              </p>
              <ul className="list-decimal list-inside text-gray-600 dark:text-gray-300 space-y-2">
                <li>Your physical or electronic signature</li>
                <li>Identification of the material that has been removed and where it appeared before removal</li>
                <li>A statement under penalty of perjury that you have a good faith belief that the material was removed by mistake or misidentification</li>
                <li>Your contact information, including address, telephone number, and email address</li>
                <li>A statement that you consent to the jurisdiction of the federal court in your area and that you will accept service of process from the person who filed the original DMCA notice</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">4. Filing Procedures</h2>
              <p className="text-gray-600 dark:text-gray-300">
                DMCA notices and counter-notices can be sent to our designated copyright agent at:
              </p>
              <div className="bg-gray-100 dark:bg-[#13131f] rounded-lg p-4 mt-4 text-gray-600 dark:text-gray-300">
                <p>Copyright Agent - {siteConfig.name}</p>
                <p>Email: dmca@{siteConfig.name}.in</p>
              </div>
            </section>

            <section className="mb-8">
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">5. Notice and Takedown Procedure</h2>
              <p className="text-gray-600 dark:text-gray-300 mb-4">
                Upon receiving a valid DMCA notice, we will:
              </p>
              <ul className="list-disc list-inside text-gray-600 dark:text-gray-300 space-y-2">
                <li>Remove or disable access to the infringing material</li>
                <li>Notify the content provider of the removal</li>
                <li>Provide them with a copy of the DMCA notice</li>
                <li>Provide information about submitting a counter-notice</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">6. Repeat Infringers</h2>
              <p className="text-gray-600 dark:text-gray-300">
                We maintain a policy of terminating the accounts of users who are repeat infringers of copyright. A user who has uploaded or posted content that is subject to three (3) or more valid DMCA notices will have their account terminated.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">7. Modifications to Policy</h2>
              <p className="text-gray-600 dark:text-gray-300">
                {siteConfig.name} reserves the right to modify this DMCA Policy at any time. We will notify users of any changes by updating the "Last Updated" date at the top of this page. Continued use of our website following any changes indicates acceptance of those changes.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">Contact Information</h2>
              <p className="text-gray-600 dark:text-gray-300">
                DMCA Notice should be sent to our designated agent at:{' '}
                <a href="mailto:dmca@{siteConfig.name}.in" className="text-brand-blue hover:underline">
                  dmca@{siteConfig.name}.in
                </a>
              </p>
              <p className="text-gray-600 dark:text-gray-300 mt-4">
                For general inquiries, please contact us at:{' '}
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
