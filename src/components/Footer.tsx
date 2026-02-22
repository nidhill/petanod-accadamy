import { Link } from "react-router-dom";
import { GraduationCap, MessageCircle, Mail } from "lucide-react";

const Footer = () => (
  <footer className="border-t mt-20" style={{ borderColor: "hsl(240 10% 18%)", background: "hsl(240 15% 5%)" }}>
    <div className="container mx-auto px-6 py-16">
      <div className="grid grid-cols-1 md:grid-cols-5 gap-10 mb-12">

        {/* Brand – 2 cols */}
        <div className="md:col-span-2">
          <Link to="/" className="flex items-center gap-2.5 font-bold text-lg mb-4" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
            <div className="h-9 w-9 rounded-xl flex items-center justify-center"
              style={{ background: "linear-gradient(135deg, hsl(258 90% 66%), hsl(185 80% 50%))" }}>
              <GraduationCap className="h-5 w-5 text-white" />
            </div>
            <span className="gradient-text">Petanod Academy</span>
          </Link>
          <p className="text-sm text-muted-foreground leading-relaxed mb-5 max-w-xs">
            Professional digital training programs in AutoCAD, Civil 3D, Adobe Creative Cloud, and Microsoft 365 — with WhatsApp support included.
          </p>
          {/* Contact */}
          <a href="mailto:petanod@hotmail.com"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors">
            <Mail className="h-4 w-4" />
            petanod@hotmail.com
          </a>
        </div>

        {/* Courses */}
        <div>
          <h4 className="font-semibold mb-4 text-sm text-foreground" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>Courses</h4>
          <div className="flex flex-col gap-2.5">
            {[
              { to: "/courses/autocad-2025", label: "AutoCAD 2025" },
              { to: "/courses/autodesk-civil-3d", label: "Autodesk Civil 3D" },
              { to: "/courses/microsoft-365", label: "Microsoft 365" },
              { to: "/courses/adobe-creative-cloud", label: "Adobe Creative Cloud" },
            ].map((l) => (
              <Link key={l.to} to={l.to} className="text-sm text-muted-foreground hover:text-primary transition-colors">{l.label}</Link>
            ))}
          </div>
        </div>

        {/* Company */}
        <div>
          <h4 className="font-semibold mb-4 text-sm text-foreground" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>Company</h4>
          <div className="flex flex-col gap-2.5">
            {[
              { to: "/", label: "Home" },
              { to: "/courses", label: "All Courses" },
              { to: "/about", label: "About Us" },
            ].map((l) => (
              <Link key={l.to} to={l.to} className="text-sm text-muted-foreground hover:text-primary transition-colors">{l.label}</Link>
            ))}
          </div>
        </div>

        {/* Legal */}
        <div>
          <h4 className="font-semibold mb-4 text-sm text-foreground" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>Legal</h4>
          <div className="flex flex-col gap-2.5">
            {[
              { to: "/privacy-policy", label: "Privacy Policy" },
              { to: "/terms-of-service", label: "Terms of Service" },
              { to: "/refund-policy", label: "Refund Policy" },
            ].map((l) => (
              <Link key={l.to} to={l.to} className="text-sm text-muted-foreground hover:text-primary transition-colors">{l.label}</Link>
            ))}
          </div>
        </div>
      </div>

      {/* WhatsApp support notice */}
      <div className="rounded-xl p-4 mb-8 flex items-start gap-3"
        style={{ background: "hsl(258 90% 66% / 0.07)", border: "1px solid hsl(258 90% 66% / 0.15)" }}>
        <MessageCircle className="h-5 w-5 text-primary shrink-0 mt-0.5" />
        <p className="text-xs text-muted-foreground leading-relaxed">
          <span className="font-medium text-foreground">Support via WhatsApp.</span>{" "}
          After purchasing a course, you'll receive our WhatsApp contact details to ask training-related questions. Support is limited to educational guidance only.
        </p>
      </div>

      {/* Bottom bar */}
      <div className="border-t pt-6 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-muted-foreground"
        style={{ borderColor: "hsl(240 10% 18%)" }}>
        <p>© {new Date().getFullYear()} Petanod Academy. All rights reserved.</p>
        <p className="text-center md:text-right max-w-md">
          All courses are digital education programs only. No software, licenses, or subscriptions are included.
        </p>
      </div>
    </div>
  </footer>
);

export default Footer;
