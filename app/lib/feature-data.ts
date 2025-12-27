export type Complexity = 1 | 1.5 | 2;

export interface Feature {
  id: string;
  name: string;
  hours: number;
  complexity: Complexity;
  architectureNodes: string[]; // Which architecture nodes this feature relates to
}

export interface FeatureCategory {
  id: string;
  name: string;
  icon: string;
  description: string;
  features: Feature[];
}

export const featureCategories: FeatureCategory[] = [
  {
    id: "ui-ux",
    name: "UI/UX Design",
    icon: "Layout",
    description: "Core interface and user experience features",
    features: [
      { id: "responsive-layout", name: "Responsive Layout", hours: 12, complexity: 1, architectureNodes: ["frontend"] },
      { id: "dark-light-mode", name: "Dark/Light Mode Toggle", hours: 6, complexity: 1, architectureNodes: ["frontend"] },
      { id: "animations", name: "Micro-Animations", hours: 8, complexity: 1.5, architectureNodes: ["frontend"] },
      { id: "accessibility", name: "WCAG Accessibility (A11y)", hours: 16, complexity: 1.5, architectureNodes: ["frontend"] },
      { id: "global-search", name: "Global Search Bar", hours: 10, complexity: 1.5, architectureNodes: ["frontend", "backend"] },
      { id: "theme-customization", name: "Theme Customization", hours: 14, complexity: 2, architectureNodes: ["frontend"] },
    ],
  },
  {
    id: "auth",
    name: "Authentication & Authorization",
    icon: "Lock",
    description: "User authentication and permission systems",
    features: [
      { id: "email-password", name: "Email/Password Auth", hours: 12, complexity: 1, architectureNodes: ["backend", "authentication", "database"] },
      { id: "oauth-google", name: "OAuth (Google)", hours: 8, complexity: 1, architectureNodes: ["backend", "authentication"] },
      { id: "oauth-github", name: "OAuth (GitHub)", hours: 8, complexity: 1, architectureNodes: ["backend", "authentication"] },
      { id: "magic-link", name: "Magic Link Login", hours: 10, complexity: 1.5, architectureNodes: ["backend", "authentication"] },
      { id: "2fa", name: "Two-Factor Authentication (2FA)", hours: 16, complexity: 2, architectureNodes: ["backend", "authentication"] },
      { id: "session-management", name: "Session Management", hours: 8, complexity: 1, architectureNodes: ["backend", "authentication"] },
      { id: "rbac", name: "Role-Based Access Control (RBAC)", hours: 20, complexity: 2, architectureNodes: ["backend", "database"] },
    ],
  },
  {
    id: "social",
    name: "Social Features",
    icon: "Users",
    description: "Social networking and community tools",
    features: [
      { id: "follow-system", name: "Follow/Unfollow System", hours: 14, complexity: 1.5, architectureNodes: ["backend", "database", "real-time"] },
      { id: "direct-messages", name: "Direct Messages (DM)", hours: 24, complexity: 2, architectureNodes: ["backend", "database", "real-time"] },
      { id: "group-chat", name: "Group Chat", hours: 32, complexity: 2, architectureNodes: ["backend", "database", "real-time"] },
      { id: "reactions", name: "Reactions (Like, Love, etc.)", hours: 8, complexity: 1, architectureNodes: ["backend", "database"] },
      { id: "comments", name: "Nested Comments System", hours: 16, complexity: 1.5, architectureNodes: ["backend", "database", "frontend"] },
      { id: "mentions", name: "User Mentions (@user)", hours: 12, complexity: 1.5, architectureNodes: ["frontend", "backend"] },
      { id: "user-feed", name: "Personalized User Feed", hours: 20, complexity: 2, architectureNodes: ["backend", "database", "analytics"] },
      { id: "moderation-tools", name: "Content Moderation Tools", hours: 18, complexity: 2, architectureNodes: ["backend", "database"] },
    ],
  },
  {
    id: "cms",
    name: "Content Management",
    icon: "FileText",
    description: "Content creation and management systems",
    features: [
      { id: "pages", name: "Static Pages (CMS)", hours: 12, complexity: 1, architectureNodes: ["backend", "database", "frontend"] },
      { id: "blog", name: "Blog System", hours: 20, complexity: 1.5, architectureNodes: ["backend", "database", "frontend"] },
      { id: "rich-text-editor", name: "Rich Text Editor (WYSIWYG)", hours: 16, complexity: 1.5, architectureNodes: ["frontend"] },
      { id: "media-library", name: "Media Library", hours: 18, complexity: 2, architectureNodes: ["backend", "storage", "database"] },
      { id: "categories-tags", name: "Categories & Tags", hours: 10, complexity: 1, architectureNodes: ["backend", "database"] },
      { id: "admin-dashboard", name: "Admin Dashboard", hours: 28, complexity: 2, architectureNodes: ["frontend", "backend", "database"] },
      { id: "scheduled-publishing", name: "Scheduled Publishing", hours: 12, complexity: 1.5, architectureNodes: ["backend", "infra"] },
    ],
  },
  {
    id: "analytics",
    name: "Analytics & Reporting",
    icon: "BarChart3",
    description: "Data tracking and visualization tools",
    features: [
      { id: "user-analytics", name: "User Analytics Dashboard", hours: 24, complexity: 2, architectureNodes: ["analytics", "frontend", "backend"] },
      { id: "activity-logs", name: "Activity Logs", hours: 12, complexity: 1, architectureNodes: ["backend", "database", "analytics"] },
      { id: "product-metrics", name: "Product Usage Metrics", hours: 18, complexity: 1.5, architectureNodes: ["analytics", "backend"] },
      { id: "funnels", name: "Conversion Funnels", hours: 16, complexity: 2, architectureNodes: ["analytics", "frontend"] },
      { id: "error-tracking", name: "Error Tracking & Monitoring", hours: 14, complexity: 1.5, architectureNodes: ["backend", "infra", "analytics"] },
      { id: "real-time-analytics", name: "Real-Time Analytics", hours: 20, complexity: 2, architectureNodes: ["analytics", "real-time", "backend"] },
      { id: "admin-reports", name: "Admin Reports & Exports", hours: 16, complexity: 1.5, architectureNodes: ["backend", "analytics", "frontend"] },
    ],
  },
  {
    id: "media",
    name: "Media & Storage",
    icon: "Image",
    description: "File upload and media management",
    features: [
      { id: "file-upload", name: "File Upload System", hours: 12, complexity: 1, architectureNodes: ["backend", "storage"] },
      { id: "image-optimization", name: "Image Optimization", hours: 10, complexity: 1.5, architectureNodes: ["backend", "storage"] },
      { id: "video-upload", name: "Video Upload & Processing", hours: 24, complexity: 2, architectureNodes: ["backend", "storage", "infra"] },
      { id: "audio-upload", name: "Audio Upload & Streaming", hours: 18, complexity: 2, architectureNodes: ["backend", "storage"] },
      { id: "file-preview", name: "File Preview & Thumbnails", hours: 12, complexity: 1.5, architectureNodes: ["frontend", "backend", "storage"] },
      { id: "cloud-storage", name: "Cloud Storage Integration", hours: 14, complexity: 1.5, architectureNodes: ["storage", "backend"] },
      { id: "drag-drop-upload", name: "Drag & Drop Upload", hours: 8, complexity: 1, architectureNodes: ["frontend"] },
      { id: "cdn", name: "CDN Integration", hours: 10, complexity: 1.5, architectureNodes: ["storage", "infra"] },
    ],
  },
  {
    id: "payments",
    name: "Payments & Billing",
    icon: "CreditCard",
    description: "Payment processing and subscription management",
    features: [
      { id: "one-time-payments", name: "One-Time Payments", hours: 16, complexity: 1.5, architectureNodes: ["payments", "backend", "database"] },
      { id: "subscriptions", name: "Subscription Management", hours: 24, complexity: 2, architectureNodes: ["payments", "backend", "database"] },
      { id: "invoices", name: "Invoice Generation", hours: 14, complexity: 1.5, architectureNodes: ["payments", "backend"] },
      { id: "coupons", name: "Coupons & Discounts", hours: 12, complexity: 1.5, architectureNodes: ["payments", "backend", "database"] },
      { id: "usage-based-billing", name: "Usage-Based Billing", hours: 20, complexity: 2, architectureNodes: ["payments", "backend", "analytics"] },
      { id: "payouts", name: "Payouts to Users", hours: 18, complexity: 2, architectureNodes: ["payments", "backend", "database"] },
      { id: "multi-currency", name: "Multi-Currency Support", hours: 16, complexity: 2, architectureNodes: ["payments", "backend"] },
      { id: "tax-calculation", name: "Tax Calculation", hours: 14, complexity: 2, architectureNodes: ["payments", "backend"] },
    ],
  },
  {
    id: "ecommerce",
    name: "E-Commerce",
    icon: "ShoppingCart",
    description: "Online store and product management",
    features: [
      { id: "products", name: "Product Catalog", hours: 18, complexity: 1.5, architectureNodes: ["backend", "database", "frontend"] },
      { id: "inventory", name: "Inventory Management", hours: 20, complexity: 2, architectureNodes: ["backend", "database"] },
      { id: "checkout", name: "Checkout Flow", hours: 24, complexity: 2, architectureNodes: ["frontend", "backend", "payments"] },
      { id: "cart", name: "Shopping Cart", hours: 16, complexity: 1.5, architectureNodes: ["frontend", "backend", "database"] },
      { id: "wishlist", name: "Wishlist", hours: 10, complexity: 1, architectureNodes: ["frontend", "backend", "database"] },
      { id: "shipping", name: "Shipping Integration", hours: 20, complexity: 2, architectureNodes: ["backend", "integrations"] },
      { id: "order-tracking", name: "Order Tracking", hours: 16, complexity: 1.5, architectureNodes: ["backend", "database", "frontend"] },
      { id: "product-reviews", name: "Product Reviews & Ratings", hours: 14, complexity: 1.5, architectureNodes: ["backend", "database", "frontend"] },
    ],
  },
  {
    id: "workflows",
    name: "Forms & Workflows",
    icon: "Workflow",
    description: "Forms, workflows, and automation",
    features: [
      { id: "multi-step-forms", name: "Multi-Step Forms", hours: 16, complexity: 1.5, architectureNodes: ["frontend", "backend"] },
      { id: "conditional-forms", name: "Conditional Logic Forms", hours: 18, complexity: 2, architectureNodes: ["frontend", "backend"] },
      { id: "advanced-validation", name: "Advanced Form Validation", hours: 12, complexity: 1.5, architectureNodes: ["frontend", "backend"] },
      { id: "attachments", name: "File Attachments in Forms", hours: 10, complexity: 1, architectureNodes: ["frontend", "backend", "storage"] },
      { id: "approval-flows", name: "Approval Workflows", hours: 24, complexity: 2, architectureNodes: ["backend", "database", "workflows"] },
      { id: "email-notifications", name: "Email Notifications", hours: 12, complexity: 1, architectureNodes: ["backend", "integrations"] },
      { id: "activity-timeline", name: "Activity Timeline", hours: 14, complexity: 1.5, architectureNodes: ["frontend", "backend", "database"] },
    ],
  },
  {
    id: "integrations",
    name: "Third-Party Integrations",
    icon: "Plug",
    description: "External service integrations",
    features: [
      { id: "slack", name: "Slack Integration", hours: 14, complexity: 1.5, architectureNodes: ["integrations", "backend"] },
      { id: "notion", name: "Notion Integration", hours: 16, complexity: 2, architectureNodes: ["integrations", "backend"] },
      { id: "google-sheets", name: "Google Sheets Integration", hours: 14, complexity: 1.5, architectureNodes: ["integrations", "backend"] },
      { id: "google-maps", name: "Google Maps Integration", hours: 12, complexity: 1.5, architectureNodes: ["integrations", "frontend"] },
      { id: "github", name: "GitHub Integration", hours: 16, complexity: 1.5, architectureNodes: ["integrations", "backend"] },
      { id: "stripe", name: "Stripe Integration", hours: 18, complexity: 1.5, architectureNodes: ["integrations", "payments", "backend"] },
      { id: "twilio", name: "Twilio (SMS/Voice)", hours: 14, complexity: 1.5, architectureNodes: ["integrations", "backend"] },
      { id: "telegram-bot", name: "Telegram Bot", hours: 16, complexity: 2, architectureNodes: ["integrations", "backend"] },
      { id: "webhooks", name: "Webhook System", hours: 12, complexity: 1.5, architectureNodes: ["backend", "integrations"] },
    ],
  },
  {
    id: "security",
    name: "Security & Compliance",
    icon: "Shield",
    description: "Security features and compliance tools",
    features: [
      { id: "ssl-enforcement", name: "SSL/TLS Enforcement", hours: 4, complexity: 1, architectureNodes: ["infra"] },
      { id: "input-sanitization", name: "Input Sanitization", hours: 8, complexity: 1, architectureNodes: ["backend"] },
      { id: "rate-limiting", name: "Rate Limiting", hours: 10, complexity: 1.5, architectureNodes: ["backend", "infra"] },
      { id: "ip-blocking", name: "IP Blocking & Allowlisting", hours: 8, complexity: 1, architectureNodes: ["backend", "infra"] },
      { id: "audit-logs", name: "Audit Logs", hours: 12, complexity: 1.5, architectureNodes: ["backend", "database"] },
      { id: "jwt-or-session", name: "JWT/Session Security", hours: 10, complexity: 1.5, architectureNodes: ["backend", "authentication"] },
      { id: "device-management", name: "Device Management", hours: 14, complexity: 2, architectureNodes: ["backend", "authentication", "database"] },
    ],
  },
  {
    id: "mobile",
    name: "Mobile Features",
    icon: "Smartphone",
    description: "Mobile-specific capabilities",
    features: [
      { id: "push-notifications", name: "Push Notifications", hours: 16, complexity: 2, architectureNodes: ["backend", "integrations"] },
      { id: "offline-mode", name: "Offline Mode (PWA)", hours: 20, complexity: 2, architectureNodes: ["frontend", "infra"] },
      { id: "background-sync", name: "Background Sync", hours: 14, complexity: 2, architectureNodes: ["frontend", "backend"] },
      { id: "camera-access", name: "Camera Access", hours: 10, complexity: 1.5, architectureNodes: ["frontend"] },
      { id: "location-access", name: "Geolocation Access", hours: 10, complexity: 1.5, architectureNodes: ["frontend", "backend"] },
      { id: "file-sharing", name: "Native File Sharing", hours: 8, complexity: 1, architectureNodes: ["frontend"] },
      { id: "biometrics", name: "Biometric Authentication", hours: 14, complexity: 2, architectureNodes: ["frontend", "authentication"] },
      { id: "deep-linking", name: "Deep Linking", hours: 12, complexity: 1.5, architectureNodes: ["frontend", "backend"] },
    ],
  },
  {
    id: "ai",
    name: "AI & Machine Learning",
    icon: "Brain",
    description: "AI-powered features and automation",
    features: [
      { id: "chatbot", name: "AI Chatbot", hours: 28, complexity: 2, architectureNodes: ["ai-services", "backend", "frontend"] },
      { id: "summarization", name: "Text Summarization", hours: 18, complexity: 2, architectureNodes: ["ai-services", "backend"] },
      { id: "image-generation", name: "AI Image Generation", hours: 24, complexity: 2, architectureNodes: ["ai-services", "backend"] },
      { id: "embeddings-search", name: "Vector Embeddings Search", hours: 22, complexity: 2, architectureNodes: ["ai-services", "backend", "database"] },
      { id: "recommendations", name: "Recommendation Engine", hours: 26, complexity: 2, architectureNodes: ["ai-services", "backend", "analytics"] },
      { id: "auto-tagging", name: "Auto-Tagging & Categorization", hours: 16, complexity: 2, architectureNodes: ["ai-services", "backend"] },
      { id: "voice-transcription", name: "Voice Transcription", hours: 20, complexity: 2, architectureNodes: ["ai-services", "backend"] },
      { id: "ocr", name: "OCR (Optical Character Recognition)", hours: 18, complexity: 2, architectureNodes: ["ai-services", "backend"] },
    ],
  },
  {
    id: "real-time",
    name: "Real-Time Features",
    icon: "Radio",
    description: "Live updates and collaboration",
    features: [
      { id: "live-notifications", name: "Live Notifications", hours: 16, complexity: 1.5, architectureNodes: ["real-time", "backend", "frontend"] },
      { id: "live-chat", name: "Live Chat", hours: 24, complexity: 2, architectureNodes: ["real-time", "backend", "database"] },
      { id: "collaborative-editing", name: "Collaborative Editing", hours: 32, complexity: 2, architectureNodes: ["real-time", "backend", "frontend"] },
      { id: "live-dashboards", name: "Live Dashboards", hours: 20, complexity: 2, architectureNodes: ["real-time", "frontend", "backend"] },
      { id: "presence-indicator", name: "Presence Indicators", hours: 12, complexity: 1.5, architectureNodes: ["real-time", "backend"] },
      { id: "websocket", name: "WebSocket Infrastructure", hours: 18, complexity: 2, architectureNodes: ["real-time", "backend", "infra"] },
      { id: "multiplayer-features", name: "Multiplayer Features", hours: 36, complexity: 2, architectureNodes: ["real-time", "backend", "frontend"] },
    ],
  },
  {
    id: "infra",
    name: "Infrastructure & DevOps",
    icon: "Server",
    description: "Backend infrastructure and deployment",
    features: [
      { id: "postgres", name: "PostgreSQL Setup", hours: 8, complexity: 1, architectureNodes: ["database", "infra"] },
      { id: "supabase", name: "Supabase Integration", hours: 12, complexity: 1, architectureNodes: ["database", "backend", "infra"] },
      { id: "mysql", name: "MySQL Setup", hours: 8, complexity: 1, architectureNodes: ["database", "infra"] },
      { id: "mongo", name: "MongoDB Setup", hours: 10, complexity: 1.5, architectureNodes: ["database", "infra"] },
      { id: "redis", name: "Redis Caching", hours: 12, complexity: 1.5, architectureNodes: ["infra", "backend"] },
      { id: "cron-jobs", name: "Cron Jobs / Scheduled Tasks", hours: 10, complexity: 1, architectureNodes: ["infra", "backend"] },
      { id: "queue-system", name: "Message Queue System", hours: 16, complexity: 2, architectureNodes: ["infra", "backend"] },
      { id: "backups", name: "Automated Backups", hours: 12, complexity: 1.5, architectureNodes: ["infra", "database"] },
    ],
  },
];

// Helper to get all features as a flat array
export const getAllFeatures = (): Feature[] => {
  return featureCategories.flatMap(category => category.features);
};

// Helper to get feature by ID
export const getFeatureById = (id: string): Feature | undefined => {
  return getAllFeatures().find(feature => feature.id === id);
};

// Helper to get category by feature ID
export const getCategoryByFeatureId = (featureId: string): FeatureCategory | undefined => {
  return featureCategories.find(category =>
    category.features.some(feature => feature.id === featureId)
  );
};
