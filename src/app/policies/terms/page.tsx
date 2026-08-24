import { siteConfig } from '@/config/site';
import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'Terms of Service', description: 'Terms including arbitration, class action waiver, and governing law.' };

export default function TermsOfService() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
      <h1 className="text-4xl font-bold mb-8">Terms of Service</h1>
      <div className="prose prose-lg max-w-none text-[var(--color-text-secondary)] space-y-4">
        <p><strong>Effective Date:</strong> January 1, 2026</p>
        <p>Welcome to {siteConfig.company.legalName} (&quot;we,&quot; &quot;us,&quot; &quot;our&quot;). By accessing or using our website at {siteConfig.url} (the &quot;Site&quot;), you agree to be bound by these Terms of Service (&quot;Terms&quot;). If you do not agree to these Terms, please discontinue use of our Site and services.</p>

        <h2 className="text-xl font-bold text-[var(--color-text)]">1. Use of Our Website</h2>
        <p>You may use our website for lawful purposes only. By using our website, you represent and warrant that you are at least 18 years old and have the legal capacity to enter into binding agreements. You agree not to:</p>
        <ul className="list-disc pl-6 space-y-1">
          <li>Violate any applicable federal, state, local, or international law or regulation</li>
          <li>Infringe upon the intellectual property rights, privacy, or other rights of any person</li>
          <li>Transmit viruses, malware, or any other malicious code</li>
          <li>Attempt to gain unauthorized access to our systems, user accounts, or data</li>
          <li>Use automated systems (bots, scrapers, crawlers) to extract data without our written permission</li>
          <li>Interfere with or disrupt the operation of the website or servers</li>
          <li>Make false, misleading, or fraudulent orders</li>
        </ul>

        <h2 className="text-xl font-bold text-[var(--color-text)]">2. Products &amp; Pricing</h2>
        <p>We strive to display accurate product information, descriptions, images, and pricing. However, errors may occur. We reserve the right to correct errors and to cancel orders placed at incorrect prices. Product colors and images may vary slightly from actual products due to display settings and photography lighting. All prices are in U.S. dollars unless otherwise stated.</p>

        <h2 className="text-xl font-bold text-[var(--color-text)]">3. Orders &amp; Payment</h2>
        <p>All orders are subject to acceptance and availability. We reserve the right to refuse or cancel any order at any time, including after acceptance, for reasons including but not limited to: suspected fraud, product unavailability, pricing errors, or restrictions on shipping to certain locations. Payment must be received in full before order processing. We accept Visa, Mastercard, American Express, Discover, PayPal, Apple Pay, and Google Pay.</p>

        <h2 className="text-xl font-bold text-[var(--color-text)]">4. Shipping</h2>
        <p>Orders are processed and shipped in accordance with our <a href="/policies/shipping" className="text-[var(--color-accent)]">Shipping Policy</a>. Estimated delivery times are not guaranteed. We are not liable for shipping delays caused by carriers, weather, or other events beyond our control.</p>

        <h2 className="text-xl font-bold text-[var(--color-text)]">5. Returns &amp; Refunds</h2>
        <p>Returns and refunds are governed by our <a href="/policies/returns" className="text-[var(--color-accent)]">Returns Policy</a> and <a href="/policies/refund" className="text-[var(--color-accent)]">Refund Policy</a>. The return window is 7 days from delivery.</p>

        <h2 className="text-xl font-bold text-[var(--color-text)]">6. Warranty</h2>
        <p>Products are covered by our <a href="/policies/warranty" className="text-[var(--color-accent)]">Warranty Policy</a>. Electronic products carry a 1-year warranty; non-electronic products carry a 90-day warranty.</p>

        <h2 className="text-xl font-bold text-[var(--color-text)]">7. Intellectual Property</h2>
        <p>All content on this website, including text, graphics, logos, images, software, and the overall look and feel, is the property of {siteConfig.company.legalName} or its licensors and is protected by U.S. and international copyright, trademark, and other intellectual property laws. You may not reproduce, distribute, modify, or create derivative works from any content without our prior written consent.</p>

        <h2 className="text-xl font-bold text-[var(--color-text)]">8. User Accounts</h2>
        <p>If you create an account, you are responsible for maintaining the confidentiality of your login credentials and for all activities under your account. You agree to notify us immediately of any unauthorized use of your account. We are not liable for losses caused by unauthorized account access.</p>

        <h2 className="text-xl font-bold text-[var(--color-text)]">9. Disclaimer of Warranties</h2>
        <p>Our products and website are provided &quot;as is&quot; and &quot;as available&quot; without warranties of any kind, either express or implied, including but not limited to implied warranties of merchantability, fitness for a particular purpose, and non-infringement. We do not warrant that the website will be error-free, secure, or available at all times. We do not warrant that our products will meet your specific requirements or that results will be achieved from their use.</p>

        <h2 className="text-xl font-bold text-[var(--color-text)]">10. Limitation of Liability</h2>
        <p>To the maximum extent permitted by law, {siteConfig.company.legalName}, its officers, directors, employees, agents, and affiliates shall not be liable for any indirect, incidental, special, consequential, or punitive damages, including but not limited to loss of profits, data, goodwill, or other intangible losses, arising from your access to or use of (or inability to access or use) our website, products, or services, whether based on warranty, contract, tort (including negligence), statute, or any other legal theory, and whether or not we have been advised of the possibility of such damages. Our total aggregate liability for any claim arising from these Terms or your use of our website or products shall not exceed the amount you paid us in the preceding 12 months, or $100, whichever is greater.</p>

        <h2 className="text-xl font-bold text-[var(--color-text)]">11. Indemnification</h2>
        <p>You agree to indemnify, defend, and hold harmless {siteConfig.company.legalName}, its officers, directors, employees, and agents from and against any and all claims, damages, losses, liabilities, costs, and expenses (including reasonable attorney&apos;s fees) arising from your use of the website, your violation of these Terms, or your infringement of any third-party rights.</p>

        <h2 className="text-xl font-bold text-[var(--color-text)]">12. Arbitration Agreement</h2>
        <p><strong>PLEASE READ THIS SECTION CAREFULLY — IT AFFECTS YOUR LEGAL RIGHTS.</strong></p>
        <p>Any dispute, claim, or controversy arising out of or relating to these Terms, your use of our website, or the purchase of products from us (&quot;Dispute&quot;) shall be resolved by final and binding arbitration administered by JAMS (Judicial Arbitration and Mediation Services, Inc.) in accordance with its then-current Streamlined Arbitration Rules and Procedures (or, if applicable, the JAMS Consumer Arbitration Minimum Standards).</p>
        <p>The arbitration shall be conducted in Wilmington, Delaware. The arbitrator shall be a neutral attorney licensed to practice law in the state of Delaware. The arbitrator&apos;s award shall be final and binding, and judgment on the award may be entered in any court of competent jurisdiction.</p>
        <p>The arbitrator shall have the authority to grant motions dispositive of all or part of any claim. The arbitrator shall have the authority to award money or declaratory relief only, and shall not have the authority to award any relief that a court could not award under applicable law.</p>

        <h2 className="text-xl font-bold text-[var(--color-text)]">13. Class Action Waiver</h2>
        <p>You and {siteConfig.company.legalName} agree that each party may bring claims against the other only on an individual basis and not as a plaintiff or class member in any purported class, consolidated, or representative action or proceeding. You and {siteConfig.company.legalName} expressly waive any right to bring or participate in a class action. The arbitrator may not consolidate more than one person&apos;s claims and may not otherwise preside over any form of a consolidated, representative, or class proceeding.</p>

        <h2 className="text-xl font-bold text-[var(--color-text)]">14. Opt-Out of Arbitration</h2>
        <p>You may opt out of this arbitration agreement by sending written notice to {siteConfig.company.legalName}, {siteConfig.company.address}, {siteConfig.company.city}, {siteConfig.company.state} {siteConfig.company.zip} within 30 days of your first use of the website. The notice must include your name, address, email, and a clear statement that you wish to opt out of the arbitration agreement.</p>

        <h2 className="text-xl font-bold text-[var(--color-text)]">15. Governing Law</h2>
        <p>These Terms shall be governed by and construed in accordance with the laws of the State of Delaware, without regard to its conflict of law provisions. The exclusive jurisdiction and venue for any claims not subject to arbitration shall be the state and federal courts located in Wilmington, Delaware. You hereby submit to the personal jurisdiction of such courts.</p>

        <h2 className="text-xl font-bold text-[var(--color-text)]">16. Force Majeure</h2>
        <p>We shall not be liable for any failure or delay in performance caused by events beyond our reasonable control, including but not limited to acts of God, natural disasters, pandemics, war, terrorism, labor disputes, government actions, power outages, internet or telecommunications failures, or carrier disruptions.</p>

        <h2 className="text-xl font-bold text-[var(--color-text)]">17. Changes to These Terms</h2>
        <p>We may update these Terms at any time by posting the revised version on this page with an updated effective date. Your continued use of the website after any changes constitutes acceptance of the revised Terms. It is your responsibility to review these Terms periodically.</p>

        <h2 className="text-xl font-bold text-[var(--color-text)]">18. Severability</h2>
        <p>If any provision of these Terms is found to be unenforceable or invalid, that provision shall be limited or eliminated to the minimum extent necessary, and the remaining provisions shall remain in full force and effect.</p>

        <h2 className="text-xl font-bold text-[var(--color-text)]">19. Entire Agreement</h2>
        <p>These Terms, together with our Privacy Policy, Returns Policy, Refund Policy, Shipping Policy, and Warranty Policy, constitute the entire agreement between you and {siteConfig.company.legalName} regarding your use of our website and products.</p>

        <h2 className="text-xl font-bold text-[var(--color-text)]">20. Contact</h2>
        <p>{siteConfig.company.legalName}<br />{siteConfig.company.address}<br />{siteConfig.company.city}, {siteConfig.company.state} {siteConfig.company.zip}<br />{siteConfig.company.country}<br />Email: {siteConfig.company.email}<br />Phone: {siteConfig.company.phone}</p>
      </div>
    </div>
  );
}
