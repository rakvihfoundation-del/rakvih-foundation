export type FoundationPost = {
  id: number;
  title: string;
  slug: string;
  category: string;
  readTime: string;
  date: string;
  excerpt: string;
  keywords: string[];
  sections: {
    heading: string;
    paragraphs: string[];
  }[];
};

export const foundationPosts: FoundationPost[] = [
  {
    id: 1,
    title: "Where Does Your Donation Really Go? A Transparent Breakdown",
    slug: "where-does-your-donation-really-go-transparent-breakdown",
    category: "Financial Transparency",
    readTime: "5 min read",
    date: "August 2026",
    excerpt:
      "Most non-profits pool funds into vague administrative buckets. Here is an open audit of how every ₹90 donated to RAKVIH is mapped directly to grains, vegetables, packing, and on-ground logistics.",
    keywords: [
      "transparent NGO donation India",
      "where does NGO donation go",
      "RAKVIH Foundation transparency",
      "80G donation breakdown Bangalore",
    ],
    sections: [
      {
        heading: "Why Item-Level Transparency Matters",
        paragraphs: [
          "When you donate to a traditional charity, your contribution often goes into a general fund. Months later, you might receive a generic newsletter—without knowing what your money actually bought or who it reached.",
          "At RAKVIH Foundation in Bengaluru, we built an item-level model. Every cause lists the exact per-person cost upfront—whether it is a freshly cooked thaali meal, a school bag, or a child care kit—so donors see the real-world unit cost before transferring a single rupee.",
        ],
      },
      {
        heading: "How Every Meal Contribution Is Utilized",
        paragraphs: [
          "Each sponsored meal covers fresh staples (rice, lentils, seasonal vegetables, and cooking oil), hygienic food-grade packaging, and last-mile volunteer distribution across Bengaluru neighbourhoods.",
          "Because our core team and field volunteers coordinate preparation and delivery directly, overhead stays minimal and donor contributions go straight to food, supplies, and beneficiary welfare.",
        ],
      },
      {
        heading: "Photo Proof & 80G Tax Documentation",
        paragraphs: [
          "Donors who request packaging photo or video updates receive direct visual confirmation from our field drives. Eligible contributions also qualify for tax deductions under Section 80G of the Income Tax Act.",
        ],
      },
    ],
  },
  {
    id: 2,
    title: "How CSR Budgets Can Achieve Item-Level Impact Reporting",
    slug: "how-csr-budgets-achieve-item-level-impact-reporting",
    category: "Corporate Partnerships",
    readTime: "6 min read",
    date: "August 2026",
    excerpt:
      "Why Fortune 500 CSR teams are moving away from year-end summary PDF reports toward real-time verifiable photographic ledger systems.",
    keywords: [
      "CSR item level reporting Bangalore",
      "CSR partner NGO India",
      "CSR-1 compliant NGO Bengaluru",
      "corporate social responsibility reporting",
    ],
    sections: [
      {
        heading: "Moving Beyond Generic Year-End Summaries",
        paragraphs: [
          "Corporate Social Responsibility teams are under increasing pressure from boards and employees to show tangible, auditable outcomes rather than high-level annual summaries.",
          "Item-level impact reporting breaks a corporate grant down into concrete deliverables—such as 1,000 fresh meal parcels, 200 school kits, or upgraded primary healthcare supplies—each tied to dates, locations, and visual verification.",
        ],
      },
      {
        heading: "Statutory Compliance for Indian Corporates",
        paragraphs: [
          "RAKVIH Foundation is 80G certified, 12A registered, NGO Darpan registered, and CSR-1 compliant on the MCA portal, enabling smooth legal onboarding for Indian and multinational CSR allocations.",
        ],
      },
      {
        heading: "Employee Volunteering & Co-Branded Drives",
        paragraphs: [
          "Beyond funding, corporate teams in Bengaluru can join weekend meal distributions, school outreach events, and plantation drives alongside RAKVIH volunteers to turn CSR budgets into hands-on team impact.",
        ],
      },
    ],
  },
  {
    id: 3,
    title: "5 Ways to Support Child Education in Bengaluru This Year",
    slug: "5-ways-to-support-child-education-bengaluru",
    category: "Education Outreach",
    readTime: "4 min read",
    date: "July 2026",
    excerpt:
      "From notebook kit sponsorships and weekend tutoring to digital literacy bootcamps—practical pathways for individuals and corporate teams to help underprivileged children.",
    keywords: [
      "support child education Bengaluru",
      "donate school bags NGO Bangalore",
      "child welfare NGO India",
      "RAKVIH Foundation education",
    ],
    sections: [
      {
        heading: "1. Sponsor Essential School Kits",
        paragraphs: [
          "A sturdy school bag, notebooks, and stationery remove an immediate financial barrier for daily-wage families at the start of every academic term.",
        ],
      },
      {
        heading: "2. Fund Term Tuition & Exam Support",
        paragraphs: [
          "Consistent academic support helps first-generation learners stay in school and build confidence in mathematics, science, and English.",
        ],
      },
      {
        heading: "3. Pair Nutrition With Learning",
        paragraphs: [
          "Children learn best when they are healthy and nourished. Supporting daily egg, milk, and balanced meal programs directly improves school attendance and focus.",
        ],
      },
      {
        heading: "4. Volunteer Your Time or Skills",
        paragraphs: [
          "Professionals and college students in Bengaluru can volunteer for weekend mentoring, career awareness sessions, and community learning drives.",
        ],
      },
      {
        heading: "5. Celebrate Special Occasions With Purpose",
        paragraphs: [
          "Turning a birthday, anniversary, or family milestone into a child education or celebration drive creates lasting memories while directly helping a child.",
        ],
      },
    ],
  },
  {
    id: 4,
    title: "Inside a RAKVIH Foundation Meal Drive: Photo Story",
    slug: "inside-rakvih-foundation-meal-drive-photo-story",
    category: "Field Dispatches",
    readTime: "4 min read",
    date: "July 2026",
    excerpt:
      "A complete behind-the-scenes visual journey: from morning food preparation and hygiene checks to distribution across 3 urban shelter zones in Bengaluru.",
    keywords: [
      "meal drive Bengaluru",
      "food donation NGO Bangalore",
      "RAKVIH Foundation field dispatch",
      "sponsor a meal India",
    ],
    sections: [
      {
        heading: "Morning Preparation & Hygiene Checks",
        paragraphs: [
          "Every RAKVIH Foundation meal drive starts early with fresh ingredient checks, balanced cooking, and clean portioned packing so meals arrive warm and ready to eat.",
        ],
      },
      {
        heading: "Coordinated Volunteer Distribution",
        paragraphs: [
          "Volunteers assemble in Yelahanka and across assigned Bengaluru routes to distribute meals respectfully to unhoused individuals, daily-wage workers, and vulnerable families.",
        ],
      },
      {
        heading: "Closing the Loop With Donors",
        paragraphs: [
          "Photos and drive updates are shared back through our gallery and donor updates so supporters can see the exact community impact made possible by their contribution.",
        ],
      },
    ],
  },
];

export function getPostBySlug(slug: string): FoundationPost | undefined {
  return foundationPosts.find((p) => p.slug === slug);
}
