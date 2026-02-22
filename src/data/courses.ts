export interface Course {
  id: string;
  name: string;
  price: number;
  pricingType: string;
  description: string;
  highlights: string[];
  icon: string;
  color: string;
  paymentLink: string;
}

export const courses: Course[] = [
  {
    id: "adobe-creative-cloud",
    name: "Adobe Creative Cloud Professional Training",
    price: 799.0,
    pricingType: "One-time payment",
    description:
      "Master the entire Adobe Creative Cloud suite with our comprehensive professional training. From Photoshop to Premiere Pro, Illustrator to After Effects — learn industry-standard tools used by millions of creative professionals worldwide.",
    highlights: [
      "Full access to all Adobe CC applications training",
      "50+ hours of hands-on video content",
      "Real-world projects & portfolio pieces",
      "Certificate of completion",
      "Lifetime access to course materials",
      "Community forum & peer support",
    ],
    icon: "Palette",
    color: "250 65% 55%",
    paymentLink: "#",
  },
  {
    id: "autodesk-civil-3d",
    name: "Autodesk Civil 3D Professional Training",
    price: 109.0,
    pricingType: "One-time payment",
    description:
      "Become proficient in Autodesk Civil 3D for civil engineering design and documentation. Learn to create surfaces, corridors, pipe networks, and grading solutions used in real infrastructure projects.",
    highlights: [
      "Surface modeling & terrain analysis",
      "Corridor & alignment design",
      "Pipe network creation",
      "Grading & earthwork calculations",
      "Plan production & documentation",
      "Industry-standard workflows",
    ],
    icon: "Building2",
    color: "200 70% 50%",
    paymentLink: "#",
  },
  {
    id: "microsoft-365",
    name: "Microsoft 365 Device & Admin Management",
    price: 28.99,
    pricingType: "One-time payment",
    description:
      "Learn to manage devices, users, and security across your organization using Microsoft 365 admin tools. Covers Intune, Azure AD, compliance policies, and endpoint management.",
    highlights: [
      "Microsoft Intune device management",
      "Azure Active Directory administration",
      "Security & compliance policies",
      "Endpoint protection configuration",
      "User & group management",
      "Conditional access policies",
    ],
    icon: "Monitor",
    color: "170 60% 45%",
    paymentLink: "#",
  },
  {
    id: "autocad-2025",
    name: "AutoCAD 2025 Professional Training",
    price: 80.0,
    pricingType: "One-time payment",
    description:
      "Get up to speed with AutoCAD 2025 and its latest features. From 2D drafting to 3D modeling, learn the world's most popular CAD software with practical, project-based training.",
    highlights: [
      "2D drafting & annotation",
      "3D modeling & visualization",
      "AutoCAD 2025 new features",
      "Custom blocks & dynamic content",
      "Layout & plotting setup",
      "Industry best practices",
    ],
    icon: "PenTool",
    color: "30 80% 55%",
    paymentLink: "#",
  },
];
