import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Palette, Building2, Monitor, PenTool, ArrowRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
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
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      <Card className="group relative overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1 border-border/60">
        <div
          className="h-2 w-full"
          style={{ background: `hsl(${course.color})` }}
        />
        <CardContent className="p-6">
          <div
            className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl transition-transform duration-300 group-hover:scale-110"
            style={{ background: `hsl(${course.color} / 0.12)` }}
          >
            <Icon className="h-6 w-6" style={{ color: `hsl(${course.color})` }} />
          </div>

          <Badge variant="secondary" className="mb-3 text-[10px]">
            {course.pricingType}
          </Badge>

          <h3 className="text-lg font-semibold mb-2 leading-tight" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
            {course.name}
          </h3>

          <p className="text-2xl font-bold mb-4" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
            ${course.price.toFixed(2)}
          </p>

          <div className="flex gap-2">
            <Button asChild variant="outline" size="sm" className="flex-1">
              <Link to={`/courses/${course.id}`}>
                Details <ArrowRight className="h-3 w-3 ml-1" />
              </Link>
            </Button>
            <Button asChild size="sm" className="flex-1">
              <a href={course.paymentLink} target="_blank" rel="noopener noreferrer">
                Buy Now
              </a>
            </Button>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
};

export default CourseCard;
