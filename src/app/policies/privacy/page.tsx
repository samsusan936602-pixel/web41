import { siteConfig } from '@/config/site';
import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'Privacy Policy', description: 'How we collect, use, and protect your personal information. CCPA compliant.' };

export default function PrivacyPolicy() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
      <h1 className="text-4xl font-bold mb-8">Privacy Policy</h1>
      <div className="prose prose-lg max-w-none text-[var(--color-text-secondary)] space-y-4">
        <p><strong>Effective Date:</strong> January 1, 2026</p>
        <p>{siteConfig.company.legalName} (&quot;we,&quot; &quot;us,&quot; or &quot;our&quot;) respects your privacy and is committed to protecting your personal information. This Privacy Policy explains how we collect, use, disclose, and protect your information in accordance with the California Consumer Privacy Act (&quot;CCPA&quot;), the California Privacy Rights Act (&quot;CPRA&quot;), and other applicable federal and state laws.</p>

        <h2 className="text-xl font-bold text-[var(--color-text)]">1. Information We Collect</h2>
        <h3 className="font-semibold text-[var(--color-text)] mt-4">Personal Information We Collect Directly</h3>
        <ul className="list-disc pl-6 space-y-1">
          <li><strong>Contact Information:</strong> Name, email address, phone number, shipping and billing address</li>
          <li><strong>Account Information:</strong> Email, password (encrypted), account preferences</li>
          <li><strong>Payment Information:</strong> Credit card type, last 4 digits, expiration date (full payment data is handled by our PCI-compliant payment processors and is never stored on our servers)</li>
          <li><strong>Order Information:</strong> Purchase history, product preferences, order status</li>
          <li><strong>Communication Data:</strong> Messages, inquiries, and feedback you send to us</li>
        </ul>
        <h3 className="font-semibold text-[var(--color-text)] mt-4">Information We Collect Automatically</h3>
        <ul className="list-disc pl-6 space-y-1">
          <li><strong>Device &amp; Usage Data:</strong> IP address, browser type and version, operating system, device type, pages visited, time spent on pages, referring URLs, clickstream data</li>
          <li><strong>Cookie &amp; Tracking Data:</strong> Session cookies, analytics cookies, advertising cookies, and similar technologies (see our <a href="/policies/cookies" className="text-[var(--color-accent)]">Cookie Policy</a> for details)</li>
          <li><strong>Location Data:</strong> Approximate location derived from your IP address (we do not collect precise GPS location)</li>
        </ul>

        <h2 className="text-xl font-bold text-[var(--color-text)]">2. How We Use Your Information</h2>
        <ul className="list-disc pl-6 space-y-1">
          <li>Process, fulfill, and deliver orders</li>
          <li>Communicate about orders, shipping, and customer service inquiries</li>
          <li>Create and manage your account</li>
          <li>Send marketing and promotional emails (you may opt out at any time via the unsubscribe link or by contacting us)</li>
          <li>Personalize your shopping experience and product recommendations</li>
          <li>Analyze website traffic and user behavior to improve our website and products</li>
          <li>Detect, prevent, and address fraud, security issues, and technical problems</li>
          <li>Comply with legal, regulatory, and tax obligations</li>
        </ul>

        <h2 className="text-xl font-bold text-[var(--color-text)]">3. Information We Share</h2>
        <p><strong>We do not sell your personal information.</strong> We share information with the following categories of third parties for the purposes described in this policy:</p>
        <ul className="list-disc pl-6 space-y-1">
          <li><strong>Service Providers:</strong> Payment processors (e.g., Stripe, PayPal), shipping carriers (e.g., USPS, UPS, FedEx), email service providers, and analytics providers. These providers are contractually bound to use your data only to provide services to us.</li>
          <li><strong>Legal Compliance:</strong> We may disclose information when required by law, court order, or government regulation, or to protect our rights, property, or safety.</li>
          <li><strong>Business Transfers:</strong> In the event of a merger, acquisition, or sale of assets, information may be transferred subject to the confidentiality terms of such transaction.</li>
        </ul>

        <h2 className="text-xl font-bold text-[var(--color-text)]">4. California Consumer Privacy Rights (CCPA/CPRA)</h2>
        <p>California residents have the following rights under the CCPA and CPRA:</p>
        <ul className="list-disc pl-6 space-y-1">
          <li><strong>Right to Know:</strong> Request disclosure of the categories and specific pieces of personal information we have collected about you, the sources, the purpose for collection, and the third parties with whom we share it.</li>
          <li><strong>Right to Delete:</strong> Request that we delete your personal information, subject to certain legal exceptions.</li>
          <li><strong>Right to Correct:</strong> Request that we correct inaccurate personal information.</li>
          <li><strong>Right to Opt-Out of Sale or Sharing:</strong> Request to opt-out of the &quot;sale&quot; or &quot;sharing&quot; of your personal information. We do not sell your personal information. To opt-out of sharing for targeted advertising, please contact us.</li>
          <li><strong>Right to Limit Use of Sensitive Personal Information:</strong> Request that we limit our use of sensitive personal information.</li>
          <li><strong>Right to Non-Discrimination:</strong> We will not discriminate against you for exercising any of your privacy rights.</li>
        </ul>
        <p>To exercise any of these rights, please contact us at <a href={`mailto:${siteConfig.company.email}`} className="text-[var(--color-accent)]">{siteConfig.company.email}</a> or call {siteConfig.company.phone}. We will verify your identity before processing your request and respond within 45 days, as required by law.</p>
        <p>If you are a California resident under 16, you must have a parent or guardian submit requests on your behalf.</p>

        <h2 className="text-xl font-bold text-[var(--color-text)]">5. Do Not Sell My Personal Information</h2>
        <p>As stated above, we do not sell your personal information. If you would like to submit a &quot;Do Not Sell My Personal Information&quot; request, you may do so by contacting {siteConfig.company.email}. We will process your request promptly.</p>

        <h2 className="text-xl font-bold text-[var(--color-text)]">6. Data Security</h2>
        <p>We implement industry-standard security measures to protect your personal information, including SSL encryption for data transmission, secure data storage, and access controls. Payment information is processed through PCI-DSS compliant payment gateways and is never stored on our servers. While we strive to protect your data, no method of transmission or storage is 100% secure.</p>

        <h2 className="text-xl font-bold text-[var(--color-text)]">7. Data Retention</h2>
        <p>We retain personal information for as long as necessary to fulfill the purposes outlined in this policy, comply with legal obligations (including tax and accounting requirements), resolve disputes, and enforce our agreements. You may request deletion of your data at any time, subject to legal retention requirements.</p>

        <h2 className="text-xl font-bold text-[var(--color-text)]">8. Cookies &amp; Tracking Technologies</h2>
        <p>We use cookies and similar technologies to operate our website, analyze traffic, and serve relevant advertising. Please see our <a href="/policies/cookies" className="text-[var(--color-accent)]">Cookie Policy</a> for detailed information about the types of cookies we use and how to manage them.</p>

        <h2 className="text-xl font-bold text-[var(--color-text)]">9. Children&apos;s Privacy</h2>
        <p>Our website is not directed to children under 13. We do not knowingly collect personal information from children under 13. If you believe a child has provided us with personal information, please contact us and we will delete it promptly.</p>

        <h2 className="text-xl font-bold text-[var(--color-text)]">10. Third-Party Links</h2>
        <p>Our website may contain links to third-party websites. We are not responsible for the privacy practices of these websites. We encourage you to read the privacy policies of any third-party sites you visit.</p>

        <h2 className="text-xl font-bold text-[var(--color-text)]">11. Your Rights Under Other Laws</h2>
        <p>Residents of certain states may have additional privacy rights under their state&apos;s laws. For example, Nevada residents may opt-out of the sale of certain personal information under Nevada Revised Statutes Chapter 603A. To the extent any state law provides greater protection than this policy, we will comply with the stricter standard.</p>

        <h2 className="text-xl font-bold text-[var(--color-text)]">12. Changes to This Policy</h2>
        <p>We may update this Privacy Policy from time to time. Changes will be posted on this page with an updated effective date. We encourage you to review this page periodically. Material changes will be communicated via email or a prominent notice on our website.</p>

        <h2 className="text-xl font-bold text-[var(--color-text)]">13. Contact Us</h2>
        <p>If you have any questions about this Privacy Policy or wish to exercise your privacy rights, please contact us:</p>
        <p>{siteConfig.company.legalName}<br />{siteConfig.company.address}<br />{siteConfig.company.city}, {siteConfig.company.state} {siteConfig.company.zip}<br />{siteConfig.company.country}<br />Email: {siteConfig.company.email}<br />Phone: {siteConfig.company.phone}</p>
      </div>
    </div>
  );
}
