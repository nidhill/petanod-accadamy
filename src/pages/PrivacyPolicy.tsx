import { motion } from "framer-motion";
import { Mail } from "lucide-react";

const sections = [
    {
        title: "1. Introduction",
        content: `Welcome to Petanod Academy ("we", "our", or "us"). We are committed to protecting your personal information and your right to privacy. This Privacy Policy explains how we collect, use, and safeguard your information when you visit our website and purchase our digital training products.

By using our website, you agree to the collection and use of information in accordance with this policy.`,
    },
    {
        title: "2. Information We Collect",
        content: `We may collect the following types of information:

• **Personal Identification Information** – Name, email address, and contact details provided when you make a purchase or contact us.
• **Payment Information** – Payment transactions are processed securely through Dodo Payments. We do not store your card details on our servers.
• **Usage Data** – Information about how you interact with our website, including pages visited, time spent, and browser type.
• **Communication Data** – Messages and queries you send us via WhatsApp or any contact form.`,
    },
    {
        title: "3. How We Use Your Information",
        content: `We use the information we collect to:

• Process and fulfil your digital training product purchases
• Share WhatsApp contact details with you after a successful purchase to provide training support
• Respond to your queries and provide customer support
• Improve our website and course offerings
• Send important notices related to your purchase (e.g. receipts, support updates)
• Comply with legal obligations`,
    },
    {
        title: "4. Payment Processing",
        content: `All payments are processed securely by Dodo Payments, a third-party payment processor. When you make a purchase, you will be redirected to Dodo Payments' secure checkout. We do not collect, store, or process your payment card information directly.

Please refer to Dodo Payments' Privacy Policy for information on how they handle your payment data.`,
    },
    {
        title: "5. WhatsApp Communication",
        content: `After a successful purchase, we share our WhatsApp contact details with you so you can ask training-related questions. Any communication via WhatsApp is subject to WhatsApp's own privacy policy. We use WhatsApp solely to provide training support and will not use it for unsolicited marketing.`,
    },
    {
        title: "6. Cookies",
        content: `Our website may use cookies to enhance your browsing experience. Cookies are small files stored on your device that help us understand how you use our site. You can choose to disable cookies through your browser settings; however, some features of our website may not function properly as a result.`,
    },
    {
        title: "7. Third-Party Links",
        content: `Our website may contain links to third-party websites, including Autodesk, Microsoft, Adobe, and Dodo Payments. We are not responsible for the privacy practices or content of these third-party sites. We encourage you to review their respective privacy policies.`,
    },
    {
        title: "8. Data Retention",
        content: `We retain your personal information only for as long as is necessary to fulfil the purposes outlined in this Privacy Policy, or as required by law. Once your data is no longer needed, we will securely delete or anonymise it.`,
    },
    {
        title: "9. Data Security",
        content: `We implement appropriate technical and organisational measures to protect your personal information against unauthorised access, loss, or disclosure. However, no method of transmission over the internet is 100% secure, and we cannot guarantee absolute security.`,
    },
    {
        title: "10. Your Rights",
        content: `Depending on your location, you may have the following rights regarding your personal data:

• The right to access the personal information we hold about you
• The right to request correction of inaccurate data
• The right to request deletion of your personal data
• The right to object to or restrict our processing of your data
• The right to data portability

To exercise any of these rights, please contact us using the details below.`,
    },
    {
        title: "11. Children's Privacy",
        content: `Our services are not directed at children under the age of 13. We do not knowingly collect personal information from children. If you believe we have inadvertently collected such information, please contact us immediately so we can take appropriate action.`,
    },
    {
        title: "12. Changes to This Policy",
        content: `We may update this Privacy Policy from time to time. Any changes will be posted on this page with an updated effective date. We encourage you to review this policy periodically. Continued use of our website after any changes constitutes your acceptance of the updated policy.`,
    },
    {
        title: "13. Contact Us",
        content: `If you have any questions, concerns, or requests regarding this Privacy Policy or our data practices, please contact us via email or WhatsApp (contact details provided post-purchase).`,
    },
];

const PrivacyPolicy = () => {
    return (
        <main className="container mx-auto px-4 py-16 max-w-3xl">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
            >
                {/* Header */}
                <div className="mb-10">
                    <span className="inline-block text-xs font-semibold uppercase tracking-widest text-primary mb-3">
                        Legal
                    </span>
                    <h1
                        className="text-4xl md:text-5xl font-bold mb-4"
                        style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                    >
                        Privacy Policy
                    </h1>
                    <p className="text-muted-foreground text-sm">
                        Effective date: <strong>22 February 2026</strong>
                    </p>
                </div>

                {/* Intro banner */}
                <div className="rounded-xl bg-primary/5 border border-primary/20 p-5 mb-10 text-sm text-muted-foreground leading-relaxed">
                    This policy describes how <strong className="text-foreground">Petanod Academy</strong> collects, uses, and protects your personal information when you use our website and purchase our digital training programs.
                </div>

                {/* Sections */}
                <div className="space-y-10">
                    {sections.map((section, i) => (
                        <motion.div
                            key={section.title}
                            initial={{ opacity: 0, y: 16 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-40px" }}
                            transition={{ duration: 0.4, delay: i * 0.04 }}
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

                {/* Contact email card */}
                <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="rounded-xl border border-primary/20 bg-primary/5 p-6 flex items-center gap-4"
                >
                    <div className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                        <Mail className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                        <p className="text-sm font-medium text-foreground mb-0.5">Contact us for any privacy-related queries</p>
                        <a
                            href="mailto:petanod@hotmail.com"
                            className="text-sm text-primary hover:underline font-medium"
                        >
                            petanod@hotmail.com
                        </a>
                    </div>
                </motion.div>

                {/* Bottom note */}
                <div className="mt-16 pt-8 border-t border-border text-xs text-muted-foreground text-center">
                    © {new Date().getFullYear()} Petanod Academy. All rights reserved.
                </div>
            </motion.div>
        </main>
    );
};

export default PrivacyPolicy;
