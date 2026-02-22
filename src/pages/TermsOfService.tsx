import { motion } from "framer-motion";

const sections = [
    {
        title: "1. Acceptance of Terms",
        content: `By accessing or using the Petanod Academy website and purchasing any of our digital training products, you agree to be bound by these Terms of Service. If you do not agree with any part of these terms, please do not use our website or purchase our products.`,
    },
    {
        title: "2. Products & Services",
        content: `Petanod Academy offers digital education and training programs. All products are:

• Delivered digitally upon successful payment
• Intended for educational and training purposes only
• Non-transferable — purchased for personal use only

No software, licenses, subscriptions, activation keys, or accounts of any third-party product (including but not limited to Autodesk AutoCAD, Autodesk Civil 3D, Adobe Creative Cloud, and Microsoft 365) are sold, resold, or provided as part of any purchase.`,
    },
    {
        title: "3. Eligibility",
        content: `You must be at least 18 years of age to make a purchase on our website. By purchasing, you confirm that you are 18 or older, or that you have the consent of a parent or legal guardian.`,
    },
    {
        title: "4. Payment",
        content: `All purchases are processed securely through Dodo Payments, our third-party payment processor. By completing a purchase, you agree to Dodo Payments' terms and conditions. Prices are displayed in USD and are subject to change without prior notice.`,
    },
    {
        title: "5. Delivery",
        content: `After a successful payment, training materials and/or WhatsApp contact details will be shared with you within a reasonable time — typically within 24 hours. If you do not receive your materials within 48 hours, please contact us immediately.`,
    },
    {
        title: "6. Intellectual Property",
        content: `All training content, materials, and resources provided by Petanod Academy are our intellectual property and are protected by copyright law. You may not reproduce, distribute, resell, or publicly share any of our training materials without prior written consent.`,
    },
    {
        title: "7. WhatsApp Support",
        content: `Post-purchase WhatsApp support is provided solely for training-related queries. You agree to use the WhatsApp support channel respectfully and only for legitimate training questions. We reserve the right to withdraw support access if this channel is misused.`,
    },
    {
        title: "8. Disclaimer of Warranties",
        content: `Our digital training programs are provided "as is" without warranties of any kind, either express or implied. We do not guarantee that the use of our training content will result in employment, professional certification, or any specific outcome.`,
    },
    {
        title: "9. Limitation of Liability",
        content: `To the maximum extent permitted by law, Petanod Academy shall not be liable for any indirect, incidental, special, consequential, or punitive damages arising out of your use of our products or services. Our total liability shall not exceed the amount you paid for the product in question.`,
    },
    {
        title: "10. Third-Party Software",
        content: `Our training programs reference and teach the use of third-party software products including Autodesk AutoCAD, Autodesk Civil 3D, Adobe Creative Cloud, and Microsoft 365. These products are owned by their respective companies (Autodesk Inc., Adobe Inc., Microsoft Corporation). Petanod Academy has no affiliation with these companies. Learners are solely responsible for obtaining and maintaining valid licenses for any third-party software they use.`,
    },
    {
        title: "11. Refunds",
        content: `Refunds are governed by our Refund Policy, available on our website. Please read it carefully before making a purchase.`,
    },
    {
        title: "12. Changes to Terms",
        content: `We reserve the right to update these Terms of Service at any time. Changes will be posted on this page with an updated effective date. Continued use of our website after any changes constitutes acceptance of the revised terms.`,
    },
    {
        title: "13. Governing Law",
        content: `These Terms of Service shall be governed by and construed in accordance with applicable laws. Any disputes arising from these terms shall be subject to the exclusive jurisdiction of the relevant courts.`,
    },
    {
        title: "14. Contact",
        content: `If you have any questions about these Terms of Service, please email us at petanod@hotmail.com or contact us via WhatsApp (details provided post-purchase).`,
    },
];

const TermsOfService = () => (
    <main className="container mx-auto px-4 py-16 max-w-3xl">
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
        >
            <div className="mb-10">
                <span className="inline-block text-xs font-semibold uppercase tracking-widest text-primary mb-3">
                    Legal
                </span>
                <h1
                    className="text-4xl md:text-5xl font-bold mb-4"
                    style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                >
                    Terms of Service
                </h1>
                <p className="text-muted-foreground text-sm">
                    Effective date: <strong>22 February 2026</strong>
                </p>
            </div>

            <div className="rounded-xl bg-primary/5 border border-primary/20 p-5 mb-10 text-sm text-muted-foreground leading-relaxed">
                Please read these Terms of Service carefully before using the{" "}
                <strong className="text-foreground">Petanod Academy</strong> website or purchasing any of our digital training products.
            </div>

            <div className="space-y-10">
                {sections.map((section, i) => (
                    <motion.div
                        key={section.title}
                        initial={{ opacity: 0, y: 16 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-40px" }}
                        transition={{ duration: 0.4, delay: i * 0.03 }}
                    >
                        <h2
                            className="text-lg font-semibold mb-3 text-foreground"
                            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                        >
                            {section.title}
                        </h2>
                        <div className="text-sm text-muted-foreground leading-relaxed whitespace-pre-wrap">
                            {section.content}
                        </div>
                    </motion.div>
                ))}
            </div>

            <div className="mt-16 pt-8 border-t border-border text-xs text-muted-foreground text-center">
                © {new Date().getFullYear()} Petanod Academy. All rights reserved.
            </div>
        </motion.div>
    </main>
);

export default TermsOfService;
