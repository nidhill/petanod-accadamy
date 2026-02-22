import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Award, Users, BookOpen, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import CourseCard from "@/components/CourseCard";
import { courses } from "@/data/courses";

const benefits = [
  { icon: Award, title: "Certified Training", desc: "Industry-recognized certificates upon completion" },
  { icon: Users, title: "Expert Instructors", desc: "Learn from professionals with years of experience" },
  { icon: BookOpen, title: "Lifetime Access", desc: "Access course materials anytime, anywhere" },
];

const testimonials = [
  { name: "Sarah K.", role: "Graphic Designer", text: "The Adobe CC course transformed my workflow. Highly recommended!", rating: 5 },
  { name: "James M.", role: "Civil Engineer", text: "Civil 3D training was exactly what I needed to advance my career.", rating: 5 },
  { name: "Priya R.", role: "IT Administrator", text: "Microsoft 365 management course was clear and incredibly practical.", rating: 5 },
];

const Index = () => (
  <main>
    {/* Hero */}
    <section className="relative overflow-hidden py-24 md:py-36">
      <div className="absolute inset-0 -z-10 opacity-30" style={{ background: "radial-gradient(circle at 30% 40%, hsl(250 65% 55% / 0.25), transparent 60%), radial-gradient(circle at 70% 60%, hsl(170 60% 45% / 0.2), transparent 50%)" }} />
      <div className="container mx-auto px-4 text-center">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-6xl font-bold leading-tight mb-6"
          style={{ fontFamily: "'Space Grotesk', sans-serif" }}
        >
          Level Up Your Skills with{" "}
          <span className="gradient-text">Professional Training</span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8"
        >
          Master industry-leading software with expert-led courses in Adobe Creative Cloud, AutoCAD, Civil 3D, and Microsoft 365.
        </motion.p>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.3 }}>
          <Button asChild size="lg" className="text-base px-8">
            <Link to="/courses">
              Browse Courses <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </motion.div>
      </div>
    </section>

    {/* Featured Courses */}
    <section className="container mx-auto px-4 py-16">
      <motion.h2
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="text-3xl font-bold text-center mb-12"
        style={{ fontFamily: "'Space Grotesk', sans-serif" }}
      >
        Featured Courses
      </motion.h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {courses.map((c, i) => (
          <CourseCard key={c.id} course={c} index={i} />
        ))}
      </div>
    </section>

    {/* Benefits */}
    <section className="container mx-auto px-4 py-16">
      <motion.h2
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="text-3xl font-bold text-center mb-12"
        style={{ fontFamily: "'Space Grotesk', sans-serif" }}
      >
        Why Choose ProSkill
      </motion.h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {benefits.map((b, i) => (
          <motion.div
            key={b.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.15 }}
            className="text-center p-6 rounded-2xl glass-card"
          >
            <div className="mx-auto mb-4 inline-flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10">
              <b.icon className="h-7 w-7 text-primary" />
            </div>
            <h3 className="font-semibold text-lg mb-2" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>{b.title}</h3>
            <p className="text-sm text-muted-foreground">{b.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>

    {/* Testimonials */}
    <section className="container mx-auto px-4 py-16">
      <motion.h2
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="text-3xl font-bold text-center mb-12"
        style={{ fontFamily: "'Space Grotesk', sans-serif" }}
      >
        What Our Students Say
      </motion.h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {testimonials.map((t, i) => (
          <motion.div
            key={t.name}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="p-6 rounded-2xl glass-card"
          >
            <div className="flex gap-1 mb-3">
              {Array.from({ length: t.rating }).map((_, j) => (
                <Star key={j} className="h-4 w-4 fill-primary text-primary" />
              ))}
            </div>
            <p className="text-sm mb-4 text-muted-foreground italic">"{t.text}"</p>
            <p className="font-semibold text-sm">{t.name}</p>
            <p className="text-xs text-muted-foreground">{t.role}</p>
          </motion.div>
        ))}
      </div>
    </section>

    {/* CTA */}
    <section className="container mx-auto px-4 py-16">
      <motion.div
        initial={{ opacity: 0, scale: 0.97 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        className="rounded-3xl p-10 md:p-16 text-center"
        style={{ background: "linear-gradient(135deg, hsl(250 65% 55%), hsl(170 60% 45%))" }}
      >
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-4" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
          Ready to Start Learning?
        </h2>
        <p className="text-white/80 mb-8 max-w-lg mx-auto">
          Enroll today and take the first step toward mastering industry-standard tools.
        </p>
        <Button asChild size="lg" variant="secondary" className="text-base px-8">
          <Link to="/courses">View All Courses</Link>
        </Button>
      </motion.div>
    </section>
  </main>
);

export default Index;
