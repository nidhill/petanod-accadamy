import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Palette, Building2, Monitor, PenTool, ArrowRight, ShoppingCart } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { Course } from "@/data/courses";

const iconMap: Record<string, React.ElementType> = {
  Palette, Building2, Monitor, PenTool,
};

const CourseCard = ({ course, index }: { course: Course; index: number }) => {
  const Icon = iconMap[course.icon] || Palette;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      <div className="card-hover glass-card rounded-2xl overflow-hidden h-full flex flex-col relative group">
        {/* Top gradient bar */}
        <div className="h-1 w-full" style={{ background: `hsl(${course.color})` }} />

        {/* Glow blob */}
        <div
          className="absolute -top-10 -right-10 w-32 h-32 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
          style={{ background: `radial-gradient(circle, hsl(${course.color} / 0.15), transparent 70%)`, filter: "blur(20px)" }}
        />

        <div className="p-6 flex flex-col flex-1">
          {/* Icon */}
          <div
            className="mb-5 inline-flex h-13 w-13 h-12 w-12 items-center justify-center rounded-xl transition-transform duration-300 group-hover:scale-110"
            style={{
              background: `hsl(${course.color} / 0.12)`,
              border: `1px solid hsl(${course.color} / 0.25)`,
            }}
          >
            <Icon className="h-6 w-6" style={{ color: `hsl(${course.color})` }} />
          </div>

          {/* Badge */}
          <Badge variant="secondary" className="mb-3 text-[10px] w-fit rounded-full px-2.5">
            {course.pricingType}
          </Badge>

          {/* Name */}
          <h3 className="text-base font-semibold mb-3 leading-snug text-foreground flex-1">
            {course.name}
          </h3>

          {/* Price */}
          <p
            className="text-2xl font-extrabold mb-5"
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              background: `linear-gradient(135deg, hsl(${course.color}), hsl(${course.color} / 0.6))`,
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            ${course.price.toFixed(2)}
          </p>

          {/* Buttons */}
          <div className="flex gap-2">
            <Button asChild variant="outline" size="sm" className="flex-1 rounded-xl border-border/60 hover:border-primary/40 text-xs">
              <Link to={`/courses/${course.id}`}>
                Details <ArrowRight className="h-3 w-3 ml-1" />
              </Link>
            </Button>
            <Button asChild size="sm" className="flex-1 rounded-xl text-xs font-semibold"
              style={{ background: `linear-gradient(135deg, hsl(${course.color}), hsl(${course.color} / 0.7))` }}>
              <a href={course.paymentLink} target="_blank" rel="noopener noreferrer">
                <ShoppingCart className="h-3 w-3 mr-1" /> Buy Now
              </a>
            </Button>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default CourseCard;
