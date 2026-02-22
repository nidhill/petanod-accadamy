import { motion } from "framer-motion";
import { AlertTriangle } from "lucide-react";

const sections = [
    {
        title: "1. Nature of Our Products",
        content: `Petanod Academy sells digital education and training programs. All products are delivered digitally upon successful payment. Due to the nature of digital products, access to training materials is provided immediately or shortly after purchase.`,
    },
    {
        title: "2. No Refund Policy (General)",
        content: `Because our products are digital in nature and are delivered immediately upon purchase, we generally do not offer refunds once access to training content has been provided or WhatsApp contact details have been shared with the buyer.

This policy is in place because:
• Digital content cannot be "returned" once accessed or delivered
• WhatsApp support access is provided immediately after purchase
• Training materials are shared upon confirmation of payment`,
    },
    {
        title: "3. Exceptions — When a Refund May Be Considered",
        content: `We will consider a refund request under the following exceptional circumstances only:

• You were charged twice for the same product (duplicate payment)
• The payment was processed but you did not receive any training materials or WhatsApp contact details within 48 hours of purchase, and you have contacted us to report this
• A technical error on our part resulted in the wrong product being delivered

Refund requests under these circumstances must be submitted within 7 days of the original purchase date.`,
    },
    {
        title: "4. How to Request a Refund",
        content: `To request a refund under an eligible exception, please contact us via the WhatsApp number provided after your purchase, or through our website contact details.

You must provide:
• Your full name
• The email address used at checkout
• Your order/transaction ID from Dodo Payments
• A brief explanation of the reason for your refund request

We aim to respond to all refund requests within 3–5 business days.`,
    },
    {
        title: "5. Refund Processing",
        content: `Approved refunds will be processed through Dodo Payments, our payment processor. Refunds typically take 5–10 business days to appear in your account, depending on your bank or card issuer.

Petanod Academy is not responsible for additional delays caused by your bank or card provider.`,
    },
    {
        title: "6. Non-Refundable Circumstances",
        content: `Refunds will not be issued in the following cases:

• You changed your mind after purchase
• You already accessed or received the training materials
• You purchased the wrong product (please review course descriptions carefully before buying)
• You did not obtain the required third-party software (AutoCAD, Civil 3D, Adobe CC, Microsoft 365) — these are your responsibility to obtain independently
• The refund request is made more than 7 days after purchase`,
    },
    {
        title: "7. Contact Us",
        content: `If you have any questions about this Refund Policy, please email us at petanod@hotmail.com or contact us via WhatsApp (details provided post-purchase).`,
    },
];

const RefundPolicy = () => (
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
                    Refund Policy
                </h1>
                <p className="text-muted-foreground text-sm">
                    Effective date: <strong>22 February 2026</strong>
                </p>
            </div>

            {/* Warning banner */}
            <div className="rounded-xl border border-amber-200 bg-amber-50 dark:bg-amber-950/20 dark:border-amber-800 p-5 mb-10">
                <div className="flex items-start gap-3">
                    <AlertTriangle className="h-5 w-5 mt-0.5 shrink-0 text-amber-600 dark:text-amber-400" />
                    <p className="text-sm text-amber-700 dark:text-amber-400 leading-relaxed">
                        <strong className="text-amber-800 dark:text-amber-300">Please read carefully before purchasing.</strong>{" "}
                        All Petanod Academy products are digital training programs. Due to the nature of digital delivery, refunds are generally not available once the product is delivered.
                    </p>
                </div>
            </div>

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

            <div className="mt-16 pt-8 border-t border-border text-xs text-muted-foreground text-center">
                © {new Date().getFullYear()} Petanod Academy. All rights reserved.
            </div>
        </motion.div>
    </main>
);

export default RefundPolicy;
