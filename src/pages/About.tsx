import { motion } from "framer-motion";
import { Target, Lightbulb, Heart, Users, BookOpen, MessageCircle } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

const values = [
  {
    icon: Target,
    title: "Our Mission",
    desc: "To make professional-grade digital training accessible to everyone — helping individuals and teams master the tools that power modern industries, at a fair price.",
  },
  {
    icon: Lightbulb,
    title: "Our Vision",
    desc: "A world where anyone can upskill efficiently with expert-curated, practical training — regardless of their location or background.",
  },
  {
    icon: Heart,
    title: "Our Values",
    desc: "Quality content, student success, continuous improvement, honest pricing, and genuine support for every learner who trusts us.",
  },
];

const highlights = [
  {
    icon: BookOpen,
    title: "Digital-First Training",
    desc: "All training materials are delivered digitally, letting you learn at your own pace from anywhere in the world.",
  },
  {
    icon: MessageCircle,
    title: "Personal WhatsApp Support",
    desc: "Unlike most platforms, we offer direct WhatsApp support after purchase — so you're never learning alone.",
  },
  {
    icon: Users,
    title: "Real-World Focused",
    desc: "Every course is built around practical, real-world use cases drawn from professional environments.",
  },
];

const About = () => (
  <main className="container mx-auto px-4 py-16 max-w-5xl">
    {/* Header */}
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="text-center mb-16"
    >
      <span className="inline-block text-xs font-semibold uppercase tracking-widest text-primary mb-3">
        About Us
      </span>
      <h1
        className="text-4xl md:text-5xl font-bold mb-5"
        style={{ fontFamily: "'Space Grotesk', sans-serif" }}
      >
        About Petanod Academy
      </h1>
      <p className="text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto">
        Petanod Academy offers focused, practical digital training programs for industry-standard software — so you can build real skills and advance your career, without the fluff.
      </p>
    </motion.div>

    {/* Mission / Vision / Values */}
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-20">
      {values.map((v, i) => (
        <motion.div
          key={v.title}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.15 }}
          className="p-6 rounded-2xl glass-card text-center"
        >
          <div className="mx-auto mb-4 inline-flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10">
            <v.icon className="h-7 w-7 text-primary" />
          </div>
          <h3
            className="font-semibold text-lg mb-2"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            {v.title}
          </h3>
          <p className="text-sm text-muted-foreground">{v.desc}</p>
        </motion.div>
      ))}
    </div>

    {/* What makes us different */}
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      className="mb-16"
    >
      <h2
        className="text-2xl md:text-3xl font-bold text-center mb-10"
        style={{ fontFamily: "'Space Grotesk', sans-serif" }}
      >
        What Makes Us Different
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {highlights.map((h, i) => (
          <motion.div
            key={h.title}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.12 }}
            className="flex gap-4 p-6 rounded-2xl glass-card"
          >
            <div className="shrink-0 h-11 w-11 rounded-xl bg-primary/10 flex items-center justify-center">
              <h.icon className="h-5 w-5 text-primary" />
            </div>
            <div>
              <h3
                className="font-semibold mb-1"
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              >
                {h.title}
              </h3>
              <p className="text-sm text-muted-foreground">{h.desc}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>

    {/* Why it matters */}
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="rounded-2xl p-8 md:p-12 text-center mb-16"
      style={{
        background: "linear-gradient(135deg, hsl(250 65% 55% / 0.08), hsl(170 60% 45% / 0.08))",
        border: "1px solid hsl(250 65% 55% / 0.15)",
      }}
    >
      <h2
        className="text-2xl font-bold mb-4"
        style={{ fontFamily: "'Space Grotesk', sans-serif" }}
      >
        Why Professional Training Matters
      </h2>
      <p className="text-muted-foreground leading-relaxed max-w-2xl mx-auto">
        In a rapidly evolving tech landscape, staying current with the tools you use daily is critical. Whether you're a designer mastering Adobe, an engineer working with AutoCAD and Civil 3D, or an IT admin managing Microsoft 365 — our courses give you the edge to work smarter, faster, and with genuine confidence.
      </p>
    </motion.div>

    {/* Disclaimer notice */}
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      className="rounded-xl bg-amber-50 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-800 p-6 mb-16 text-sm text-amber-700 dark:text-amber-400 leading-relaxed"
    >
      <p className="font-semibold mb-1 text-amber-800 dark:text-amber-300">Important Notice</p>
      All courses sold by Petanod Academy are <strong>digital education and training programs only</strong>. No software, licenses, subscriptions, or activation keys are sold or provided. All third-party software (Autodesk, Adobe, Microsoft) must be obtained independently by the learner.
    </motion.div>

    {/* CTA */}
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="text-center"
    >
      <h2
        className="text-2xl font-bold mb-4"
        style={{ fontFamily: "'Space Grotesk', sans-serif" }}
      >
        Ready to Get Started?
      </h2>
      <p className="text-muted-foreground mb-6">Browse our courses and start building your skills today.</p>
      <Button asChild size="lg">
        <Link to="/courses">Browse All Courses</Link>
      </Button>
    </motion.div>
  </main>
);

export default About;
