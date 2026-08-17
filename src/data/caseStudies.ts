export type CaseStudyState =
  | "default"
  | "loading"
  | "sending"
  | "success"
  | "error"
  | "offline"
  | "empty"
  | "disabled"
  | "pending";

export interface DesignToken {
  token: string;
  value: string;
}

export interface CSSVariable {
  variable: string;
  value: string;
}

export interface CaseStudyStateItem {
  name: CaseStudyState;
  description: string;
}

export interface DeviceLayoutInfo {
  device: "mobile" | "tablet" | "desktop";
  breakpoint: string;
  columns: string;
  layoutDescription: string;
  keyFeatures: string[];
}

export interface ProjectTimeline {
  duration: string;
  phases: string[];
}

export interface AccessibilityInfo {
  standards: string[];
  keyPractices: string[];
}

export interface CaseStudy {
  slug: string;
  title: string;
  tagline: string;
  techStack: string[];
  role: string;

  context: string;
  problem: string;

  constraints: string[];
  process: string[];

  designTokens: DesignToken[];
  cssVariables: CSSVariable[];

  states: CaseStudyStateItem[];

  results: string[];
  learnings: string[];

  layoutOverview: DeviceLayoutInfo[];
  timeline: ProjectTimeline;
  accessibility: AccessibilityInfo;
  targetAudience: string;
  designPhilosophy: string;
}

