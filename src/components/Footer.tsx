import { Link } from "react-router-dom";
import { GraduationCap } from "lucide-react";

const Footer = () => (
  <footer className="border-t border-border bg-card/50 mt-20">
    <div className="container mx-auto px-4 py-12">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <Link to="/" className="flex items-center gap-2 font-bold text-lg mb-3" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
            <GraduationCap className="h-6 w-6 text-primary" />
            ProSkill
          </Link>
          <p className="text-sm text-muted-foreground max-w-xs">
            Professional training courses to accelerate your career in design, engineering, and IT management.
          </p>
        </div>
        <div>
          <h4 className="font-semibold mb-3 text-sm" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>Quick Links</h4>
          <div className="flex flex-col gap-2">
            <Link to="/" className="text-sm text-muted-foreground hover:text-primary transition-colors">Home</Link>
            <Link to="/courses" className="text-sm text-muted-foreground hover:text-primary transition-colors">Courses</Link>
            <Link to="/about" className="text-sm text-muted-foreground hover:text-primary transition-colors">About</Link>
          </div>
        </div>
        <div>
          <h4 className="font-semibold mb-3 text-sm" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>Contact</h4>
          <p className="text-sm text-muted-foreground">support@proskill.com</p>
        </div>
      </div>
      <div className="mt-10 pt-6 border-t border-border text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} ProSkill. All rights reserved.
      </div>
    </div>
  </footer>
);

export default Footer;
