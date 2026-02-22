import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Award,
  MessageCircle,
  BookOpen,
  ShieldCheck,
  Zap,
  Clock,
  Star,
  CheckCircle2,
  Play,
  Users,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import CourseCard from "@/components/CourseCard";
import { courses } from "@/data/courses";

const stats = [
  { value: "4+", label: "Expert Courses" },
  { value: "500+", label: "Students Enrolled" },
  { value: "4.9★", label: "Average Rating" },
  { value: "24h", label: "Support Response" },
];

const benefits = [
  { icon: Award, title: "Industry-Focused", desc: "Real-world workflows used by professionals daily." },
  { icon: MessageCircle, title: "WhatsApp Support", desc: "Direct instructor access via WhatsApp post-purchase." },
  { icon: BookOpen, title: "Digital Delivery", desc: "Instant access — learn at your own pace, anywhere." },
  { icon: ShieldCheck, title: "Secure Checkout", desc: "Payments via Dodo Payments — fast and safe." },
  { icon: Zap, title: "Practical Skills", desc: "No fluff. Only what you need to succeed." },
  { icon: Clock, title: "Lifetime Access", desc: "Revisit the material whenever you need a refresher." },
];

const testimonials = [
  { name: "Sarah K.", role: "Graphic Designer", text: "The Adobe CC training transformed my design workflow completely. Worth every penny!", rating: 5, avatar: "SK", color: "hsl(258 90% 66%)" },
  { name: "James M.", role: "Civil Engineer", text: "Civil 3D training was exactly what I needed to advance my career. Super practical.", rating: 5, avatar: "JM", color: "hsl(185 80% 50%)" },
  { name: "Priya R.", role: "IT Administrator", text: "Microsoft 365 admin course was incredibly clear. Loved the WhatsApp support!", rating: 5, avatar: "PR", color: "hsl(310 80% 60%)" },
  { name: "Ahmed S.", role: "Architectural Drafter", text: "AutoCAD 2025 training covered exactly what I use on the job. Highly recommended.", rating: 5, avatar: "AS", color: "hsl(38 90% 58%)" },
];

const faqs = [
  { q: "Do I get the software with my purchase?", a: "No. These are digital training programs only. You must obtain the software independently from the respective companies." },
  { q: "How do I get support after buying?", a: "After a successful purchase, we'll share our WhatsApp contact details. You can then reach out with any training-related questions." },
  { q: "Is the training delivered online?", a: "Yes. All training materials are delivered digitally. You can access them at your own pace from anywhere." },
  { q: "What payment methods are accepted?", a: "We use Dodo Payments, which supports major credit/debit cards and other popular payment methods." },
  { q: "Can I get a refund?", a: "Please review our Refund Policy page for full details on our refund terms." },
];

