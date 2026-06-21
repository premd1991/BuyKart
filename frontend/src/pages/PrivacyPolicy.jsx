import React from 'react';

const PrivacyPolicy = () => {
    return (
        <div className="max-w-4xl mx-auto px-4 py-16">
            <h1 className="text-3xl font-bold text-gray-900 mb-8 border-b pb-4 uppercase tracking-widest">Privacy Policy</h1>
            
            <div className="space-y-8 text-gray-600 leading-relaxed">
                <section>
                    <h2 className="text-xl font-bold text-gray-800 mb-4 uppercase">1. Information Collection</h2>
                    <p>We collect information from you when you register on our site, place an order, subscribe to our newsletter or respond to a survey. When ordering or registering on our site, as appropriate, you may be asked to enter your: name, e-mail address, mailing address or phone number.</p>
                </section>

                <section>
                    <h2 className="text-xl font-bold text-gray-800 mb-4 uppercase">2. Use of Information</h2>
                    <p>Any of the information we collect from you may be used in one of the following ways:</p>
                    <ul className="list-disc pl-6 mt-2 space-y-2">
                        <li>To personalize your experience</li>
                        <li>To improve our website</li>
                        <li>To improve customer service</li>
                        <li>To process transactions</li>
                        <li>To send periodic emails</li>
                    </ul>
                </section>

                <section>
                    <h2 className="text-xl font-bold text-gray-800 mb-4 uppercase">3. Information Protection</h2>
                    <p>We implement a variety of security measures to maintain the safety of your personal information when you place an order or enter, submit, or access your personal information. We offer the use of a secure server. All supplied sensitive/credit information is transmitted via Secure Socket Layer (SSL) technology.</p>
                </section>

                <section>
                    <h2 className="text-xl font-bold text-gray-800 mb-4 uppercase">4. Disclosure to Third Parties</h2>
                    <p>We do not sell, trade, or otherwise transfer to outside parties your personally identifiable information. This does not include trusted third parties who assist us in operating our website, conducting our business, or servicing you, so long as those parties agree to keep this information confidential.</p>
                </section>
            </div>
        </div>
    );
};

export default PrivacyPolicy;