export const CASE_STUDIES: CaseStudy[] = [
  {
    slug: "catchat",

    title: "CatChat",

    tagline:
      "A resilient real-time chat UI designed for loading, empty, offline, and error states",

    techStack: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Socket.io",
      "Figma",
    ],

    role: "UI/UX Engineer — Product Design & Frontend",

    context:
      "CatChat is a real-time messaging prototype exploring how chat interfaces should behave beyond the happy path. The project connects product UX, Figma components, design tokens, and production-ready React implementation.",

    problem:
      "Most chat UIs are designed around successful message delivery. Real users also encounter slow networks, empty rooms, failed messages, reconnects, and partial loading. The challenge was to make every state feel intentional, understandable, and recoverable.",

    constraints: [
      "Mobile-first responsive layout with desktop expansion",
      "Real-time messaging with optimistic UI and failure recovery",
      "Explicit loading, sending, error, offline, and empty states",
      "Keyboard navigation and screen-reader-friendly interactions",
      "Design tokens mapped directly from Figma to CSS variables",
      "Reusable React components with predictable visual states",
      "Motion should communicate system status without adding distraction",
    ],

    process: [
      "Mapped the messaging journey from entering a room through sending, failing, retrying, and recovering messages",
      "Identified edge cases and defined explicit UI states before implementation",
      "Created reusable Figma components with state-driven variants",
      "Defined shared tokens for color, spacing, typography, feedback, radius, and skeleton patterns",
      "Mapped design tokens 1:1 to CSS variables to reduce design-to-code drift",
      "Built responsive React components with Tailwind CSS and state-driven styling",
      "Implemented optimistic messaging with clear rollback and retry behavior",
      "Validated keyboard navigation, focus states, semantic labels, and color contrast",
      "Refined motion to reinforce connection and system status",
    ],

    designTokens: [
      {
        token: "color/primary/500",
        value: "#0D9488",
      },
      {
        token: "color/surface/default",
        value: "#FFFFFF",
      },
      {
        token: "color/surface/subtle",
        value: "#F8FAFC",
      },
      {
        token: "color/foreground/default",
        value: "#18181B",
      },
      {
        token: "color/foreground/muted",
        value: "#71717A",
      },
      {
        token: "color/feedback/error",
        value: "#DC2626",
      },
      {
        token: "color/feedback/error-muted",
        value: "#FEE2E2",
      },
      {
        token: "color/feedback/warning",
        value: "#D97706",
      },
      {
        token: "color/feedback/warning-muted",
        value: "#FEF3C7",
      },
      {
        token: "color/feedback/success",
        value: "#16A34A",
      },
      {
        token: "color/feedback/success-muted",
        value: "#DCFCE7",
      },
      {
        token: "color/feedback/info",
        value: "#2563EB",
      },
      {
        token: "color/skeleton/base",
        value: "#E4E4E7",
      },
      {
        token: "color/skeleton/shimmer",
        value: "#A1A1AA @ 18%",
      },
      {
        token: "spacing/xs",
        value: "4px",
      },
      {
        token: "spacing/sm",
        value: "8px",
      },
      {
        token: "spacing/md",
        value: "16px",
      },
      {
        token: "spacing/lg",
        value: "24px",
      },
      {
        token: "radius/md",
        value: "8px",
      },
      {
        token: "radius/lg",
        value: "12px",
      },
      {
        token: "font/body",
        value: "Inter 16/24",
      },
      {
        token: "font/message",
        value: "Inter 14/20",
      },
    ],

    cssVariables: [
      {
        variable: "--accent",
        value: "#0d9488",
      },
      {
        variable: "--surface",
        value: "#ffffff",
      },
      {
        variable: "--surface-subtle",
        value: "#f8fafc",
      },
      {
        variable: "--foreground",
        value: "#18181b",
      },
      {
        variable: "--muted-foreground",
        value: "#71717a",
      },
      {
        variable: "--error",
        value: "#dc2626",
      },
      {
        variable: "--error-muted",
        value: "#fee2e2",
      },
      {
        variable: "--warning",
        value: "#d97706",
      },
      {
        variable: "--warning-muted",
        value: "#fef3c7",
      },
      {
        variable: "--success",
        value: "#16a34a",
      },
      {
        variable: "--success-muted",
        value: "#dcfce7",
      },
      {
        variable: "--info",
        value: "#2563eb",
      },
      {
        variable: "--spacing-md",
        value: "1rem",
      },
      {
        variable: "--radius-lg",
        value: "0.75rem",
      },
      {
        variable: "--skeleton-duration",
        value: "1.6s",
      },
      {
        variable: "--font-body",
        value: "var(--font-inter)",
      },
    ],

    states: [
      {
        name: "default",
        description:
          "Active conversation with loaded messages and a ready composer",
      },
      {
        name: "loading",
        description:
          "Skeleton placeholders preserve the conversation layout while message history and participant data load",
      },
      {
        name: "sending",
        description:
          "Optimistic message appears immediately while delivery is being confirmed by the server",
      },
      {
        name: "pending",
        description:
          "Message remains in a pending delivery state when confirmation takes longer than expected",
      },
      {
        name: "success",
        description:
          "Message is successfully delivered and transitions from optimistic state to confirmed state",
      },
      {
        name: "error",
        description:
          "Failed message remains visible with clear error feedback and an explicit retry action",
      },
      {
        name: "offline",
        description:
          "Connection loss is communicated without hiding existing messages or losing unsent content",
      },
      {
        name: "empty",
        description:
          "New conversation with focused guidance, participant context, and suggested actions",
      },
      {
        name: "disabled",
        description:
          "Composer and messaging actions are temporarily disabled while the session is unavailable or reconnecting",
      },
    ],

    results: [
      "Covered the complete chat experience across both happy-path and failure scenarios",
      "Improved perceived responsiveness through skeleton loading and optimistic interaction",
      "Made failed messages recoverable through explicit retry and rollback states",
      "Established shared design tokens between Figma and the React implementation",
      "Integrated accessibility into component states instead of treating it as final QA",
    ],

    learnings: [
      "Production-ready UI is defined by its edge cases as much as its default state",
      "Optimistic UI needs equally intentional rollback and failure states",
      "State mapping before implementation exposes missing product decisions early",
      "Shared tokens create a stronger bridge between design and frontend code",
      "Micro-interactions should communicate system status rather than simply add motion",
    ],

    layoutOverview: [
      {
        device: "mobile",
        breakpoint: "390px",
        columns: "1 column",
        layoutDescription:
          "Full-width single-column chat view with bottom-anchored composer. Messages stack vertically with touch-optimized spacing.",
        keyFeatures: [
          "Bottom-anchored message composer with safe-area inset",
          "Full-width message bubbles with swipe-to-reply gesture area",
          "Collapsible header showing participant info and connection status",
          "Pull-to-load older messages with skeleton feedback",
        ],
      },
      {
        device: "tablet",
        breakpoint: "768px",
        columns: "2 columns",
        layoutDescription:
          "Split-pane layout with conversation list on the left and active chat on the right. Both panes remain visible simultaneously.",
        keyFeatures: [
          "Persistent sidebar with conversation list and search",
          "Active chat occupies the remaining space",
          "Resizable pane divider for user preference",
          "Participant details accessible via slide-over panel",
        ],
      },
      {
        device: "desktop",
        breakpoint: "1280px",
        columns: "3 panes",
        layoutDescription:
          "Three-pane layout: conversation list, active chat, and participant/details panel. All context is visible without navigation.",
        keyFeatures: [
          "Fixed sidebar for conversation navigation and search",
          "Central chat pane with expanded message actions on hover",
          "Right panel for participant details, shared media, and pinned messages",
          "Keyboard shortcuts for switching conversations and actions",
        ],
      },
    ],

    timeline: {
      duration: "4 weeks",
      phases: [
        "State mapping & edge-case identification",
        "Figma component design with state variants",
        "Design token definition & CSS variable mapping",
        "React component implementation",
        "Accessibility audit & motion refinement",
      ],
    },

    accessibility: {
      standards: ["WCAG 2.1 AA", "ARIA Live Regions"],
      keyPractices: [
        "Screen-reader announcements for new messages and status changes",
        "Keyboard navigation between conversations and message actions",
        "Focus management when entering and leaving chat views",
        "High-contrast message states with non-color status indicators",
        "Reduced-motion support for all animations",
      ],
    },

    targetAudience: "Messaging product teams building resilient real-time chat interfaces",

    designPhilosophy:
      "Every state is a design decision. CatChat treats loading, failure, and recovery as first-class interface states rather than afterthoughts — ensuring users always understand what happened, what is happening, and what they can do next.",
  },

  {
    slug: "redesign-project",

    title: "Redesign Project",

    tagline:
      "Transforming a fragmented B2B dashboard into a scalable, token-driven design system",

    techStack: [
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Figma",
      "Storybook",
      "Design Tokens",
    ],

    role: "UI/UX Engineer — Design System & Frontend Implementation",

    context:
      "A B2B analytics dashboard redesign focused on reducing visual inconsistency and creating a reusable component system that could scale across product surfaces. The work connected Figma design decisions with semantic tokens, React components, and Storybook.",

    problem:
      "The existing dashboard had accumulated inconsistent spacing, duplicated styles, ad-hoc colors, and undocumented component states. Designers and engineers repeatedly solved the same UI problems, making the product harder to scale and maintain.",

    constraints: [
      "Incremental migration without a full application rewrite",
      "Must integrate with the existing React and TypeScript codebase",
      "Reusable component variants without unnecessary prop complexity",
      "Design tokens must work consistently across Figma and CSS",
      "Dark mode considered from the beginning",
      "Interactive before-and-after demonstrations for stakeholders",
      "Responsive and accessible component behavior",
    ],

    process: [
      "Audited existing screens and catalogued repeated patterns and inconsistencies",
      "Grouped raw visual values into semantic roles such as background, foreground, accent, border, and feedback",
      "Defined a scalable token system for color, spacing, typography, radius, and elevation",
      "Created Figma components with variants aligned to the React component API",
      "Defined default, hover, focus, disabled, loading, error, and empty states",
      "Built reusable Button, Input, Card, Badge, and supporting components",
      "Connected Tailwind utilities to semantic CSS variables instead of hard-coded values",
      "Built an interactive Storybook playground for design review and QA",
      "Validated responsive behavior, keyboard navigation, focus visibility, and color contrast",
      "Used the component library to identify visual differences between Figma and production",
    ],

    designTokens: [
      {
        token: "color/neutral/900",
        value: "#18181B",
      },
      {
        token: "color/neutral/700",
        value: "#3F3F46",
      },
      {
        token: "color/neutral/500",
        value: "#71717A",
      },
      {
        token: "color/accent/500",
        value: "#0D9488",
      },
      {
        token: "color/background/default",
        value: "#FFFFFF",
      },
      {
        token: "color/background/subtle",
        value: "#F8FAFC",
      },
      {
        token: "color/border/default",
        value: "#E4E4E7",
      },
      {
        token: "color/feedback/error",
        value: "#DC2626",
      },
      {
        token: "color/feedback/error-muted",
        value: "#FEE2E2",
      },
      {
        token: "color/feedback/warning",
        value: "#D97706",
      },
      {
        token: "color/feedback/warning-muted",
        value: "#FEF3C7",
      },
      {
        token: "color/feedback/success",
        value: "#16A34A",
      },
      {
        token: "color/feedback/success-muted",
        value: "#DCFCE7",
      },
      {
        token: "color/feedback/info",
        value: "#2563EB",
      },
      {
        token: "color/skeleton/base",
        value: "#E4E4E7",
      },
      {
        token: "color/skeleton/shimmer",
        value: "#A1A1AA @ 18%",
      },
      {
        token: "spacing/scale",
        value: "4 · 8 · 16 · 24 · 32 · 48",
      },
      {
        token: "radius/sm",
        value: "6px",
      },
      {
        token: "radius/md",
        value: "8px",
      },
      {
        token: "radius/lg",
        value: "12px",
      },
      {
        token: "type/body",
        value: "16px / 24px",
      },
      {
        token: "type/heading-lg",
        value: "32px / 1.2 / -0.02em",
      },
      {
        token: "shadow/elevated",
        value: "0 8px 30px rgba(0,0,0,0.08)",
      },
    ],

    cssVariables: [
      {
        variable: "--foreground",
        value: "#18181b",
      },
      {
        variable: "--foreground-muted",
        value: "#71717a",
      },
      {
        variable: "--background",
        value: "#ffffff",
      },
      {
        variable: "--background-subtle",
        value: "#f8fafc",
      },
      {
        variable: "--border",
        value: "#e4e4e7",
      },
      {
        variable: "--accent",
        value: "#0d9488",
      },
      {
        variable: "--error",
        value: "#dc2626",
      },
      {
        variable: "--error-muted",
        value: "#fee2e2",
      },
      {
        variable: "--warning",
        value: "#d97706",
      },
      {
        variable: "--warning-muted",
        value: "#fef3c7",
      },
      {
        variable: "--success",
        value: "#16a34a",
      },
      {
        variable: "--success-muted",
        value: "#dcfce7",
      },
      {
        variable: "--info",
        value: "#2563eb",
      },
      {
        variable: "--spacing-unit",
        value: "0.25rem",
      },
      {
        variable: "--text-heading-lg",
        value: "2rem / 1.2",
      },
      {
        variable: "--shadow-elevated",
        value: "0 8px 30px rgb(0 0 0 / 8%)",
      },
      {
        variable: "--skeleton-shimmer",
        value: "gradient animation",
      },
    ],

    states: [
      {
        name: "default",
        description:
          "Populated dashboard with charts, metrics, filters, tables, and fully interactive components",
      },
      {
        name: "loading",
        description:
          "Shimmer placeholders preserve dashboard structure while asynchronous data resolves",
      },
      {
        name: "pending",
        description:
          "Component action is waiting for server confirmation while preserving the user's current context",
      },
      {
        name: "sending",
        description:
          "Interactive controls provide immediate feedback while a mutation or form submission is being processed",
      },
      {
        name: "success",
        description:
          "Completed actions provide concise confirmation without interrupting the dashboard workflow",
      },
      {
        name: "error",
        description:
          "Section-level or component-level errors explain the problem and provide a clear recovery action",
      },
      {
        name: "empty",
        description:
          "No-data state explains the situation and guides users toward the next meaningful action",
      },
      {
        name: "disabled",
        description:
          "Controls become visually and semantically disabled when an action is unavailable or prerequisites are missing",
      },
    ],

    results: [
      "Unified 40+ ad-hoc visual styles into a semantic token system",
      "Created reusable components shared across multiple product surfaces",
      "Reduced visual drift between Figma designs and production React components",
      "Made component states explicit instead of solving them independently per screen",
      "Improved design reviews with an interactive Storybook playground",
      "Established a scalable foundation for responsive UI and dark mode",
    ],

    learnings: [
      "Semantic tokens are more maintainable than collections of raw visual values",
      "A design system should encode behavior and states, not just appearance",
      "Aligning Figma variants with React component states creates a stronger design-to-code workflow",
      "Interactive Storybook demos communicate implementation quality better than static screenshots",
      "Incremental migration is often more practical than rebuilding an existing product",
      "Accessibility and responsive behavior belong at the component level",
    ],

    layoutOverview: [
      {
        device: "mobile",
        breakpoint: "390px",
        columns: "1 column",
        layoutDescription:
          "Stacked single-column dashboard with collapsible sections. Charts and metrics reorganize into scrollable vertical cards.",
        keyFeatures: [
          "Collapsible metric cards for progressive disclosure",
          "Full-width charts with horizontal scroll for data tables",
          "Bottom navigation for section switching",
          "Touch-friendly filter chips and action buttons",
        ],
      },
      {
        device: "tablet",
        breakpoint: "768px",
        columns: "2 columns",
        layoutDescription:
          "Two-column grid with primary metrics and charts filling the main area. Sidebar navigation collapses into a top bar.",
        keyFeatures: [
          "2-column metric grid with balanced card sizing",
          "Side-by-side chart comparisons",
          "Collapsible sidebar for navigation and filters",
          "Inline editing for quick data modifications",
        ],
      },
      {
        device: "desktop",
        breakpoint: "1280px",
        columns: "Multi-column grid",
        layoutDescription:
          "Full dashboard layout with persistent sidebar navigation, multi-column metric grid, and expandable detail panels.",
        keyFeatures: [
          "Persistent sidebar with navigation and global filters",
          "Multi-column metric grid with drag-to-reorder",
          "Expandable chart panels with full-screen mode",
          "Data table with sortable columns and inline actions",
        ],
      },
    ],

    timeline: {
      duration: "6 weeks",
      phases: [
        "Visual audit & inconsistency cataloging",
        "Semantic token system definition",
        "Figma component library creation",
        "React component implementation & Storybook",
        "Incremental migration & QA validation",
        "Dark mode & responsive testing",
      ],
    },

    accessibility: {
      standards: ["WCAG 2.1 AA", "WAI-ARIA Patterns"],
      keyPractices: [
        "Focus-visible indicators on all interactive components",
        "Color contrast validation across light and dark themes",
        "Keyboard-navigable data tables with row selection",
        "Semantic HTML structure for dashboard sections",
        "Screen-reader-friendly chart summaries and data labels",
      ],
    },

    targetAudience: "Product teams maintaining B2B analytics dashboards at scale",

    designPhilosophy:
      "A design system is only as strong as its weakest inconsistency. This redesign replaces ad-hoc visual decisions with semantic tokens that encode meaning — ensuring every component speaks the same visual language across the entire product.",
  },

  {
    slug: "shopflow-ecommerce",

    title: "ShopFlow",

    tagline:
      "Designing a conversion-focused e-commerce experience from product discovery to checkout",

    techStack: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Figma",
      "Stripe",
    ],

    role: "UI/UX Engineer — Product Design & Frontend",

    context:
      "ShopFlow is a modern e-commerce concept focused on making product discovery, comparison, and checkout feel fast and predictable across mobile and desktop.",

    problem:
      "The shopping journey contained too many competing decisions. Users had to move between filters, product details, variants, cart updates, and checkout without always understanding what had changed or what action was required next.",

    constraints: [
      "Mobile-first shopping experience with responsive desktop layouts",
      "Large product catalog with filtering, sorting, and search",
      "Variant selection must not create confusing product states",
      "Cart updates should feel immediate without hiding network failures",
      "Checkout should minimize unnecessary steps and cognitive load",
      "Product imagery must remain performant on slower connections",
      "All purchasing interactions must remain keyboard accessible",
    ],

    process: [
      "Mapped the complete shopping journey from product discovery to completed checkout",
      "Identified friction points across search, filters, product details, cart, and checkout",
      "Designed reusable product-card, filter, product-detail, cart, and checkout components",
      "Defined component states for unavailable products, loading images, stock changes, and failed cart updates",
      "Created responsive Figma layouts for mobile, tablet, and desktop breakpoints",
      "Established semantic tokens for product surfaces, pricing, promotional states, and feedback",
      "Implemented URL-driven filters to make product discovery shareable and browser-friendly",
      "Added optimistic cart interactions with rollback when server updates fail",
      "Designed checkout validation and recovery states before implementation",
      "Validated touch targets, keyboard navigation, focus states, and responsive behavior",
    ],

    designTokens: [
      {
        token: "color/brand/500",
        value: "#0D9488",
      },
      {
        token: "color/background/default",
        value: "#FFFFFF",
      },
      {
        token: "color/background/subtle",
        value: "#F8FAFC",
      },
      {
        token: "color/foreground/default",
        value: "#18181B",
      },
      {
        token: "color/foreground/muted",
        value: "#71717A",
      },
      {
        token: "color/price/default",
        value: "#18181B",
      },
      {
        token: "color/promotion",
        value: "#DC2626",
      },
      {
        token: "color/success",
        value: "#16A34A",
      },
      {
        token: "color/error",
        value: "#DC2626",
      },
      {
        token: "color/border",
        value: "#E4E4E7",
      },
      {
        token: "spacing/product-grid",
        value: "16px / 24px",
      },
      {
        token: "radius/card",
        value: "12px",
      },
      {
        token: "radius/button",
        value: "10px",
      },
      {
        token: "type/product-title",
        value: "16px / 24px",
      },
      {
        token: "type/price",
        value: "20px / 28px / 600",
      },
    ],

    cssVariables: [
      {
        variable: "--brand",
        value: "#0d9488",
      },
      {
        variable: "--background",
        value: "#ffffff",
      },
      {
        variable: "--background-subtle",
        value: "#f8fafc",
      },
      {
        variable: "--foreground",
        value: "#18181b",
      },
      {
        variable: "--foreground-muted",
        value: "#71717a",
      },
      {
        variable: "--price",
        value: "#18181b",
      },
      {
        variable: "--promotion",
        value: "#dc2626",
      },
      {
        variable: "--success",
        value: "#16a34a",
      },
      {
        variable: "--error",
        value: "#dc2626",
      },
      {
        variable: "--border",
        value: "#e4e4e7",
      },
      {
        variable: "--radius-card",
        value: "0.75rem",
      },
      {
        variable: "--radius-button",
        value: "0.625rem",
      },
    ],

    states: [
      {
        name: "default",
        description:
          "Product listing with available products, active filters, pricing, variants, and add-to-cart actions",
      },
      {
        name: "loading",
        description:
          "Product skeletons preserve grid structure while catalog data, pricing, and imagery load",
      },
      {
        name: "pending",
        description:
          "Cart or checkout action is waiting for server confirmation while preserving the current product state",
      },
      {
        name: "sending",
        description:
          "Checkout submission provides immediate feedback while the order request is being processed",
      },
      {
        name: "success",
        description:
          "Successful cart updates and completed checkout provide clear confirmation and the next recommended action",
      },
      {
        name: "error",
        description:
          "Cart, payment, inventory, or checkout failure explains the issue while preserving recoverable user input",
      },
      {
        name: "offline",
        description:
          "Network interruption prevents remote actions while preserving cart context and allowing recovery after reconnection",
      },
      {
        name: "empty",
        description:
          "Empty cart or no-result search state provides clear guidance toward continuing product discovery",
      },
      {
        name: "disabled",
        description:
          "Purchase actions are disabled when products are unavailable, variants are incomplete, or checkout requirements are missing",
      },
    ],

    results: [
      "Created a consistent shopping journey from discovery through checkout",
      "Reduced interaction friction by keeping filters, sorting, and product state predictable",
      "Made cart failures recoverable without losing user intent",
      "Established reusable product and commerce components for future expansion",
      "Designed responsive patterns that prioritize mobile shopping behavior",
    ],

    learnings: [
      "E-commerce UX is often about reducing decision friction rather than adding more features",
      "URL-driven filters make discovery states easier to understand, share, and revisit",
      "Optimistic cart updates need a visible recovery path when inventory or network state changes",
      "Product cards should communicate enough information without becoming miniature product pages",
    ],

    layoutOverview: [
      {
        device: "mobile",
        breakpoint: "390px",
        columns: "1 column",
        layoutDescription:
          "Single-column product feed optimized for thumb-reach browsing. Sticky cart summary and bottom-sheet filters.",
        keyFeatures: [
          "Vertical product card feed with lazy-loaded images",
          "Bottom-sheet filter panel with swipe-to-dismiss",
          "Sticky mini-cart indicator with item count",
          "Full-screen product detail with gesture navigation",
        ],
      },
      {
        device: "tablet",
        breakpoint: "768px",
        columns: "2 columns",
        layoutDescription:
          "Two-column product grid with persistent filter sidebar. Product details open in expanded view without leaving the listing.",
        keyFeatures: [
          "2-column product grid with consistent card heights",
          "Sidebar filter panel visible by default",
          "Quick-view product modal for fast comparison",
          "Cart drawer slides in from the right edge",
        ],
      },
      {
        device: "desktop",
        breakpoint: "1280px",
        columns: "3–4 columns",
        layoutDescription:
          "Multi-column product grid with advanced filtering, sorting, and a persistent cart sidebar for seamless shopping flow.",
        keyFeatures: [
          "3 to 4 column responsive product grid",
          "Persistent sidebar with advanced filters and sort",
          "Hover-to-preview product variant switcher",
          "Sticky cart sidebar with real-time totals",
        ],
      },
    ],

    timeline: {
      duration: "5 weeks",
      phases: [
        "Shopping journey mapping & friction analysis",
        "Component design for product, cart, and checkout flows",
        "Design token system for commerce surfaces",
        "React implementation with optimistic cart",
        "Checkout validation & responsive QA",
      ],
    },

    accessibility: {
      standards: ["WCAG 2.1 AA"],
      keyPractices: [
        "Keyboard-navigable product grid with arrow-key support",
        "Screen-reader-friendly product card labels with price and availability",
        "Touch targets meet minimum 44×44px for all purchase actions",
        "Focus management during cart updates and checkout transitions",
        "Color-independent stock and promotion indicators",
      ],
    },

    targetAudience: "E-commerce teams building conversion-focused shopping experiences",

    designPhilosophy:
      "Great shopping UX removes friction, not features. ShopFlow prioritizes clarity at every decision point — from variant selection to checkout — so users always know what they are buying, what it costs, and what happens next.",
  },

  {
    slug: "fintrack-fintech",

    title: "FinTrack",

    tagline:
      "Making personal finance data easier to understand through hierarchy, trust, and progressive disclosure",

    techStack: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Figma",
      "Recharts",
    ],

    role: "UI/UX Engineer — Product Design & Frontend",

    context:
      "FinTrack is a personal finance dashboard concept designed to help users understand spending, account balances, and financial activity without overwhelming them with raw data.",

    problem:
      "Financial dashboards often expose too much information at once. Users need to understand what changed, why it changed, and what requires attention without navigating through multiple dense tables and charts.",

    constraints: [
      "Financial information must have strong visual hierarchy",
      "Charts need accessible text alternatives",
      "Sensitive information should support privacy-friendly presentation",
      "Transactions can contain loading, pending, failed, and reversed states",
      "Dashboard must work across mobile and desktop",
      "Dense data tables must remain usable on small screens",
      "Color cannot be the only indicator of financial status",
    ],

    process: [
      "Mapped the primary financial questions users need answered on the dashboard",
      "Grouped information into balance, spending, transactions, and insights",
      "Designed an overview-first information hierarchy before introducing detailed analytics",
      "Created transaction components with explicit pending, completed, failed, and reversed states",
      "Designed responsive charts with accessible labels and summaries",
      "Introduced semantic tokens for positive, negative, neutral, and warning financial states",
      "Created privacy patterns for hiding and revealing sensitive account information",
      "Designed table-to-card transformations for mobile layouts",
      "Built reusable dashboard primitives and data visualization containers",
      "Validated keyboard navigation, contrast, focus visibility, and non-color status indicators",
    ],

    designTokens: [
      {
        token: "color/financial/positive",
        value: "#16A34A",
      },
      {
        token: "color/financial/negative",
        value: "#DC2626",
      },
      {
        token: "color/financial/neutral",
        value: "#71717A",
      },
      {
        token: "color/financial/pending",
        value: "#D97706",
      },
      {
        token: "color/background",
        value: "#FFFFFF",
      },
      {
        token: "color/surface",
        value: "#F8FAFC",
      },
      {
        token: "color/foreground",
        value: "#18181B",
      },
      {
        token: "color/border",
        value: "#E4E4E7",
      },
      {
        token: "spacing/dashboard",
        value: "16px / 24px / 32px",
      },
      {
        token: "radius/card",
        value: "16px",
      },
      {
        token: "type/balance",
        value: "32px / 40px / 600",
      },
    ],

    cssVariables: [
      {
        variable: "--financial-positive",
        value: "#16a34a",
      },
      {
        variable: "--financial-negative",
        value: "#dc2626",
      },
      {
        variable: "--financial-pending",
        value: "#d97706",
      },
      {
        variable: "--financial-neutral",
        value: "#71717a",
      },
      {
        variable: "--background",
        value: "#ffffff",
      },
      {
        variable: "--surface",
        value: "#f8fafc",
      },
      {
        variable: "--foreground",
        value: "#18181b",
      },
      {
        variable: "--border",
        value: "#e4e4e7",
      },
      {
        variable: "--radius-card",
        value: "1rem",
      },
    ],

    states: [
      {
        name: "default",
        description:
          "Dashboard with current balances, spending insights, charts, and recent transactions",
      },
      {
        name: "loading",
        description:
          "Structured skeleton dashboard preserves hierarchy while account and transaction data resolves",
      },
      {
        name: "pending",
        description:
          "Financial transaction is awaiting confirmation from the connected account or payment provider",
      },
      {
        name: "sending",
        description:
          "Transfer or account action is being submitted while the interface prevents accidental duplicate actions",
      },
      {
        name: "success",
        description:
          "Completed financial action provides clear confirmation, updated status, and relevant next steps",
      },
      {
        name: "error",
        description:
          "Account or transaction failure explains what went wrong while preserving the user's context",
      },
      {
        name: "offline",
        description:
          "Connection loss clearly indicates that financial data may be temporarily stale without presenting it as current",
      },
      {
        name: "empty",
        description:
          "New account state guides users through connecting or adding their first financial source",
      },
      {
        name: "disabled",
        description:
          "Financial actions are disabled when an account is unavailable, verification is incomplete, or required information is missing",
      },
    ],

    results: [
      "Created a clearer hierarchy between financial overview and detailed transaction data",
      "Made transaction status understandable without relying solely on color",
      "Improved mobile usability by transforming dense tables into readable transaction cards",
      "Established reusable financial status patterns across dashboard components",
      "Designed charts with accessible summaries rather than relying only on visual graphics",
    ],

    learnings: [
      "Financial interfaces need to communicate confidence and clarity before visual sophistication",
      "Progressive disclosure helps users understand complex financial information without overload",
      "Accessibility is especially important when color represents positive or negative financial changes",
      "Sensitive information needs dedicated interaction patterns rather than being treated as ordinary text",
    ],

    layoutOverview: [
      {
        device: "mobile",
        breakpoint: "390px",
        columns: "1 column",
        layoutDescription:
          "Single-column dashboard with balance hero card, scrollable spending categories, and transaction list with pull-to-refresh.",
        keyFeatures: [
          "Balance hero card with privacy toggle",
          "Horizontal scroll for spending category chips",
          "Transaction cards replace data tables on small screens",
          "Bottom tab navigation between dashboard, transactions, and insights",
        ],
      },
      {
        device: "tablet",
        breakpoint: "768px",
        columns: "2 columns",
        layoutDescription:
          "Two-column layout with account overview and charts on the left, transaction feed on the right. Insights panel available via tab.",
        keyFeatures: [
          "Side-by-side balance overview and spending chart",
          "Transaction list with inline status indicators",
          "Tabbed navigation between dashboard and insights",
          "Collapsible account selector for multi-account users",
        ],
      },
      {
        device: "desktop",
        breakpoint: "1280px",
        columns: "3 columns",
        layoutDescription:
          "Full dashboard layout with sidebar navigation, central analytics area with charts and metrics, and right panel for transaction details.",
        keyFeatures: [
          "Persistent sidebar with account navigation and quick actions",
          "Central area with interactive charts and metric cards",
          "Right panel for transaction details and filtering",
          "Privacy mode toggle accessible from header",
        ],
      },
    ],

    timeline: {
      duration: "5 weeks",
      phases: [
        "Financial UX research & question mapping",
        "Information hierarchy & progressive disclosure design",
        "Figma component design with financial state variants",
        "React implementation with data visualization",
        "Privacy patterns, accessibility, and responsive QA",
      ],
    },

    accessibility: {
      standards: ["WCAG 2.1 AA", "ARIA Widgets"],
      keyPractices: [
        "Non-color indicators for positive, negative, and pending financial states",
        "Accessible chart alternatives with text summaries",
        "Privacy toggle with screen-reader announcement",
        "Keyboard-navigable transaction list with detail expansion",
        "High-contrast mode support for financial status indicators",
      ],
    },

    targetAudience: "Fintech teams building personal finance dashboards for everyday users",

    designPhilosophy:
      "Financial data should inform, not overwhelm. FinTrack uses progressive disclosure and strong visual hierarchy to answer the questions users actually have — what changed, why it matters, and what needs attention — without burying them in raw numbers.",
  },

  {
    slug: "medicare-appointments",

    title: "MediCare",

    tagline:
      "Simplifying healthcare appointment booking through progressive forms and clear decision points",

    techStack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Figma"],

    role: "UI/UX Engineer — UX Design & Frontend",

    context:
      "MediCare is a healthcare appointment booking concept focused on reducing the complexity of finding a provider, selecting a time, and completing an appointment request.",

    problem:
      "Appointment booking often combines search, provider information, insurance details, date selection, and personal information into one long flow. This can create cognitive overload and make errors difficult to recover from.",

    constraints: [
      "Multi-step booking flow must work on mobile",
      "Forms need clear validation and recovery behavior",
      "Appointment availability can change asynchronously",
      "Sensitive information requires careful visual treatment",
      "Users should be able to review information before submission",
      "Keyboard and screen-reader navigation must remain predictable",
      "The interface should avoid unnecessary medical jargon",
    ],

    process: [
      "Mapped the appointment journey from provider discovery to confirmation",
      "Separated provider search, appointment selection, personal information, and review into focused steps",
      "Designed a progress indicator that communicates both current and completed steps",
      "Created reusable form components with explicit validation and error states",
      "Designed appointment availability states for loading, unavailable, and changed time slots",
      "Created provider cards that prioritize specialty, availability, location, and essential information",
      "Designed a review step so users can verify appointment details before submission",
      "Added recovery paths for expired sessions and unavailable appointment slots",
      "Validated forms with keyboard-only navigation and screen-reader-friendly labels",
      "Tested responsive behavior across narrow mobile and desktop layouts",
    ],

    designTokens: [
      {
        token: "color/brand/500",
        value: "#0D9488",
      },
      {
        token: "color/health/success",
        value: "#16A34A",
      },
      {
        token: "color/health/warning",
        value: "#D97706",
      },
      {
        token: "color/health/error",
        value: "#DC2626",
      },
      {
        token: "color/background",
        value: "#FFFFFF",
      },
      {
        token: "color/surface-subtle",
        value: "#F8FAFC",
      },
      {
        token: "color/border",
        value: "#D4D4D8",
      },
      {
        token: "spacing/form",
        value: "8 · 16 · 24 · 32px",
      },
      {
        token: "radius/input",
        value: "8px",
      },
      {
        token: "radius/card",
        value: "12px",
      },
      {
        token: "type/form-label",
        value: "14px / 20px / 500",
      },
    ],

    cssVariables: [
      {
        variable: "--brand",
        value: "#0d9488",
      },
      {
        variable: "--health-success",
        value: "#16a34a",
      },
      {
        variable: "--health-warning",
        value: "#d97706",
      },
      {
        variable: "--health-error",
        value: "#dc2626",
      },
      {
        variable: "--background",
        value: "#ffffff",
      },
      {
        variable: "--surface-subtle",
        value: "#f8fafc",
      },
      {
        variable: "--border",
        value: "#d4d4d8",
      },
      {
        variable: "--radius-input",
        value: "0.5rem",
      },
      {
        variable: "--radius-card",
        value: "0.75rem",
      },
    ],

    states: [
      {
        name: "default",
        description:
          "Appointment flow with available providers, valid form fields, and selectable appointment slots",
      },
      {
        name: "loading",
        description:
          "Provider, availability, and appointment skeletons maintain structure while healthcare data resolves",
      },
      {
        name: "pending",
        description:
          "Appointment request is awaiting confirmation while preventing duplicate submissions",
      },
      {
        name: "sending",
        description:
          "Booking form is being submitted with clear progress feedback and preserved appointment information",
      },
      {
        name: "success",
        description:
          "Appointment is successfully confirmed with date, provider, location, and clear next steps",
      },
      {
        name: "error",
        description:
          "Form or booking error explains the issue and preserves entered information whenever possible",
      },
      {
        name: "offline",
        description:
          "Network interruption prevents appointment actions while protecting entered form information from being lost",
      },
      {
        name: "empty",
        description:
          "No providers or appointments match the search, with alternative filters and recovery actions",
      },
      {
        name: "disabled",
        description:
          "Booking controls are disabled when required information is incomplete or an appointment slot is no longer available",
      },
    ],

    results: [
      "Reduced cognitive load by splitting appointment booking into focused steps",
      "Created reusable form and validation patterns for healthcare workflows",
      "Made changing appointment availability recoverable instead of forcing users to restart",
      "Improved mobile form usability through clearer hierarchy and touch-friendly controls",
      "Built accessibility into the booking flow from the initial design stage",
    ],

    learnings: [
      "Complex forms become easier when each step answers one clear user question",
      "Error recovery should preserve user input whenever it is safe to do so",
      "Progress indicators work best when they communicate both position and completion",
      "Healthcare interfaces benefit from calm visual hierarchy and plain language",
    ],

    layoutOverview: [
      {
        device: "mobile",
        breakpoint: "390px",
        columns: "1 column",
        layoutDescription:
          "Single-column stepped form flow with one question per screen. Progress indicator at top, navigation buttons at bottom.",
        keyFeatures: [
          "One question per screen to reduce cognitive load",
          "Sticky progress bar showing current step and completion",
          "Bottom-anchored navigation with back and next buttons",
          "Full-screen provider cards with tap-to-select",
        ],
      },
      {
        device: "tablet",
        breakpoint: "768px",
        columns: "2 columns",
        layoutDescription:
          "Split view with form steps on the left and contextual information or appointment summary on the right.",
        keyFeatures: [
          "Persistent appointment summary in the right panel",
          "Provider search with grid layout for results",
          "Date picker with calendar and time slot grid",
          "Step navigation via sidebar progress indicator",
        ],
      },
      {
        device: "desktop",
        breakpoint: "1280px",
        columns: "Centered form + sidebar",
        layoutDescription:
          "Centered form container with a fixed sidebar showing appointment summary, progress, and contextual help.",
        keyFeatures: [
          "Centered form container with max-width constraint",
          "Fixed sidebar with live appointment summary",
          "Horizontal step indicator with clickable completed steps",
          "Inline validation with contextual help tooltips",
        ],
      },
    ],

    timeline: {
      duration: "4 weeks",
      phases: [
        "Appointment journey mapping & step decomposition",
        "Form component design with validation states",
        "Provider card & availability component design",
        "React implementation with progressive form flow",
        "Accessibility audit & responsive form testing",
      ],
    },

    accessibility: {
      standards: ["WCAG 2.1 AA", "ARIA Forms"],
      keyPractices: [
        "Predictable keyboard navigation through multi-step form",
        "Screen-reader-friendly form labels and error announcements",
        "Focus management when transitioning between form steps",
        "Plain language for medical terminology and instructions",
        "Time slot selection accessible via keyboard arrow navigation",
      ],
    },

    targetAudience: "Healthcare platforms simplifying appointment booking for patients",

    designPhilosophy:
      "Healthcare booking should feel calm, not clinical. MediCare reduces cognitive overload by presenting one clear decision at a time, preserving context through persistent summaries, and using plain language that patients actually understand.",
  },

  {
    slug: "triply-travel",

    title: "Triply",

    tagline:
      "Designing a flexible travel booking flow for search, comparison, and confident decision-making",

    techStack: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Figma",
      "Mapbox",
    ],

    role: "UI/UX Engineer — Product Design & Frontend",

    context:
      "Triply is a travel planning and booking concept that combines destination search, accommodation discovery, comparison, and booking into a responsive experience.",

    problem:
      "Travel decisions involve many variables at once: location, dates, price, ratings, amenities, and availability. The interface needed to support exploration without making comparison feel overwhelming.",

    constraints: [
      "Search experience must support flexible dates and destinations",
      "Map and list views need to stay synchronized",
      "Filters should remain usable on small screens",
      "Price and availability can change during the booking process",
      "Users need to compare multiple accommodation options",
      "Image-heavy interfaces must remain performant",
      "Booking errors should not discard previous selections",
    ],

    process: [
      "Mapped the travel discovery journey from destination search to booking confirmation",
      "Designed synchronized map and list interactions for accommodation discovery",
      "Created filter patterns that adapt between desktop sidebar and mobile sheet",
      "Designed accommodation cards with clear pricing, rating, location, and availability hierarchy",
      "Created comparison patterns for users evaluating multiple properties",
      "Defined loading states for search results, maps, images, and availability",
      "Designed price-change and availability-change recovery states",
      "Created a booking summary that remains visible throughout the checkout flow",
      "Implemented responsive layouts across search, property detail, and booking screens",
      "Validated keyboard navigation, focus management, touch targets, and responsive behavior",
    ],

    designTokens: [
      {
        token: "color/brand/500",
        value: "#0D9488",
      },
      {
        token: "color/travel/highlight",
        value: "#F97316",
      },
      {
        token: "color/rating",
        value: "#D97706",
      },
      {
        token: "color/success",
        value: "#16A34A",
      },
      {
        token: "color/error",
        value: "#DC2626",
      },
      {
        token: "color/background",
        value: "#FFFFFF",
      },
      {
        token: "color/surface-subtle",
        value: "#F8FAFC",
      },
      {
        token: "color/border",
        value: "#E4E4E7",
      },
      {
        token: "spacing/search",
        value: "12 · 16 · 24px",
      },
      {
        token: "radius/property-card",
        value: "16px",
      },
      {
        token: "radius/filter",
        value: "999px",
      },
    ],

    cssVariables: [
      {
        variable: "--brand",
        value: "#0d9488",
      },
      {
        variable: "--travel-highlight",
        value: "#f97316",
      },
      {
        variable: "--rating",
        value: "#d97706",
      },
      {
        variable: "--success",
        value: "#16a34a",
      },
      {
        variable: "--error",
        value: "#dc2626",
      },
      {
        variable: "--background",
        value: "#ffffff",
      },
      {
        variable: "--surface-subtle",
        value: "#f8fafc",
      },
      {
        variable: "--border",
        value: "#e4e4e7",
      },
      {
        variable: "--radius-card",
        value: "1rem",
      },
    ],

    states: [
      {
        name: "default",
        description:
          "Search results display synchronized map and accommodation cards with active filters and current availability",
      },
      {
        name: "loading",
        description:
          "Search results, maps, property images, and availability skeletons preserve layout while travel data resolves",
      },
      {
        name: "pending",
        description:
          "Reservation or availability request is awaiting confirmation while preserving the selected property and dates",
      },
      {
        name: "sending",
        description:
          "Booking request is being submitted with clear progress feedback and duplicate-action prevention",
      },
      {
        name: "success",
        description:
          "Booking is successfully confirmed with reservation details, dates, property information, and next steps",
      },
      {
        name: "error",
        description:
          "Booking or availability error explains what changed and provides a clear recovery action",
      },
      {
        name: "offline",
        description:
          "Network interruption preserves search criteria and selected properties while clearly indicating that availability may be outdated",
      },
      {
        name: "empty",
        description:
          "No matching accommodation results with suggestions to broaden dates, destination, or filters",
      },
      {
        name: "disabled",
        description:
          "Booking and search actions are disabled when required dates, guests, or property selections are incomplete",
      },
    ],

    results: [
      "Created a cohesive discovery-to-booking journey across multiple interaction modes",
      "Reduced comparison friction with clearer accommodation information hierarchy",
      "Made map and list exploration feel like two views of the same search",
      "Designed booking recovery states that preserve user intent when availability changes",
      "Established responsive filter and comparison patterns for mobile and desktop",
    ],

    learnings: [
      "Travel products need to support exploration and decision-making simultaneously",
      "Comparison interfaces should expose meaningful differences instead of simply showing more data",
      "Synchronizing multiple views requires a clear shared interaction model",
      "Dynamic availability needs to be treated as a normal product state rather than an exceptional error",
    ],

    layoutOverview: [
      {
        device: "mobile",
        breakpoint: "390px",
        columns: "1 column",
        layoutDescription:
          "Single-column search-first experience with swipeable property cards. Map view toggles to full-screen overlay.",
        keyFeatures: [
          "Search bar with destination autocomplete at top",
          "Swipeable property cards in vertical feed",
          "Full-screen map toggle with property pins",
          "Bottom-sheet filters with swipe-to-dismiss",
        ],
      },
      {
        device: "tablet",
        breakpoint: "768px",
        columns: "2 columns",
        layoutDescription:
          "Split view with property list on the left and interactive map on the right. Both views stay synchronized.",
        keyFeatures: [
          "Synchronized list and map with hover highlighting",
          "Property cards with image carousel preview",
          "Collapsible filter panel above the listing",
          "Comparison drawer accessible from selected properties",
        ],
      },
      {
        device: "desktop",
        breakpoint: "1280px",
        columns: "List + Map split",
        layoutDescription:
          "Full split-screen layout with scrollable property list, interactive map, and expandable property detail panel.",
        keyFeatures: [
          "Scrollable property list with sorting and filters",
          "Large interactive map with clustered property markers",
          "Expandable property detail panel without leaving search",
          "Multi-property comparison overlay with key metrics",
        ],
      },
    ],

    timeline: {
      duration: "5 weeks",
      phases: [
        "Travel discovery journey mapping",
        "Synchronized map & list interaction design",
        "Accommodation card & comparison component design",
        "React implementation with map integration",
        "Responsive layout testing & booking flow QA",
      ],
    },

    accessibility: {
      standards: ["WCAG 2.1 AA"],
      keyPractices: [
        "Map markers with keyboard navigation and screen-reader labels",
        "Property cards with complete information accessible via keyboard",
        "Filter controls with clear labels and state announcements",
        "Focus management during property detail expansion",
        "Image carousels with alt text and keyboard controls",
      ],
    },

    targetAudience: "Travel platforms building search-to-booking accommodation experiences",

    designPhilosophy:
      "Travel decisions are inherently complex — Triply does not hide that complexity but organizes it. Synchronized views, meaningful comparisons, and graceful availability changes let users explore confidently without losing context or previous selections.",
  },
];

export function getCaseStudyBySlug(slug: string): CaseStudy | undefined {
  return CASE_STUDIES.find((study) => study.slug === slug);
}