const Index = () => (
  <main className="overflow-x-hidden">

    {/* ─── HERO ─── */}
    <section className="relative min-h-[92vh] flex items-center py-20">
      {/* Orbs */}
      <div className="hero-orb-1" style={{ top: "-100px", left: "-100px" }} />
      <div className="hero-orb-2" style={{ bottom: "0px", right: "-50px" }} />
      {/* Grid overlay */}
      <div className="absolute inset-0 -z-10 opacity-[0.04]"
        style={{ backgroundImage: "linear-gradient(hsl(240 10% 60%) 1px, transparent 1px), linear-gradient(90deg, hsl(240 10% 60%) 1px, transparent 1px)", backgroundSize: "60px 60px" }} />

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <span className="shine-badge inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-semibold mb-6">
              <CheckCircle2 className="h-3.5 w-3.5" /> Trusted by 500+ Professionals
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.1 }}
            className="text-5xl md:text-7xl lg:text-8xl font-extrabold leading-[1.05] tracking-tight mb-6"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            Learn.{" "}
            <span className="gradient-text">Grow.</span>
            <br />Succeed.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed"
          >
            Professional digital training in AutoCAD, Civil 3D, Adobe Creative Cloud &amp; Microsoft 365 — with personal WhatsApp support included.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-wrap gap-4 justify-center"
          >
            <Button asChild size="lg" className="rounded-full text-base px-8 h-12 glow-primary font-semibold"
              style={{ background: "linear-gradient(135deg, hsl(258 90% 66%), hsl(185 80% 50%))" }}>
              <Link to="/courses">
                Browse Courses <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="rounded-full text-base px-8 h-12 border-border/60 hover:border-primary/40">
              <Link to="/about">
                <Play className="mr-2 h-4 w-4" /> Learn More
              </Link>
            </Button>
          </motion.div>
        </div>

        {/* Floating trust pills */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="flex flex-wrap justify-center gap-3 mt-14"
        >
          {["AutoCAD 2025", "Civil 3D", "Adobe CC", "Microsoft 365"].map((tag) => (
            <span key={tag} className="px-4 py-1.5 rounded-full text-xs font-medium border border-border/50 text-muted-foreground bg-card/50 backdrop-blur">
              {tag}
            </span>
          ))}
        </motion.div>
      </div>
    </section>

    {/* ─── STATS ─── */}
    <section className="border-y border-border/40" style={{ background: "hsl(240 12% 8%)" }}>
      <div className="container mx-auto px-6 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {stats.map((s, i) => (
            <motion.div key={s.label} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
              <p className="stat-number mb-1">{s.value}</p>
              <p className="text-xs text-muted-foreground uppercase tracking-widest font-medium">{s.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>

    {/* ─── COURSES ─── */}
    <section className="container mx-auto px-6 py-24">
      <div className="text-center mb-14">
        <motion.span initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="section-tag">
          Our Programs
        </motion.span>
        <motion.h2 initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          className="text-3xl md:text-5xl font-bold mt-2">
          Featured <span className="gradient-text">Courses</span>
        </motion.h2>
        <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.1 }}
          className="text-muted-foreground mt-4 max-w-xl mx-auto">
          Practical, focused digital training programs built for real-world professional use.
        </motion.p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {courses.map((c, i) => <CourseCard key={c.id} course={c} index={i} />)}
      </div>
      <div className="text-center mt-10">
        <Button asChild variant="outline" className="rounded-full px-8 border-border/60 hover:border-primary/40">
          <Link to="/courses">View All Courses <ArrowRight className="ml-2 h-4 w-4" /></Link>
        </Button>
      </div>
    </section>

    {/* ─── WHY US ─── */}
    <section className="py-24 relative" style={{ background: "hsl(240 12% 7%)" }}>
      <div className="absolute inset-0 opacity-5 pointer-events-none"
        style={{ background: "radial-gradient(ellipse at top center, hsl(258 90% 66%), transparent 60%)" }} />
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-14">
          <span className="section-tag">Why Us</span>
          <h2 className="text-3xl md:text-5xl font-bold mt-2">
            Why Choose <span className="gradient-text">Petanod Academy</span>
          </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 max-w-5xl mx-auto">
          {benefits.map((b, i) => (
            <motion.div key={b.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}
              className="card-hover glass-card rounded-2xl p-6 flex gap-4">
              <div className="shrink-0 h-11 w-11 rounded-xl flex items-center justify-center"
                style={{ background: "linear-gradient(135deg, hsl(258 90% 66% / 0.2), hsl(185 80% 50% / 0.2))", border: "1px solid hsl(258 90% 66% / 0.2)" }}>
                <b.icon className="h-5 w-5 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold mb-1 text-foreground">{b.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{b.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>

    {/* ─── TESTIMONIALS ─── */}
    <section className="container mx-auto px-6 py-24">
      <div className="text-center mb-14">
        <span className="section-tag">Reviews</span>
        <h2 className="text-3xl md:text-5xl font-bold mt-2">
          What Our <span className="gradient-text">Students Say</span>
        </h2>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
        {testimonials.map((t, i) => (
          <motion.div key={t.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
            className="card-hover glass-card rounded-2xl p-6 flex flex-col relative overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-0.5 rounded-t-2xl" style={{ background: `linear-gradient(90deg, ${t.color}, transparent)` }} />
            <div className="flex gap-1 mb-4">
              {Array.from({ length: t.rating }).map((_, j) => <Star key={j} className="h-3.5 w-3.5 fill-yellow-400 text-yellow-400" />)}
            </div>
            <p className="text-sm text-muted-foreground italic flex-1 mb-5 leading-relaxed">"{t.text}"</p>
            <div className="flex items-center gap-3">
              <div className="h-9 w-9 rounded-full flex items-center justify-center text-xs font-bold text-white shrink-0"
                style={{ background: `linear-gradient(135deg, ${t.color}, hsl(240 12% 20%))` }}>
                {t.avatar}
              </div>
              <div>
                <p className="font-semibold text-sm text-foreground">{t.name}</p>
                <p className="text-xs text-muted-foreground">{t.role}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>

    {/* ─── FAQ ─── */}
    <section className="py-24" style={{ background: "hsl(240 12% 7%)" }}>
      <div className="container mx-auto px-6 max-w-3xl">
        <div className="text-center mb-14">
          <span className="section-tag">FAQ</span>
          <h2 className="text-3xl md:text-5xl font-bold mt-2">
            Got <span className="gradient-text">Questions?</span>
          </h2>
        </div>
        <div className="space-y-4">
          {faqs.map((f, i) => (
            <motion.div key={f.q} initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.07 }}
              className="card-hover glass-card rounded-2xl p-6">
              <p className="font-semibold mb-2 text-foreground">{f.q}</p>
              <p className="text-sm text-muted-foreground leading-relaxed">{f.a}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>

    {/* ─── CTA ─── */}
    <section className="container mx-auto px-6 py-24">
      <motion.div initial={{ opacity: 0, scale: 0.97 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }}
        className="relative rounded-3xl p-12 md:p-20 text-center overflow-hidden glow-primary">
        {/* Background */}
        <div className="absolute inset-0" style={{ background: "linear-gradient(135deg, hsl(258 90% 22%), hsl(258 90% 14%))" }} />
        <div className="absolute inset-0 opacity-20" style={{ background: "radial-gradient(ellipse at 30% 50%, hsl(258 90% 66%), transparent 60%)" }} />
        <div className="absolute inset-0 opacity-10" style={{ background: "radial-gradient(ellipse at 80% 50%, hsl(185 80% 50%), transparent 60%)" }} />
        <div className="absolute top-0 left-0 right-0 h-px" style={{ background: "linear-gradient(90deg, transparent, hsl(258 90% 66% / 0.6), transparent)" }} />

        <div className="relative z-10">
          <span className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-semibold mb-6 text-purple-200 border border-purple-400/30 bg-purple-400/10">
            <Users className="h-3.5 w-3.5" /> Join 500+ Students
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold text-white mb-5" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
            Ready to Start Learning?
          </h2>
          <p className="text-purple-200/80 mb-10 max-w-lg mx-auto text-lg">
            Enroll today and master industry-standard tools — with personal WhatsApp support every step of the way.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Button asChild size="lg" className="rounded-full text-base px-10 h-12 bg-white text-purple-900 hover:bg-purple-50 font-bold shadow-xl">
              <Link to="/courses">View All Courses <ArrowRight className="ml-2 h-4 w-4" /></Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="rounded-full text-base px-8 h-12 border-purple-400/40 text-purple-200 hover:bg-purple-400/10">
              <Link to="/about">About Us</Link>
            </Button>
          </div>
        </div>
      </motion.div>
    </section>
  </main>
);

export default Index;
