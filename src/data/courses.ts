export interface Course {
  id: string;
  name: string;
  price: number;
  pricingType: string;
  description: string;
  highlights: string[];
  deliveryInfo: string[];
  disclaimer: string;
  icon: string;
  color: string;
  paymentLink: string;
}

export const courses: Course[] = [
  {
    id: "autocad-2025",
    name: "AutoCAD 2025 Professional Training Program (Education-Only)",
    price: 80.00,
    pricingType: "One-time payment",
    description:
      "A digital education and training program designed for professionals and learners who use Autodesk AutoCAD 2025 in their work or studies. The program focuses on practical skills, workflows, and automation techniques commonly used in professional drafting and design environments.",
    highlights: [
      "Overview of new features in AutoCAD 2025",
      "AutoLISP fundamentals for workflow automation",
      "Writing and running AutoLISP using the Visual LISP IDE",
      "Using Smart Blocks to automatically place blocks based on previous usage",
      "Quickly find, replace, and manage existing blocks with Smart Blocks",
      "Productivity-focused drafting and design best practices",
    ],
    deliveryInfo: [
      "Training content is delivered digitally",
      "Learners may submit questions and clarifications via WhatsApp",
      "WhatsApp contact details are shared after successful purchase",
      "Support is limited to training-related queries only",
    ],
    disclaimer:
      "This is a digital training and educational product only. No AutoCAD software, subscription, license, activation key, or Autodesk account is sold, resold, or provided as part of this purchase. Autodesk AutoCAD is a third-party software product owned by Autodesk, Inc. Learners must obtain AutoCAD independently if required.",
    icon: "PenTool",
    color: "30 80% 55%",
    paymentLink:
      "https://checkout.dodopayments.com/buy/pdt_4Q1LQrqWD1eqjhDMuCyrQ?quantity=1",
  },
  {
    id: "microsoft-365",
    name: "Microsoft 365 Device & Admin Management Training Program (Education-Only)",
    price: 28.99,
    pricingType: "One-time payment",
    description:
      "A digital training and guidance program designed for individuals and IT teams who already manage or plan to manage Microsoft 365 environments across PC and Mac devices. The program focuses on administrative knowledge, configuration understanding, and management best practices for Microsoft 365.",
    highlights: [
      "Overview of Microsoft 365 device management concepts (PC & Mac)",
      "Understanding Microsoft 365 admin portals and management workflows",
      "User, device, and policy management best practices",
      "Common configuration scenarios and troubleshooting approaches",
      "Guidance on secure and compliant Microsoft 365 administration",
    ],
    deliveryInfo: [
      "Training materials delivered digitally",
      "Learners may ask questions and seek clarification via WhatsApp",
      "WhatsApp contact details are shared after successful purchase",
      "Support is limited strictly to training, guidance, and explanations",
    ],
    disclaimer:
      "This is a digital education and training product only. No Microsoft 365 accounts, licenses, activation keys, usernames, passwords, or subscriptions are sold, resold, shared, or provided as part of this purchase. Microsoft 365 is a third-party service owned by Microsoft Corporation. Learners must obtain and manage Microsoft 365 services independently.",
    icon: "Monitor",
    color: "170 60% 45%",
    paymentLink:
      "https://checkout.dodopayments.com/buy/pdt_qSsvirilmwxEXDXwpesuP?quantity=1",
  },
  {
    id: "autodesk-civil-3d",
    name: "Autodesk Civil 3D Professional Training Program (Education-Only)",
    price: 109.00,
    pricingType: "One-time payment",
    description:
      "A digital training and learning program designed for students, graduates, and professionals who use or plan to use Autodesk Civil 3D for civil infrastructure design. The program focuses on concepts, workflows, and practical use cases commonly applied in land development, transportation projects, and geospatial analysis.",
    highlights: [
      "Introduction to civil infrastructure design workflows",
      "Land development and site design concepts",
      "Transportation and corridor modeling fundamentals",
      "Surface modeling and grading principles",
      "Alignment, profile, and corridor design basics",
      "Overview of geospatial and survey-related workflows",
      "Best practices used in academic and professional environments",
    ],
    deliveryInfo: [
      "Training content is delivered digitally",
      "Learners may ask questions and clarify doubts via WhatsApp",
      "WhatsApp contact details are shared after successful purchase",
      "Support is limited strictly to training-related guidance and explanations",
    ],
    disclaimer:
      "This is a digital education and training product only. No Autodesk Civil 3D software, student subscription, license, activation key, or Autodesk account is sold, resold, or provided as part of this purchase. Autodesk Civil 3D is a third-party software product owned by Autodesk, Inc. Learners must obtain Civil 3D independently through Autodesk if required.",
    icon: "Building2",
    color: "200 70% 50%",
    paymentLink:
      "https://checkout.dodopayments.com/buy/pdt_iJpiQcmzdyXqdqvbratCL?quantity=1",
  },
  {
    id: "adobe-creative-cloud",
    name: "Adobe Creative Cloud Professional Training Program (Education-Only)",
    price: 799.00,
    pricingType: "One-time payment",
    description:
      "A digital education and training program designed for creatives who use or plan to use Adobe Creative Cloud applications in professional workflows. The program focuses on practical skills, workflows, and best practices commonly used across design, video, and creative production environments.",
    highlights: [
      "Core workflows using Adobe creative applications",
      "Design fundamentals and professional best practices",
      "Image editing and visual design concepts",
      "Video editing and motion fundamentals",
      "File organization, productivity tips, and export workflows",
      "Real-world project examples and exercises",
    ],
    deliveryInfo: [
      "Training content is delivered digitally",
      "Learners may submit questions and clarify doubts via WhatsApp",
      "WhatsApp contact details are shared after successful purchase",
      "Support is limited to training and educational guidance only",
    ],
    disclaimer:
      "This is a digital education and training product only. No Adobe software, Creative Cloud subscription, license, activation key, or account is sold, resold, or provided as part of this purchase. Adobe Creative Cloud is a third-party product owned by Adobe Inc. Learners must obtain Adobe software independently if required.",
    icon: "Palette",
    color: "250 65% 55%",
    paymentLink:
      "https://checkout.dodopayments.com/buy/pdt_EveXe2zdvhZKltQI8xOHe?quantity=1",
  },
];
