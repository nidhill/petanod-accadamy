import { motion } from "framer-motion";
import { Target, Lightbulb, Heart } from "lucide-react";

const values = [
  { icon: Target, title: "Mission", desc: "To make professional-grade training accessible to everyone, helping individuals and teams master the tools that power modern industries." },
  { icon: Lightbulb, title: "Vision", desc: "A world where anyone can upskill efficiently with expert-curated, hands-on learning — regardless of location or background." },
  { icon: Heart, title: "Values", desc: "Quality content, student success, continuous improvement, and transparent, fair pricing for every learner." },
];

const About = () => (
  <main className="container mx-auto px-4 py-16">
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-3xl mx-auto text-center mb-16">
      <h1 className="text-4xl font-bold mb-4" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>About ProSkill</h1>
      <p className="text-lg text-muted-foreground leading-relaxed">
        We believe professional training shouldn't be complicated or overpriced. ProSkill offers focused, expert-led courses for industry-standard software so you can build real skills and advance your career.
      </p>
    </motion.div>

    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto mb-20">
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
          <h3 className="font-semibold text-lg mb-2" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>{v.title}</h3>
          <p className="text-sm text-muted-foreground">{v.desc}</p>
        </motion.div>
      ))}
    </div>

    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      className="max-w-3xl mx-auto text-center"
    >
      <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>Why Professional Training Matters</h2>
      <p className="text-muted-foreground leading-relaxed">
        In a rapidly evolving tech landscape, staying current with the tools you use daily is critical. Whether you're a designer mastering Adobe, an engineer working with AutoCAD and Civil 3D, or an IT admin managing Microsoft 365 — our courses give you the edge to work smarter, faster, and with confidence.
      </p>
    </motion.div>
  </main>
);

export default About;
