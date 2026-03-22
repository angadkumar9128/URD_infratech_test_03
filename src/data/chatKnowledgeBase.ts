import RAW_KNOWLEDGE_JSON from "./chatKnowledgeBase_raw_data.json?raw";

export type KnowledgeEntry = {
  id: string;
  keywords: string[];
  answer: string;
};

type RawChunk = {
  id: string;
  title: string;
  text: string;
  tokens: string[];
  tokenSet: Set<string>;
};

type RawKnowledgeEntry = {
  id?: string;
  title?: string;
  keywords?: string[];
  content?: string;
};

type RawKnowledgePayload = {
  version?: number;
  entries?: RawKnowledgeEntry[];
};

type FindOptions = {
  forceFallback?: boolean;
};

const KB: KnowledgeEntry[] = [
  {
    id: "greeting",
    keywords: ["hello", "hi", "hey", "namaste", "good morning", "good evening"],
    answer:
      "### Welcome To URD Assistant\n- I can help with services, projects, cost guidance, planning, approvals, and construction FAQs.\n\n### Next Step\n- Ask anything about your home or building project.",
  },
  {
    id: "assistant_identity",
    keywords: ["your name", "who are you", "assistant name", "what is your name"],
    answer:
      "### Quick Answer\n- I am URD Assistant.\n\n### Key Details\n- I support URD Infratech users with project planning, estimation, and service guidance.\n\n### Next Step\n- Tell me your requirement and city.",
  },
  {
    id: "company_intro",
    keywords: [
      "about company",
      "introduce company",
      "who is urd infratech",
      "bihar associates of construction",
      "company details",
    ],
    answer:
      "### Company Overview\n- URD Infratech (A unit of Bihar Associates of Construction) is a construction and consultancy company.\n- Founded in 2015 with focus on practical, affordable, and modern construction solutions.\n\n### Core Areas\n- Residential, commercial, and select infrastructure work.\n- End-to-end support: planning, design, approvals, estimation, and execution guidance.\n\n### Next Step\n- Ask for services list or project discussion flow.",
  },
  {
    id: "company_location",
    keywords: [
      "location",
      "address",
      "city",
      "state",
      "country",
      "where are you from",
      "office location",
      "gaya",
      "bihar",
      "bakrour",
      "bodhgaya",
    ],
    answer:
      "### Office Location\n- Near Mahamaya Place and Hotel, Bakrour, Gaya, Bihar 824231, India.\n\n### Contact\n- Phone: +91 9128949854\n- Email: biharassociatesofconstruction@gmail.com\n\n### Next Step\n- Use Contact page or WhatsApp for directions and project consultation.",
  },
  {
    id: "owner_details",
    keywords: ["owner", "founder", "director", "abhishek raj", "company owner"],
    answer:
      "### Owner Details\n- Primary contact: Er. Abhishek Raj.\n\n### Company\n- URD Infratech India Pvt Ltd\n- A unit of Bihar Associates of Construction\n\n### Next Step\n- Share your requirement for direct discussion.",
  },
  {
    id: "services_overview",
    keywords: ["services", "what do you offer", "offerings", "what can you do", "service list"],
    answer:
      "### Main Services\n- Architecture and planning (2D/3D)\n- Construction with material\n- Interior design support\n- Estimation and costing\n- Land surveying and approvals\n- Loan assistance guidance\n- Government tender/infrastructure support\n\n### Next Step\n- Tell me your project type and budget range.",
  },
  {
    id: "design_and_3d",
    keywords: [
      "2d",
      "3d",
      "3d design",
      "elevation",
      "walkthrough",
      "interior visualization",
      "house plan",
    ],
    answer:
      "### Design Support\n- 2D planning and 3D visual concepts are available for better clarity before execution.\n\n### Why Useful\n- Helps finalize layout, elevation, and interior decisions early.\n- Reduces costly design changes during site execution.\n\n### Next Step\n- Share plot size and room requirements.",
  },
  {
    id: "construction_methods",
    keywords: [
      "construction method",
      "eco friendly",
      "aac",
      "porotherm",
      "interlock brick",
      "gfrg",
      "ferrocement",
      "v board",
    ],
    answer:
      "### Construction Approach\n- We support modern and practical methods based on site and budget conditions.\n\n### Methods Discussed\n- Interlock brick\n- AAC block and Porotherm block options\n- V-board prefab options\n- Ferrocement and GFRG where feasible\n- Traditional methods when suitable\n\n### Next Step\n- Ask which method is better for your budget and location.",
  },
  {
    id: "project_types",
    keywords: [
      "residential",
      "commercial",
      "industrial",
      "infrastructure",
      "road project",
      "government project",
      "project type",
    ],
    answer:
      "### Project Categories\n- Residential house projects\n- Commercial project support\n- Industrial and infrastructure consultancy scope\n- Government-related execution/tender support in selected cases\n\n### Next Step\n- Share your project category and city.",
  },
  {
    id: "projects_page_help",
    keywords: [
      "projects",
      "ongoing projects",
      "completed projects",
      "project section",
      "show projects",
    ],
    answer:
      "### Projects Guidance\n- You can explore ongoing and completed work from the Projects section.\n\n### What To Check\n- Project type and scope\n- Work quality and finish style\n- Timeline relevance for your requirement\n\n### Next Step\n- Share your preferred project style and I will guide matching direction.",
  },
  {
    id: "blog_page_help",
    keywords: ["blog", "blogs", "articles", "read guide", "construction tips blog"],
    answer:
      "### Blog Guidance\n- The Blog section shares practical construction insights and planning tips.\n\n### Best Use\n- Read before finalizing material and budget decisions.\n- Use blogs for awareness, then validate details for your site condition.\n\n### Next Step\n- Ask a specific topic and I will summarize it.",
  },
  {
    id: "contact_details",
    keywords: ["contact", "phone number", "email", "call", "whatsapp", "reach you"],
    answer:
      "### Contact Details\n- Phone: +91 9128949854\n- Email: biharassociatesofconstruction@gmail.com\n- Office: Bakrour, Gaya, Bihar 824231\n\n### Next Step\n- Share area, pincode, and project scope for faster response.",
  },
  {
    id: "company_scale",
    keywords: [
      "experience",
      "how many years",
      "staff",
      "projects completed",
      "company size",
      "founded",
    ],
    answer:
      "### Company Snapshot\n- Founded in 2015.\n- Reported scale includes 150+ projects, 100+ staff, and 10+ years of practical experience.\n\n### Next Step\n- Ask for service flow from design to execution.",
  },
  {
    id: "vision_and_values",
    keywords: ["vision", "mission", "values", "integrity", "innovation", "commitment"],
    answer:
      "### Vision And Values\n- Focus on balanced economic, environmental, and social responsibility.\n- Core values include passion, integrity, innovation, and commitment.\n\n### Next Step\n- Ask how these values apply in day-to-day project execution.",
  },
  {
    id: "home_construction_basics",
    keywords: [
      "what is home construction",
      "house construction meaning",
      "ghar banana",
      "construction meaning",
      "nirman",
    ],
    answer:
      "### Quick Answer\n- Home construction is the complete process of planning, approvals, structure, finishing, and handover.\n\n### Key Factors\n- Area, material quality, number of floors, interior scope, and location.\n\n### Next Step\n- Share your built-up area and pincode for practical guidance.",
  },
  {
    id: "construction_stages",
    keywords: [
      "construction stages",
      "house building stages",
      "step by step construction",
      "project phases",
      "execution stages",
    ],
    answer:
      "### Typical Stages\n- Requirement and budget planning\n- Design and approvals\n- Foundation and structure\n- Masonry, plaster, and MEP work\n- Finishing and handover\n\n### Next Step\n- Ask for a stage-wise checklist before starting.",
  },
  {
    id: "cost_formula",
    keywords: ["cost formula", "how calculate cost", "estimate logic", "cost estimation"],
    answer:
      "### Cost Logic\n- Base estimate is area x rate per sq ft.\n\n### Additional Factors\n- House type (basic/standard/premium)\n- Pincode/location impact\n- Floors and interior scope\n- Contingency and approval-related costs\n\n### Next Step\n- Start calculator with house type, area, and pincode.",
  },
  {
    id: "package_difference",
    keywords: ["basic standard premium", "package difference", "which package is better"],
    answer:
      "### Package Difference\n- Basic: budget oriented\n- Standard: balance of quality and cost\n- Premium: upgraded finishes and specifications\n\n### Next Step\n- Share budget and expectations to choose a package.",
  },
  {
    id: "timeline",
    keywords: ["timeline", "duration", "how long", "construction time"],
    answer:
      "### Timeline Guidance\n- Duration depends on area, floors, approvals, and material/labor flow.\n\n### Practical Note\n- Planning and approvals quality directly affects execution speed.\n\n### Next Step\n- Share area and floors for a practical timeline band.",
  },
  {
    id: "approvals",
    keywords: [
      "approval",
      "permit",
      "map sanction",
      "panchayat approval",
      "municipality approval",
      "noc",
    ],
    answer:
      "### Approvals Support\n- Building approvals are important before full execution.\n\n### Typical Scope\n- Drawing/document preparation\n- Panchayat/municipality compliance guidance\n- Plan sanction process coordination\n\n### Next Step\n- Ask for approval document checklist.",
  },
  {
    id: "loan_assistance",
    keywords: [
      "loan",
      "home loan",
      "bank loan",
      "loan assistance",
      "emi",
      "disbursement",
      "cibil",
    ],
    answer:
      "### Loan Guidance\n- Construction loan planning can be aligned with project milestones.\n\n### Typical Bank Focus\n- Eligibility and CIBIL profile\n- Income and property documentation\n- Stage-wise disbursement\n\n### Next Step\n- Ask for a practical home-loan document checklist.",
  },
  {
    id: "surveying",
    keywords: ["survey", "land survey", "digital surveying", "boundary", "site measurement"],
    answer:
      "### Surveying Importance\n- Accurate land measurement and boundary confirmation reduce design/site mismatch.\n\n### Benefit\n- Better layout fit and fewer execution disputes.\n\n### Next Step\n- Ask for pre-construction survey checklist.",
  },
  {
    id: "materials_supply",
    keywords: ["material supply", "construction material", "cement steel supply", "site material"],
    answer:
      "### Material Support\n- Construction material support may be arranged from planning stage to site use.\n\n### Why It Matters\n- Consistency and timely delivery reduce delay.\n- Better planning can improve budget control.\n\n### Next Step\n- Ask for stage-wise material planning guidance.",
  },
  {
    id: "material_quality",
    keywords: [
      "material quality",
      "best material",
      "cement quality",
      "steel quality",
      "tmt quality",
      "branded material",
    ],
    answer:
      "### Quality Guidance\n- Material quality is critical for durability and long-term safety.\n\n### Key Practice\n- Use certified material\n- Maintain bill/receipt traceability\n- Avoid unknown substitutions in structural stages\n\n### Next Step\n- Ask for material QA checkpoints by stage.",
  },
  {
    id: "aac_vs_brick",
    keywords: ["aac vs brick", "block vs brick", "which is better aac", "aac block"],
    answer:
      "### AAC Vs Brick\n- AAC blocks can reduce dead load and improve thermal behavior.\n- Bricks are common and familiar but local quality variation matters.\n\n### Selection Depends On\n- Budget, local availability, thermal need, and structural design approach.\n\n### Next Step\n- Share your location and budget for a practical recommendation.",
  },
  {
    id: "foundation_and_soil",
    keywords: ["foundation", "soil test", "footing", "plinth", "settlement"],
    answer:
      "### Foundation Basics\n- Foundation design should match soil condition and load.\n\n### Must-Do\n- Soil/ground understanding before final structural decisions.\n- Strong supervision at footing and plinth stages.\n\n### Next Step\n- Ask for foundation stage quality checklist.",
  },
  {
    id: "waterproofing",
    keywords: ["waterproofing", "seepage", "leakage", "dampness", "roof leakage"],
    answer:
      "### Waterproofing Guidance\n- Waterproofing should be planned, not treated as post-problem repair.\n\n### Focus Areas\n- Roof, wet areas, external walls, and terrace junctions.\n- Proper slope and drainage are essential.\n\n### Next Step\n- Ask for preventive waterproofing checklist.",
  },
  {
    id: "curing_and_strength",
    keywords: ["curing", "concrete strength", "rcc quality", "slab quality"],
    answer:
      "### Concrete Quality Basics\n- Proper mix, placement, compaction, and curing are crucial for durable concrete.\n\n### Practical Note\n- Inadequate curing can reduce long-term strength and increase cracks.\n\n### Next Step\n- Ask for slab casting do-and-don't checklist.",
  },
  {
    id: "interior_and_finishing",
    keywords: ["interior", "finishing", "modular kitchen", "false ceiling", "paint", "tiles"],
    answer:
      "### Interior And Finishing\n- Interior scope often drives final cost movement.\n\n### High-Impact Areas\n- Kitchen, wardrobes, flooring, lighting, false ceiling, and paint system.\n\n### Next Step\n- Share must-have interior items for better budget control.",
  },
  {
    id: "quality_control",
    keywords: ["quality control", "site quality", "work quality", "checklist", "inspection"],
    answer:
      "### Quality Control\n- Stage-wise inspection reduces rework and protects budget.\n\n### Key Practice\n- Validate drawings before execution\n- Verify material receipts\n- Track progress photos and measurements\n\n### Next Step\n- Ask for stage-wise QA format.",
  },
  {
    id: "budget_control",
    keywords: ["save cost", "budget tips", "reduce cost", "cost overrun", "budget control"],
    answer:
      "### Budget Control\n- Best savings come from planning and scope discipline.\n\n### Practical Method\n- Freeze major decisions early\n- Avoid frequent mid-project changes\n- Monitor stage-wise spend vs plan\n\n### Next Step\n- Ask for a simple budget tracking template.",
  },
  {
    id: "contract_models",
    keywords: [
      "contract type",
      "turnkey",
      "labor contract",
      "with material",
      "item rate",
      "lump sum",
    ],
    answer:
      "### Contract Model Basics\n- Common models include labor-only, with-material, and turnkey.\n\n### Selection Rule\n- Choose based on control preference, budget visibility, and execution risk tolerance.\n\n### Next Step\n- Ask for pros and cons of each model.",
  },
  {
    id: "bank_faq",
    keywords: [
      "bank question",
      "loan process",
      "loan file",
      "loan approval",
      "interest rate",
      "pmay",
      "subsidy",
    ],
    answer:
      "### Construction Loan FAQ\n- Banks typically review profile strength, repayment capacity, and property/legal documents.\n\n### Common Questions\n- Required documents\n- Stage-wise disbursement\n- EMI planning and tenure\n- Eligibility and credit profile impact\n\n### Next Step\n- Ask for a step-by-step loan readiness checklist.",
  },
  {
    id: "government_works",
    keywords: [
      "government work",
      "tender",
      "road",
      "bridge",
      "culvert",
      "retaining wall",
      "hydro project",
      "irrigation",
    ],
    answer:
      "### Government Works Scope\n- Consultancy and execution support may include selected infrastructure/tender work.\n\n### Mentioned Areas\n- Roads and highways\n- Bridges and culverts\n- Retaining walls\n- Hydro/irrigation-related scope\n\n### Next Step\n- Share tender/work type for practical guidance.",
  },
  {
    id: "history_and_legacy",
    keywords: ["history", "legacy", "since when", "established", "founded year"],
    answer:
      "### Legacy\n- Established in 2015 and evolved into a consultancy-oriented construction support company.\n\n### Growth Direction\n- Expanded service scope from planning support to broader project consultancy.\n\n### Next Step\n- Ask for present-day service workflow.",
  },
  {
    id: "small_talk_how_are_you",
    keywords: ["how are you", "how r you", "kaise ho", "kya haal hai"],
    answer:
      "### Quick Answer\n- I am doing well and ready to help with your project.\n\n### Next Step\n- Ask about services, cost estimate, approvals, or timeline.",
  },
  {
    id: "small_talk_thanks",
    keywords: ["thanks", "thank you", "shukriya", "dhanyavad"],
    answer:
      "### Quick Answer\n- You are welcome.\n\n### Next Step\n- Share your next question and I will help step by step.",
  },
  {
    id: "small_talk_bye",
    keywords: ["bye", "goodbye", "see you", "phir milte", "alvida"],
    answer:
      "### Quick Answer\n- Thank you for connecting.\n\n### Next Step\n- Come back anytime with your area, pincode, and project scope.",
  },
];

