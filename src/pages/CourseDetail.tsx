import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Palette,
  Building2,
  Monitor,
  PenTool,
  Check,
  ArrowLeft,
  MessageCircle,
  AlertTriangle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import CourseCard from "@/components/CourseCard";
import { courses } from "@/data/courses";

const iconMap: Record<string, React.ElementType> = {
  Palette,
  Building2,
  Monitor,
  PenTool,
};

const CourseDetail = () => {
  const { id } = useParams();
  const course = courses.find((c) => c.id === id);

  if (!course) {
    return (
      <div className="container mx-auto px-4 py-24 text-center">
        <h1 className="text-2xl font-bold mb-4">Course not found</h1>
        <Button asChild>
          <Link to="/courses">Back to Courses</Link>
        </Button>
      </div>
    );
  }

  const Icon = iconMap[course.icon] || Palette;
  const related = courses.filter((c) => c.id !== course.id);

  return (
    <main className="container mx-auto px-4 py-12">
      <Link
        to="/courses"
        className="inline-flex items-center text-sm text-muted-foreground hover:text-primary mb-8 transition-colors"
      >
        <ArrowLeft className="h-4 w-4 mr-1" /> Back to Courses
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
        {/* Info */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="lg:col-span-3 space-y-8"
        >
          {/* Header */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div
                className="h-14 w-14 rounded-xl flex items-center justify-center"
                style={{ background: `hsl(${course.color} / 0.12)` }}
              >
                <Icon
                  className="h-7 w-7"
                  style={{ color: `hsl(${course.color})` }}
                />
              </div>
              <Badge variant="secondary">{course.pricingType}</Badge>
            </div>
            <h1
              className="text-3xl md:text-4xl font-bold mb-4"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              {course.name}
            </h1>
            <p className="text-muted-foreground leading-relaxed">
              {course.description}
            </p>
          </div>

          {/* What You'll Learn */}
          <div>
            <h2
              className="text-xl font-semibold mb-4"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              What You'll Learn
            </h2>
            <ul className="space-y-3">
              {course.highlights.map((h) => (
                <li key={h} className="flex items-start gap-2 text-sm">
                  <Check
                    className="h-4 w-4 mt-0.5 shrink-0"
                    style={{ color: `hsl(${course.color})` }}
                  />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Delivery & Support */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <MessageCircle
                className="h-5 w-5"
                style={{ color: `hsl(${course.color})` }}
              />
              <h2
                className="text-xl font-semibold"
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              >
                Delivery & Support
              </h2>
            </div>
            <ul className="space-y-3">
              {course.deliveryInfo.map((info) => (
                <li key={info} className="flex items-start gap-2 text-sm">
                  <Check
                    className="h-4 w-4 mt-0.5 shrink-0"
                    style={{ color: `hsl(${course.color})` }}
                  />
                  <span>{info}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Disclaimer */}
          <div className="rounded-xl border border-amber-200 bg-amber-50 dark:bg-amber-950/20 dark:border-amber-800 p-5">
            <div className="flex items-start gap-3">
              <AlertTriangle className="h-5 w-5 mt-0.5 shrink-0 text-amber-600 dark:text-amber-400" />
              <div>
                <h3 className="font-semibold text-amber-800 dark:text-amber-300 mb-2 text-sm">
                  Important Disclaimer
                </h3>
                <p className="text-xs text-amber-700 dark:text-amber-400 leading-relaxed">
                  {course.disclaimer}
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Purchase card */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="lg:col-span-2"
        >
          <div className="glass-card rounded-2xl p-8 sticky top-24">
            <p
              className="text-4xl font-bold mb-1"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              ${course.price.toFixed(2)}
            </p>
            <p className="text-sm text-muted-foreground mb-6">
              {course.pricingType}
            </p>
            <Button asChild size="lg" className="w-full text-base mb-3">
              <a
                href={course.paymentLink}
                target="_blank"
                rel="noopener noreferrer"
              >
                Buy Now
              </a>
            </Button>
            <p className="text-xs text-center text-muted-foreground">
              Secure checkout via Dodo Payments
            </p>
          </div>
        </motion.div>
      </div>

      {/* Related */}
      {related.length > 0 && (
        <section className="mt-20">
          <h2
            className="text-2xl font-bold mb-8"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            Other Courses
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {related.map((c, i) => (
              <CourseCard key={c.id} course={c} index={i} />
            ))}
          </div>
        </section>
      )}
    </main>
  );
};

export default CourseDetail;
