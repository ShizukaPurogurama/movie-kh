import { useState } from 'react';
import { Link } from 'react-router-dom';

export const DonationPage = () => {
  const [selectedAmount, setSelectedAmount] = useState<number>(5);
  const amounts = [5, 10, 25, 50, 100];

  return (
    <div className="main-container py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Support Us</h1>
        <nav className="text-sm text-gray-400">
          <Link to="/" className="hover:text-donghua-blue">Home</Link>
          <span className="mx-2">/</span>
          <span className="text-gray-900 dark:text-white">Donate</span>
        </nav>
      </div>

      {/* Main content */}
      <div className="max-w-4xl mx-auto">
        {/* Description */}
        <div className="bg-slate-100 dark:bg-[#1a1a2e] rounded-lg p-6 mb-8">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">Support Our Anime Community!</h2>
          <p className="text-gray-600 dark:text-gray-300 mb-6">
            We know ads aren't everyone's favorite, and we feel the same way. But maintaining this site requires time and money. 
            If you enjoy what we offer, your support would mean a lot to us!
          </p>
          
          {/* Amount Selection */}
          <div className="mb-6">
            <h3 className="text-gray-900 dark:text-white font-medium mb-3">Select Amount</h3>
            <div className="flex flex-wrap gap-3">
              {amounts.map((amount) => (
                <button
                  key={amount}
                  onClick={() => setSelectedAmount(amount)}
                  className={`px-6 py-2 rounded-lg transition-colors duration-200 ${
                    selectedAmount === amount
                      ? 'bg-donghua-blue text-white'
                      : 'bg-gray-100 dark:bg-[#13131f] text-gray-500 dark:text-gray-400 hover:bg-slate-200 dark:hover:bg-[#2f2f4c] hover:text-gray-900 dark:hover:text-white'
                  }`}
                >
                  ${amount}
                </button>
              ))}
              <button
                onClick={() => setSelectedAmount(0)}
                className={`px-6 py-2 rounded-lg transition-colors duration-200 ${
                  selectedAmount === 0
                    ? 'bg-donghua-blue text-white'
                    : 'bg-gray-100 dark:bg-[#13131f] text-gray-500 dark:text-gray-400 hover:bg-slate-200 dark:hover:bg-[#2f2f4c] hover:text-gray-900 dark:hover:text-white'
                }`}
              >
                Custom
              </button>
            </div>
          </div>

          <div className="flex flex-wrap gap-4 text-sm text-gray-600 dark:text-gray-300">
            <div className="flex items-center">
              <svg className="w-5 h-5 text-green-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
              </svg>
              <span>Fast servers</span>
            </div>
            <div className="flex items-center">
              <svg className="w-5 h-5 text-green-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
              </svg>
              <span>HD quality</span>
            </div>
            <div className="flex items-center">
              <svg className="w-5 h-5 text-green-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
              </svg>
              <span>Ad-free experience</span>
            </div>
          </div>
        </div>

        {/* Payment methods grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* PayPal */}
          <div className="bg-slate-100 dark:bg-[#1a1a2e] rounded-lg p-6">
            <div className="flex items-center mb-4">
              <svg className="w-8 h-8 text-[#00457C] mr-3" viewBox="0 0 384 512">
                <path fill="currentColor" d="M111.4 295.9c-3.5 19.2-17.4 108.7-21.5 134-.3 1.8-1 2.5-3 2.5H12.3c-7.6 0-13.1-6.6-12.1-13.9L58.8 46.6c1.5-9.6 10.1-16.9 20-16.9 152.3 0 165.1-3.7 204 11.4 60.1 23.3 65.6 79.5 44 140.3-21.5 62.6-72.5 89.5-140.1 90.3-43.4.7-69.5-7-75.3 24.2zM357.1 152c-1.8-1.3-2.5-1.8-3 1.3-2 11.4-5.1 22.5-8.8 33.6-39.9 113.8-150.5 103.9-204.5 103.9-6.1 0-10.1 3.3-10.9 9.4-22.6 140.4-27.1 169.7-27.1 169.7-1 7.1 3.5 12.9 10.6 12.9h63.5c8.6 0 15.7-6.3 17.4-14.9.7-5.4-1.1 6.1 14.4-91.3 4.6-22 14.3-19.7 29.3-19.7 71 0 126.4-28.8 142.9-112.3 6.5-34.8 4.6-71.4-23.8-92.6z"/>
              </svg>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">PayPal</h3>
            </div>
            <p className="text-gray-500 dark:text-gray-400 text-sm mb-4">Quick and secure payment through PayPal</p>
            <a 
              href="https://www.paypal.com/donate/?hosted_button_id=YOUR_BUTTON_ID" 
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full bg-[#00457C] hover:bg-[#00457C]/80 text-white text-center py-3 rounded-lg transition-colors duration-200"
            >
              Donate ${selectedAmount} with PayPal
            </a>
          </div>

          {/* UPI */}
          <div className="bg-slate-100 dark:bg-[#1a1a2e] rounded-lg p-6">
            <div className="flex items-center mb-4">
              <svg className="w-8 h-8 text-[#6c3] mr-3" viewBox="0 0 24 24">
                <path fill="currentColor" d="M12 0L1.5 6v12L12 24l10.5-6V6L12 0zm-1.4 16.7h-.8c-1.1 0-2-.9-2-2V14h1.5v.7c0 .3.2.5.5.5h.8c.3 0 .5-.2.5-.5v-1.4c0-.3-.2-.5-.5-.5h-2v-1.5h2c1.1 0 2 .9 2 2v1.4c0 1.1-.9 2-2 2zm5.4.3h-1.5v-5h-1.5V9.3h4.5v1.5h-1.5v5z"/>
              </svg>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">UPI</h3>
            </div>
            <p className="text-gray-500 dark:text-gray-400 text-sm mb-4">Direct payment through UPI</p>
            <div className="bg-gray-100 dark:bg-[#13131f] p-3 rounded mb-3">
              <p className="text-xs text-gray-400 mb-1">UPI ID</p>
              <p className="text-sm text-gray-900 dark:text-white break-all">your.upi@bank</p>
            </div>
            <div className="text-center">
              <img 
                src="/upi-qr.png" 
                alt="UPI QR Code"
                className="max-w-[200px] mx-auto rounded-lg"
              />
            </div>
          </div>

          {/* Crypto */}
          <div className="bg-slate-100 dark:bg-[#1a1a2e] rounded-lg p-6">
            <div className="flex items-center mb-4">
              <svg className="w-8 h-8 text-[#f7931a] mr-3" viewBox="0 0 24 24">
                <path fill="currentColor" d="M23.638 14.904c-1.602 6.43-8.113 10.34-14.542 8.736C2.67 22.05-1.244 15.525.362 9.105 1.962 2.67 8.475-1.243 14.9.358c6.43 1.605 10.342 8.115 8.738 14.548v-.002zm-6.35-4.613c.24-1.59-.974-2.45-2.64-3.03l.54-2.153-1.315-.33-.525 2.107c-.345-.087-.705-.167-1.064-.25l.526-2.127-1.32-.33-.54 2.165c-.285-.067-.565-.132-.84-.2l-1.815-.45-.35 1.407s.974.225.955.236c.535.136.63.486.615.766l-1.477 5.92c-.075.166-.24.406-.614.314.015.02-.96-.24-.96-.24l-.66 1.51 1.71.426.93.236-.54 2.19 1.32.327.54-2.17c.36.1.705.19 1.05.273l-.51 2.154 1.32.33.545-2.19c2.24.427 3.93.257 4.64-1.774.57-1.637-.03-2.58-1.217-3.196.854-.193 1.5-.76 1.68-1.93h.01zm-3.01 4.22c-.404 1.64-3.157.75-4.05.53l.72-2.9c.896.23 3.757.67 3.33 2.37zm.41-4.24c-.37 1.49-2.662.735-3.405.55l.654-2.64c.744.18 3.137.524 2.75 2.084v.006z"/>
              </svg>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Cryptocurrency</h3>
            </div>
            <p className="text-gray-500 dark:text-gray-400 text-sm mb-4">Support us with crypto</p>
            <div className="space-y-3">
              <div className="bg-gray-100 dark:bg-[#13131f] p-3 rounded">
                <p className="text-xs text-gray-400 mb-1">Bitcoin (BTC)</p>
                <p className="text-sm text-gray-900 dark:text-white break-all">YOUR_BTC_ADDRESS</p>
              </div>
              <div className="bg-gray-100 dark:bg-[#13131f] p-3 rounded">
                <p className="text-xs text-gray-400 mb-1">Ethereum (ETH)</p>
                <p className="text-sm text-gray-900 dark:text-white break-all">YOUR_ETH_ADDRESS</p>
              </div>
            </div>
          </div>

          {/* Bank Transfer */}
          <div className="bg-slate-100 dark:bg-[#1a1a2e] rounded-lg p-6">
            <div className="flex items-center mb-4">
              <svg className="w-8 h-8 text-gray-700 dark:text-white mr-3" viewBox="0 0 24 24">
                <path fill="currentColor" d="M4 10h3v7H4v-7zm6.5-7h3v14h-3V3zm13 0H20v14h3.5V3zM13 6h3v11h-3V6z"/>
              </svg>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Bank Transfer</h3>
            </div>
            <p className="text-gray-500 dark:text-gray-400 text-sm mb-4">Direct bank transfer details</p>
            <div className="space-y-3">
              <div className="bg-gray-100 dark:bg-[#13131f] p-3 rounded">
                <p className="text-xs text-gray-400 mb-1">Account Name</p>
                <p className="text-sm text-gray-900 dark:text-white">YOUR_ACCOUNT_NAME</p>
              </div>
              <div className="bg-gray-100 dark:bg-[#13131f] p-3 rounded">
                <p className="text-xs text-gray-400 mb-1">Account Number</p>
                <p className="text-sm text-gray-900 dark:text-white">YOUR_ACCOUNT_NUMBER</p>
              </div>
              <div className="bg-gray-100 dark:bg-[#13131f] p-3 rounded">
                <p className="text-xs text-gray-400 mb-1">Bank Name</p>
                <p className="text-sm text-gray-900 dark:text-white">YOUR_BANK_NAME</p>
              </div>
              <div className="bg-gray-100 dark:bg-[#13131f] p-3 rounded">
                <p className="text-xs text-gray-400 mb-1">SWIFT/IFSC</p>
                <p className="text-sm text-gray-900 dark:text-white">YOUR_SWIFT_CODE</p>
              </div>
            </div>
          </div>
        </div>

        {/* FAQ Section */}
        <div className="mt-12 bg-slate-100 dark:bg-[#1a1a2e] rounded-lg p-6">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">Frequently Asked Questions</h2>
          <div className="space-y-4">
            <div>
              <h3 className="text-gray-900 dark:text-white font-medium mb-2">How is the donation used?</h3>
              <p className="text-gray-500 dark:text-gray-400 text-sm">Your donations help cover server costs, development expenses, and maintenance of the platform to ensure high-quality streaming service.</p>
            </div>
            <div>
              <h3 className="text-gray-900 dark:text-white font-medium mb-2">Is my payment information secure?</h3>
              <p className="text-gray-500 dark:text-gray-400 text-sm">Yes, all payments are processed through secure, trusted payment providers. We never store your payment information.</p>
            </div>
            <div>
              <h3 className="text-gray-900 dark:text-white font-medium mb-2">Do I get any perks for donating?</h3>
              <p className="text-gray-500 dark:text-gray-400 text-sm">While donations are purely voluntary, we're working on implementing special badges and features for our supporters in the future.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}; 