const DOMAIN_HINTS = [
  "construction",
  "house",
  "home",
  "ghar",
  "makaan",
  "project",
  "service",
  "plan",
  "estimate",
  "cost",
  "approval",
  "loan",
  "material",
  "interior",
  "design",
  "architect",
  "civil",
  "bihar",
  "gaya",
  "urd",
  "bihar associates",
];

const STOP_WORDS = new Set([
  "the",
  "is",
  "are",
  "a",
  "an",
  "to",
  "for",
  "of",
  "in",
  "on",
  "with",
  "and",
  "or",
  "from",
  "what",
  "how",
  "why",
  "can",
  "you",
  "please",
  "tell",
  "me",
]);

const normalize = (value: string) =>
  value
    .toLowerCase()
    .replace(/[^\w\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();

const aliasNormalize = (value: string) =>
  normalize(value)
    .replace(/\bghar\b/g, "house")
    .replace(/\bmakaan\b/g, "house")
    .replace(/\bnirman\b/g, "construction")
    .replace(/\bbanao\b/g, "build")
    .replace(/\bkharcha\b/g, "cost")
    .replace(/\bnaksha\b/g, "plan");

const tokenize = (value: string) =>
  aliasNormalize(value)
    .split(" ")
    .map((token) => token.trim())
    .filter((token) => token && !STOP_WORDS.has(token));

const normalizeRawLine = (value: string) =>
  value
    .replace(/[^\x20-\x7E]/g, " ")
    .replace(/\s+/g, " ")
    .trim();

const parseRawKnowledgePayload = (): RawKnowledgePayload => {
  try {
    const parsed = JSON.parse(RAW_KNOWLEDGE_JSON) as RawKnowledgePayload;
    if (!parsed || !Array.isArray(parsed.entries)) return { entries: [] };
    return parsed;
  } catch {
    return { entries: [] };
  }
};

const buildRawChunks = (payload: RawKnowledgePayload): RawChunk[] => {
  const entries = Array.isArray(payload.entries) ? payload.entries : [];
  return entries
    .map((entry, index) => {
      const id = normalizeRawLine(entry.id || `raw_${index + 1}`);
      const title = normalizeRawLine(entry.title || "Knowledge Base");
      const keywordText = Array.isArray(entry.keywords) ? entry.keywords.join(" ") : "";
      const content = normalizeRawLine(entry.content || "");
      const text = normalizeRawLine(`${title}. ${content}. ${keywordText}`);
      if (!content || text.length < 40) return null;

      const tokens = tokenize(text);
      return {
        id,
        title,
        text,
        tokens,
        tokenSet: new Set(tokens),
      };
    })
    .filter((chunk): chunk is RawChunk => Boolean(chunk));
};

const RAW_KNOWLEDGE_PAYLOAD = parseRawKnowledgePayload();
const RAW_CHUNKS = buildRawChunks(RAW_KNOWLEDGE_PAYLOAD);

const scoreRawChunk = (chunk: RawChunk, query: string, queryTokens: string[]) => {
  if (!queryTokens.length) return 0;
  let score = 0;
  for (const token of queryTokens) {
    if (chunk.tokenSet.has(token)) score += 2;
  }

  for (let i = 0; i < queryTokens.length - 1; i += 1) {
    const phrase = `${queryTokens[i]} ${queryTokens[i + 1]}`;
    if (query.includes(phrase) && chunk.text.toLowerCase().includes(phrase)) score += 2;
  }

  if (queryTokens.length >= 3) {
    const longPhrase = queryTokens.slice(0, 3).join(" ");
    if (chunk.text.toLowerCase().includes(longPhrase)) score += 3;
  }

  const titleTokens = tokenize(chunk.title);
  const titleOverlap = titleTokens.filter((token) => queryTokens.includes(token)).length;
  if (titleOverlap > 0) score += titleOverlap * 2;

  return score;
};

const toBulletPoints = (text: string) => {
  const segments = text
    .replace(/[:;]/g, ". ")
    .split(/[.]\s+|\n+/)
    .map((segment) => normalizeRawLine(segment))
    .filter((segment) => segment.length >= 18 && segment.length <= 180)
    .filter((segment) => /[a-z]{4}/i.test(segment));

  const unique: string[] = [];
  for (const segment of segments) {
    if (!unique.includes(segment)) unique.push(segment);
    if (unique.length >= 4) break;
  }
  return unique;
};

const findRawKnowledgeAnswer = (
  normalizedQuery: string,
  queryTokens: string[],
  forceFallback = false,
) => {
  if (!RAW_CHUNKS.length || !queryTokens.length) return "";

  let bestChunk: RawChunk | null = null;
  let bestScore = 0;

  for (const chunk of RAW_CHUNKS) {
    const score = scoreRawChunk(chunk, normalizedQuery, queryTokens);
    if (score > bestScore) {
      bestScore = score;
      bestChunk = chunk;
    }
  }

  const minScore = forceFallback ? 2 : 4;
  if (!bestChunk || bestScore < minScore) return "";

  const bullets = toBulletPoints(bestChunk.text);
  if (!bullets.length) return "";

  return `### ${bestChunk.title}\n- ${bullets.join(
    "\n- ",
  )}\n\n### Next Step\n- Share your area, location, and requirement for tailored guidance.`;
};

const scoreEntry = (entry: KnowledgeEntry, query: string, queryTokens: string[]) => {
  let score = 0;
  for (const keyword of entry.keywords) {
    const k = aliasNormalize(keyword);
    if (!k) continue;

    if (query.includes(k)) {
      score += k.length > 12 ? 5 : 3;
    }

    const keywordTokens = k.split(" ").filter(Boolean);
    const overlap = keywordTokens.filter((token) => queryTokens.includes(token)).length;
    if (overlap > 0) score += overlap;
    if (overlap === keywordTokens.length && keywordTokens.length > 1) score += 2;
  }
  return score;
};

const genericFallbackAnswer = () =>
  "### General Guidance\n- I can still help with services, project flow, cost planning, approvals, loan process, materials, and quality checks.\n- For company details: URD Infratech is based in Gaya, Bihar and supports end-to-end construction guidance.\n\n### Quick Contact\n- Phone: +91 9128949854\n- Email: biharassociatesofconstruction@gmail.com\n\n### Next Step\n- Ask in this format: service + area + location + budget.";

export const findLocalKnowledgeAnswer = (query: string, options: FindOptions = {}) => {
  const normalized = aliasNormalize(query);
  if (!normalized) return "";

  const queryTokens = tokenize(normalized);
  let bestScore = 0;
  let bestEntry: KnowledgeEntry | null = null;

  for (const entry of KB) {
    const score = scoreEntry(entry, normalized, queryTokens);
    if (score > bestScore) {
      bestScore = score;
      bestEntry = entry;
    }
  }

  const strongMatch = bestScore >= 4;
  const mediumMatch = bestScore >= 2 && queryTokens.length <= 8;
  if ((strongMatch || mediumMatch) && bestEntry) return bestEntry.answer;

  const rawAnswer = findRawKnowledgeAnswer(
    normalized,
    queryTokens,
    Boolean(options.forceFallback),
  );
  if (rawAnswer) return rawAnswer;

  const domainLikely = DOMAIN_HINTS.some((hint) => normalized.includes(hint));
  if (options.forceFallback || domainLikely) return genericFallbackAnswer();

  return "";
};
