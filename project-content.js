// Curated from the local work review dated 27 Oct 2026. Statuses are historical.
const portfolioCases = {
  "knowledge": {
    "title": "Knowledge Integrations",
    "subtitle": "From a standalone knowledge app to answers with sources, inside Miro.",
    "role": "Led design",
    "period": "Nov 2024 to Jan 2026",
    "team": "With product, engineering, research, content and the Sidekicks team",
    "status": "Glean live · Copilot & Gemini in private beta",
    "statusLines": ["Glean live", "Copilot & Gemini in private beta"],
    // Visual story: scanned first; the full text below stays available in “The full story”.
    "story": {
      "hook": "Company knowledge on the board, with answers you can trace back to their source.",
      "journey": [
        ["Glean app", "An MVP on the canvas · ~700 downloads"],
        ["Copilot & Gemini", "The same pattern, more AI agents"],
        ["Sidekicks", "Knowledge built into Miro’s own AI"]
      ],
      "beats": [
        {"image": 7, "title": "Start small", "caption": "A standalone Glean app tested the idea: company knowledge, right on the board."},
        {"image": 8, "title": "From question to canvas", "caption": "Ask in plain language, check the sources, then refine the query or start again."},
        {"image": 0, "title": "Bring sources together", "caption": "We moved from standalone integration apps to connectors in Sidekicks. People could now choose which knowledge sources to use without leaving the Miro AI chat."},
        {"image": 1, "title": "Show where it came from", "caption": "Every answer lists its sources, so people know what to trust."},
        {"image": 4, "title": "Turn a source into work", "caption": "Drag a cited document straight onto the canvas, or add it with one click."}
      ],
      "result": "Glean GA in Sep 2025. The citations I designed still power answers in Miro AI!",
      "lesson": "Design the activation path as carefully as the experience after it."
    },
    "intro": "It started as a Glean MVP: a Miro app that brought company knowledge onto the canvas. It reached around 700 Marketplace downloads. Not a runaway hit, but it taught us what mattered. We scaled the pattern to other AI agents (Microsoft Copilot and Gemini), then made the bigger move and built knowledge directly into Miro’s Sidekicks. The citations I designed for the Glean app grew into the ones Sidekicks still use today, with sources you can drag straight onto the canvas.",
    "problem": "People had to move between their knowledge tools and their board. Bringing the answer into Miro was only part of the problem: they also needed to understand where it came from, what generated it and what they could do with it next.",
    "ownership": "I led design for how people discover and use company knowledge in Miro, from choosing sources to seeing citations in AI answers. I shaped research with internal Glean users, worked through legal constraints with the team, and carried the patterns into Sidekicks and the design system.",
    "decisions": [
      [
        "Be clear about who does what",
        "I pushed for honest attribution: Glean retrieves the knowledge; Miro generates the output. The interface needed to make that distinction understandable."
      ],
      [
        "Make sources part of the answer",
        "I designed source indicators and citation flows, then explored a shared citation pattern with the Docs, Tables and Diagrams designers."
      ],
      [
        "Help people act on an answer",
        "Alongside drag-to-canvas, I designed an “Add to canvas” route for accessibility. I also worked on handover to Sidekick and expired-authentication states."
      ]
    ],
    "outcome": "Glean reached general availability in September 2025. Copilot and Gemini knowledge integrations went into private beta in February 2026, after my January handover. The citations that started in the Glean app still back answers in Sidekicks today, sources and drag-to-canvas included.",
    "learning": "Interest did not reliably become regular use. Setup required admins on both the knowledge-provider and Miro sides. My biggest lesson: design the activation path as carefully as the experience after connection.",
    "quote": {
      "text": "the slick UI/UX design",
      "person": "Ilia Beliaev",
      "role": "Engineering, Miro",
      "context": "Excerpt from recognition of the citations work · Aug 2025"
    },
    "images": [
  {
    "src": "assets/projects/knowledge/sidekick-sources.png",
    "width": 1572,
    "height": 1030,
    "caption": "Choosing knowledge sources in Sidekick.",
    "kind": "Design"
  },
  {
    "src": "assets/projects/knowledge/sidekick-citations.png",
    "width": 1572,
    "height": 1030,
    "caption": "Source documents grouped beneath a Sidekick answer.",
    "kind": "Design"
  },
  {
    "src": "assets/projects/knowledge/glean-start.png",
    "width": 1440,
    "height": 899,
    "caption": "The starting experience for the standalone Glean integration.",
    "kind": "Earlier design"
  },
  {
    "src": "assets/projects/knowledge/citations-explorations.png",
    "width": 3970,
    "height": 1207,
    "caption": "Exploring citation markers, source highlighting and hover interactions.",
    "kind": "Exploration"
  },
  {
    "src": "assets/projects/knowledge/add-to-canvas-concept.png",
    "width": 1512,
    "height": 982,
    "caption": "Exploring how to drag a cited source onto the canvas.",
    "kind": "Concept"
  },
  {
    "src": "assets/projects/knowledge/multiple-embeds.png",
    "width": 1512,
    "height": 982,
    "caption": "Exploring different source formats together on the canvas.",
    "kind": "Concept"
  },
  {
    "src": "assets/projects/knowledge/inline-citations.png",
    "width": 1440,
    "height": 1024,
    "caption": "Exploring inline citations within a Sidekick answer.",
    "kind": "Exploration"
  },
  {
    "src": "assets/projects/knowledge/glean-first-version.jpg",
    "video": "assets/projects/knowledge/glean-first-version.mp4",
    "width": 1600,
    "height": 900,
    "caption": "The first Glean app in Miro: turning company knowledge into sticky notes.",
    "kind": "Launch recording"
  },
  {
    "src": "assets/projects/knowledge/glean-stickies.jpg",
    "video": "assets/projects/knowledge/glean-stickies.mp4",
    "width": 1600,
    "height": 1128,
    "caption": "Asking Glean a question and landing the answer on the board as sticky notes.",
    "kind": "Product recording"
  }
]
  },
  "brand-center": {
    "title": "Brand Themes",
    "subtitle": "A company’s brand, from admin settings to the canvas and AI.",
    "thumb": "assets/projects/brand/thumb.png",
    "role": "Lead product designer",
    "period": "Nov 2025 to Oct 2026",
    "team": "In collaboration with product, engineering, design and content design teams",
    "status": "Public beta · as of Oct 2026",
    "intro": "A brand system should help people create, not send them back to a guidelines PDF. I designed the core of Brand Center 2.0: how admins define themes, how people use them on a board, and how AI works with the same brand context.",
    "problem": "Enterprise teams needed more than a single palette. They needed multiple brands, shared typography and consistent output across everyday canvas work and AI generation.",
    "ownership": "I led the experience from early concepts and coded prototypes to the colour and font model, admin workflows, canvas controls and public beta. I worked with engineering, product and the design-system team to make the system coherent across those surfaces.",
    "decisions": [
      [
        "Let teams define their own palettes",
        "We started with a predefined structure for colours and typography to help brand admins build coherent brand systems and give the AI agent clearer guidance when generating content. In early beta tests, I saw that fixed colour roles confused users and limited how they could build their palettes. We removed those constraints so teams could define palettes that reflected their brands. That gave teams more flexibility, but left us with less control over how consistently the AI agent would apply those colours to what it generated."
      ],
      [
        "Separate shared resources from individual themes",
        "I designed creation, preview and publishing states, moved font management out of individual themes, and built a reusable theme tile pattern."
      ],
      [
        "Bring the brand to where people create",
        "The canvas colour picker was overdue for a refresh. Adding support for multiple brand themes gave me the opportunity to redesign it with the design system team. I used the same pattern for switching themes in the font selector and in the colour pickers for fills and borders. I also updated the controls across those selectors."
      ],
      [
        "Make the AI agent’s theme choice visible",
        "I worked on cues that show which brand theme the AI agent is using when it generates content. I also helped define how the agent should select a theme when more than one was a plausible choice."
      ]
    ],
    "outcome": "The experience progressed through an internal release, an enterprise private beta and public beta. By October 2026, themes also connected to Board Gen V2 and MCP. It was too early to claim an adoption lift.",
    "learning": "Consistency is a system problem. The admin model, the everyday canvas controls and AI behaviour all have to agree on what a theme means.",
    "quote": {
      "text": "I would expect that anytime anyone ever created a slide in Miro, it would default to this branding.",
      "person": "Director of Agile Tooling",
      "label": "Customer insights"
    },
    "images": [
      {
        "src": "assets/projects/brand/04.png",
        "video": "assets/projects/brand/brand-theme-apply.mp4",
        "cropLeft": 26,
        "width": 1544,
        "height": 930,
        "caption": "Applying a brand palette and switching themes directly on the canvas.",
        "kind": "Design screen"
      },
      {
        "src": "assets/projects/brand/01.png",
        "video": "assets/projects/brand/brand-edit-theme.mp4",
        "width": 2800,
        "height": 1594,
        "caption": "The admin view: a shared place to create and manage multiple themes.",
        "kind": "Design screen"
      }
    ]
  },
  "curated-templates": {
    "title": "Curated Templates",
    "subtitle": "Helping people find the ways of working their company actually recommends.",
    "role": "Lead / sole designer for Admin Curated Solutions",
    "period": "Dec 2025 to Oct 2026",
    "team": "With product, content and engineering",
    "status": "Admin Curated Solutions: private beta, then paused · Picker onboarding: shipped",
    "intro": "A company can invest in excellent templates and still leave people wondering where to start. I designed how admins mark content as official and how people discover it across Home, the Template Picker and creation menus.",
    "problem": "Featured templates were used more often, but very few organisations featured any. We needed to make trusted content easier to publish and find without hiding the rest of the library.",
    "ownership": "I led Admin Curated Solutions from early concepts through specifications, internal release and private beta. Alongside that, I designed onboarding for the Template Picker and later worked on its information architecture and custom-template creation flows.",
    "decisions": [
      [
        "Design the whole discovery journey",
        "I explored official content across Home, Create menus, the picker and AI. Trust signals and empty states mattered as much as a populated library."
      ],
      [
        "Keep choice visible",
        "I documented the UX risk of hiding picker categories to push company content. I also redesigned the Home strip after feedback that it occupied too much space."
      ],
      [
        "Stay close to delivery",
        "I wrote detailed UI tickets, covered different Home and canvas variants, and later explored the picker’s structure directly in client code."
      ]
    ],
    "signal": {
      "value": "6×",
      "label": "usage of featured templates",
      "note": "Discovery baseline, not an outcome of my redesign. Only 0.64% of organisations featured templates in the source data."
    },
    "outcome": "Admin Curated Solutions reached private beta in June 2026 and was paused in July when the team was reassigned. The Template Picker onboarding shipped separately. Custom-template creation was still in pre-release review in October.",
    "learning": "Making official content discoverable is one problem; choosing the right format for a way of working is another. A complex Blueprint was not always the right vehicle.",
    "images": [
      {
        "src": "assets/projects/acs/03.png",
        "width": 1437,
        "height": 864,
        "caption": "Company templates in the picker, with audience and format filters.",
        "kind": "Design concept"
      },
      {
        "src": "assets/projects/acs/06.png",
        "width": 1526,
        "height": 924,
        "caption": "Onboarding that introduces company templates in the redesigned picker.",
        "kind": "Onboarding design"
      }
    ]
  },
  "google-chat": {
    "title": "Google × Miro",
    "subtitle": "Keeping collaboration connected across Google Workspace.",
    "role": "Lead product designer",
    "period": "Mar to Nov 2025",
    "team": "With product, engineering, content and partnerships",
    "status": "Google Chat launched Nov 2025 · Smart Screenshot shipped",
    "intro": "I designed Miro’s Google Chat experience and the Smart Screenshot add-on for Google Docs and Slides. One brings board activity into the conversation; the other keeps board snapshots useful outside Miro.",
    "problem": "People collaborate across tools. Notifications, previews and access requests needed to make sense inside Google Chat, while documents and slides needed a better link back to the board.",
    "ownership": "I explored early concepts for the partner conversation, designed and reviewed user flows, notification cards and connection messages, and led content review and pre-launch QA. For Smart Screenshot, I designed the add-on panel and followed through on picker and authentication issues.",
    "decisions": [
      [
        "Make the first connection clear",
        "The welcome and connection messages explain what the integration does and give people a clear next step."
      ],
      [
        "Keep useful actions in the conversation",
        "I designed board notifications, link previews, access requests and a slash command to create a board."
      ]
    ],
    "signal": {
      "value": "≈2,300",
      "label": "unique Google Chat app users in the first days",
      "note": "Early launch reach reported in the work review; not retained users or a causal measure of design impact."
    },
    "outcome": "Google Chat reached general availability in November 2025, with Google co-marketing. Smart Screenshot shipped earlier that year, supporting refreshable board snapshots in Docs and Slides.",
    "learning": "Partner launch work is part of the experience: content, marketplace assets and QA need the same attention as the core screens.",
    "images": [
      {
        "src": "assets/projects/google/google-chat.jpg",
        "video": "assets/projects/google/google-chat.mp4",
        "width": 800,
        "height": 600,
        "caption": "Board updates, rich link previews and /createBoard, right inside Google Chat.",
        "kind": "Launch video"
      },
      {
        "src": "assets/projects/google/02.png",
        "width": 2648,
        "height": 1688,
        "caption": "Board notifications and the command menu inside Google Chat.",
        "kind": "Design screen"
      }
    ]
  },
  "microsoft-work": {
    "title": "Microsoft × Miro",
    "subtitle": "From meeting recaps to a shared canvas and a demo on the Build stage.",
    "role": "Lead product designer",
    "period": "Jul 2024 to Jan 2026",
    "team": "With product, engineering, partnerships and product marketing",
    "status": "Copilot and migration flows shipped · Build & Ignite demos shown in 2025",
    "intro": "My Microsoft work connected product design with storytelling: Copilot experiences, import and export flows, and demos that made the partnership tangible at Microsoft Build and Ignite.",
    "problem": "The opportunity was to help teams turn conversations and existing files into work on a Miro board. The challenge included platform rules, licensing, approval and reliability alongside the interface.",
    "ownership": "I worked on Copilot discovery, research and design reviews, and led migration-flow design between Microsoft 365 files and Miro. For Build, I shaped the scenario, built the animated prototype and recorded the demo. I also supported the Ignite 2025 partner demo.",
    "decisions": [
      [
        "Start with the work after the meeting",
        "The Build scenario moved from a Teams call to a Copilot recap and then a flowchart on a Miro board. I made the value concrete through a working story."
      ],
      [
        "Make format choices understandable",
        "For migrations, I designed import, transform and export flows and reviewed the content and implementation with the team."
      ]
    ],
    "outcome": "Microsoft played my voice-over demo live in a Build 2025 session. I also helped deliver the Sidekicks and Flows demo shown at Ignite. The product work shipped, but Copilot traction was limited by setup and platform constraints.",
    "learning": "Customer interest is not enough. Approval, licensing and reliable results need to be de-risked before investing deeply in the interaction design.",
    "quote": {
      "text": "Thanks to Anna… we got featured",
      "person": "Warwick Kay",
      "role": "Product Design Manager, Miro",
      "context": "Excerpt about Microsoft Build · May 2025"
    },
    "images": [
      {
        "src": "assets/projects/microsoft/copilot-diagram.jpg",
        "video": "assets/projects/microsoft/copilot-diagram.mp4",
        "width": 1600,
        "height": 908,
        "caption": "The Build demo: turning a Teams meeting recap into a Miro flowchart.",
        "kind": "Partner demo prototype"
      },
      {
        "src": "assets/projects/microsoft/05.png",
        "width": 1440,
        "height": 1024,
        "caption": "Migration flow: choosing how spreadsheet data becomes content on the canvas.",
        "kind": "Design screen"
      }
    ]
  },
  "action-shortcuts": {
    "title": "Action Shortcuts",
    "subtitle": "A small button that makes a repeatable workflow easier to run.",
    "role": "Sole product designer of the first version",
    "period": "Aug to Nov 2024",
    "team": "With product, engineering and Miro Design System",
    "status": "Design handed off Nov 2024 · Public beta Mar 2025 · GA Aug 2026",
    "intro": "The first deliverable of Miro’s No-code Automation initiative was deliberately tangible: a button on the board. I designed how people configure it to launch a feature or run an AI prompt against canvas content.",
    "problem": "A shortcut is only simple once someone has configured it. People needed to choose an action, understand its inputs and decide where the output should go.",
    "ownership": "I was the sole designer of the initial experience, covering core flows, configuration, selection behaviour and detailed handoff. I ran a design jam with the design-system team and kept a UI-issue log with engineering during the build.",
    "decisions": [
      [
        "Connect configuration to the canvas",
        "I explored how people choose the source and destination, so the button’s behaviour relates to visible content."
      ],
      [
        "Treat the interaction details as product work",
        "I worked through name-input placement, movable configuration menus, button framing and selection states with engineering."
      ]
    ],
    "outcome": "I handed off the detailed design in November 2024. The feature entered public beta in March 2025 and reached general availability in August 2026 under the continuing team. My case study covers the first version, not every later iteration.",
    "learning": "Action Shortcuts became part of Flows, so the source material does not establish a separate adoption result for the button.",
    "quote": {
      "text": "Big thanks to Anna Gadomska for her support during the design phase.",
      "person": "Damir Dizdarevic",
      "role": "Product Lead, Miro",
      "context": "Pre-launch review · Mar 2025"
    },
    "images": [
      {
        "src": "assets/projects/action/04.png",
        "width": 1370,
        "height": 780,
        "caption": "Configuring an AI action: source, prompt and destination alongside the board.",
        "kind": "First-version design"
      }
    ]
  },
  "context-toolbars": {
    "title": "Contextual Toolbars",
    "subtitle": "Fewer controls are only useful if the right ones stay close.",
    "role": "Contributing designer; initiative led by Robert Kortenoeven",
    "period": "Aug to Sep 2026",
    "team": "With the Board UI team and customer research partners",
    "status": "Research, concepts and a shadow build · not shipped at handoff",
    "intro": "My Brand Themes work led into a broader question: how do text and colour controls fit into a simpler toolbar system? I contributed analysis, coded concepts, research synthesis and an information-architecture proposal.",
    "problem": "Across roughly 60 widget types and 250 actions, simplifying the toolbar could easily move complexity somewhere else. Object-level and text-level targeting were already confusing people.",
    "ownership": "I built a local tool to analyse the toolbar controls and coded concept variants for five customer sessions. I partnered with the design lead on the interviews through Miro Feed Forward, our framework for quickly comparing A/B variants with real users. I synthesised what we learned and proposed toolbar structures for sticky notes, connectors, text, shapes and images, and built a text-properties experiment in the client.",
    "decisions": [
      [
        "Use the inventory to challenge assumptions",
        "I counted text and colour controls across widgets before proposing consolidation."
      ],
      [
        "Keep actions close to their object",
        "Customer feedback favoured proximity. A smaller toolbar was not automatically a better experience if it made the relationship to the selected object less clear."
      ]
    ],
    "signal": {
      "value": "5",
      "label": "customer sessions informed the concepts",
      "note": "Research scope, not an adoption or performance result."
    },
    "outcome": "I delivered research synthesis, an IA proposal for five widget types and a shadow build. This was exploratory work; I do not attribute the later team implementation to my proposal without confirmation.",
    "learning": "Simplicity is about relationships and clarity, not just the number of visible buttons.",
    "quote": {
      "text": "Solid stuff.",
      "person": "Akshan Ish",
      "role": "Product Designer, Miro",
      "context": "Feedback on the five-widget IA proposal · Sep 2026"
    },
    "images": [
      {
        "src": "assets/projects/toolbar/02.png",
        "width": 2800,
        "height": 1598,
        "caption": "Exploration: a compact toolbar paired with a secondary set of controls.",
        "kind": "Unshipped concept"
      }
    ]
  },
  "sisu-camp": {
    "title": "Sisu Camp",
    "subtitle": "A four-week summer camp for Miro’s design org, built into Atlas.",
    "cover": { "src": "assets/projects/sisu/preview.jpg", "width": 1200, "height": 581 },
    "story": {
      "hook": "What if finding your sisu also meant knowing when to slow down?",
      "beats": [
        { "image": 0, "title": "A little summer camp inside Atlas", "caption": "Atlas is Miro’s internal space where designers share project updates and keep up with each other’s work. I built a four-week summer camp there, inspired by Finland, which topped the 2025 World Happiness Report for the eighth year in a row. I wanted to bring a little of that Finnish spirit to our summer and explore how sisu, the quiet determination to keep going, could go hand in hand with slowing down." },
        { "image": 1, "title": "Find your own rhythm", "caption": "The flip cards made room for curiosity. You could discover a Finnish word, see how you were doing, or just get a feel for the camp. Balance was something you could return to at your own pace." },
        { "image": 2, "title": "Make a little room for life outside work", "caption": "Each week offered a small invitation to try something away from the screen. A walk, a sauna, cooking something slowly, or an evening doing very little. Back in Atlas, photos from the team let everyone share a little of their summer." }
      ],
      "result": "Over four weeks, people shared photos of their small breaks in the camp feed. Those moments also appeared in the main Atlas feed, where teammates could see and celebrate them."
    },
    "role": "Designer and builder",
    "period": "Aug to Sep 2026",
    "team": "With Mauricio Wolff, who helped bring it safely into Atlas and added dark mode",
    "status": "Ran 12 Aug to 8 Sep 2026 inside Atlas",
    "intro": "Sisu Camp was a four-week summer camp for Miro’s design team, built into Atlas, where Miro designers share project updates and keep up with each other’s work. Each week took inspiration from a Finnish value. Luonto is nature, Rohkeus is courage, Yhteys is connection, and Rauha is peace. The challenges gave people a reason to step away from work and a place to share what they did.",
    "problem": "Summer is when people need a break most and are least likely to take one. A camp could nudge them away from the screen, but only if joining took seconds and felt like fun, not like another workplace initiative.",
    "ownership": "I designed and built the camp experience in code: the weekly themes and challenge prompts, the flip-card deck, the activity feed, week history and the Sisu level. I kept tuning it while the camp was live.",
    "decisions": [
      [
        "Make it playful, not corporate",
        "The header is a deck of flip cards. Turn them over to read what the camp is about, where your Sisu level stands and what the Finnish word actually means."
      ],
      [
        "Keep each challenge small and human",
        "One week, one value, and a short list of ideas to try, like sauna, a quiet walk, slow cooking or doing nothing at all. There is always a “Something else” option, because the point is the pause, not the rules."
      ],
      [
        "Reward showing up, not winning",
        "Your Sisu level grows as you take part. Halfway through, I retuned the thresholds so people mid-camp landed in “Balance” instead of feeling behind."
      ]
    ],
    "outcome": "The camp ran from 12 August to 8 September 2026. People shared their activities with photos in the camp feed, and camp posts were woven into the main Atlas feed alongside Slack news, so the pauses stayed visible to the whole org.",
    "learning": "Building it myself meant I could adjust the experience while it was running, from week history to level thresholds. For something this personal, small warm details mattered as much as the mechanics.",
    "images": [
      {
        "src": "assets/projects/sisu/01.png",
        "width": 3050,
        "height": 1840,
        "caption": "The flip-card deck: the camp, your Sisu level and a Finnish word to discover.",
        "kind": "Camp home"
      },
      {
        "src": "assets/projects/sisu/02.png",
        "width": 3048,
        "height": 1844,
        "caption": "Cards turned over: what the camp is about and where your Sisu level stands.",
        "kind": "Flipped cards"
      },
      {
        "src": "assets/projects/sisu/03.png",
        "width": 3032,
        "height": 1838,
        "caption": "The Rauha week: a Finnish pause, ideas to try and activities shared by the team.",
        "kind": "Weekly theme"
      }
    ]
  }
};

// Imported from Anna’s previous public portfolio; Dad Game supplied directly by Anna.
Object.assign(portfolioCases, {
  "uizard": {
    "title": "Figma to Uizard",
    "subtitle": "From a Figma design system to an interactive Uizard prototype.",
    "role": "Product Designer",
    "intro": "A plugin that converts Figma components into native Uizard elements, so designers can build interactive prototypes using the design systems they already have.",
    "problem": "Customers needed to bring their Figma design systems into Uizard without rebuilding their components.",
    "ownership": "I designed the plugin experience and refined it through user research and iterative testing.",
    "images": [
      {
        "src": "assets/projects/archive/9fcc6704-6aaa-4003-819f-93758a4bf91d.png",
        "width": 1920,
        "height": 1080,
        "caption": "Figma to Uizard Plugin, screen 1",
        "kind": "Project screen"
      },
      {
        "src": "assets/projects/archive/90e168f1-a33c-4c7a-b91d-5d080c52a9b4.png",
        "width": 1920,
        "height": 1080,
        "caption": "Figma to Uizard Plugin, screen 2",
        "kind": "Project screen"
      },
      {
        "src": "assets/projects/archive/e6244188-fe8f-4bae-b490-1d1a9a5c76c7.png",
        "width": 1920,
        "height": 1080,
        "caption": "Figma to Uizard Plugin, screen 3",
        "kind": "Project screen"
      }
    ],
    "decisions": [
      [
        "Keep the design system intact",
        "Component-library integration and design-system preservation were central to the conversion workflow."
      ],
      [
        "Make the handoff straightforward",
        "A one-click conversion flow connects Figma components with native Uizard elements."
      ]
    ],
    "outcome": "The plugin reached 42.6k users, as reported in my previous portfolio.",
    "link": {
      "url": "https://ag2025portfolio.lovable.app/",
      "label": "Original portfolio entry"
    }
  },
  "dealfront-ui": {
    "title": "Bringing two products together in Dealfront",
    "subtitle": "Leadfeeder and Echobot had become one company. My job was to help make them feel like one product.",
    "role": "Product Designer",
    "intro": "Following the merger of Leadfeeder and Echobot, I worked on a shared UI, a new Figma design system and the core platform experience.",
    "problem": "Two existing products needed to become a coherent platform under one brand.",
    "ownership": "I worked on the design system, product dashboards and experiences for Web Visitors, Promote and Integrations, collaborating with the team and stakeholders.",
    "images": [
      {
        "src": "assets/projects/archive/14ba810c-8fe5-4688-8415-f95d5fd232ae.png",
        "width": 1667,
        "height": 1000,
        "caption": "The Dealfront dashboard introduces the tools available across the platform.",
        "kind": "Project screen"
      },
      {
        "src": "assets/projects/archive/e2f322d0-b1bf-4e47-b3bc-634ccc0597e9.png",
        "width": 1697,
        "height": 967,
        "caption": "Search results, company profiles and notifications use patterns from the shared interface.",
        "kind": "Project screen"
      },
      {
        "src": "assets/projects/archive/0652b5a6-9b6a-4653-a2bb-8cc26ea17ba0.png",
        "width": 1667,
        "height": 1000,
        "caption": "The Web Visitors setup asks for a website and shows a preview of what the tool does.",
        "kind": "Project screen"
      },
      {
        "src": "assets/projects/archive/e1667129-6be2-4da6-b192-ce577b733487.png",
        "width": 1280,
        "height": 853,
        "caption": "A selection of Dealfront screens across the platform.",
        "kind": "Project screen"
      }
    ],
    "story": {
      "beats": [
        {
          "image": 0,
          "title": "Give the merged platform a shared home",
          "caption": "The dashboard gave people one place to discover Dealfront’s tools and decide where to start."
        },
        {
          "image": 1,
          "title": "Make familiar patterns work across tools",
          "caption": "We used a shared Figma design system to bring consistency to search, company profiles and notifications across products that had evolved separately."
        },
        {
          "image": 2,
          "title": "Show what Web Visitors does during setup",
          "caption": "Alongside the website form, a preview showed what users could do once their site was connected."
        },
        {
          "image": 3,
          "title": "Roll out the shared UI across both products",
          "caption": "The rollout covered components from Leadfeeder and Echobot, bringing the new interface into day-to-day workflows."
        }
      ]
    },
    "decisions": [],
    "outcome": "The new UI was rolled out across components originating from both Leadfeeder and Echobot."
  },
  "dealfront-integrations": {
    "title": "Dealfront Integrations",
    "subtitle": "Give website visits a place in the sales and marketing workflow.",
    "role": "Product Designer",
    "images": [
      {
        "src": "assets/projects/dealfront-integrations/catalog.png",
        "width": 2024,
        "height": 862,
        "caption": "Account-level integration catalogue, with separate sections for CRM and marketing tools.",
        "kind": "Integration catalogue"
      },
      {
        "src": "assets/projects/dealfront-integrations/crm-setup.png",
        "width": 1986,
        "height": 898,
        "caption": "Pipedrive setup example showing the permissions required and the choice to send website visits to the CRM.",
        "kind": "CRM setup example"
      }
    ],
    "story": {
      "hook": "Web Visitors showed teams which companies were visiting their website. We brought in context from the tools they already used, so a visit could inform what they did next.",
      "beats": [
        {
          "image": 0,
          "title": "Find the tools your team already uses",
          "caption": "The integration catalogue groups tools by purpose, so teams can find their CRM or email marketing platform in account settings."
        },
        {
          "image": 1,
          "title": "Choose what goes to the CRM",
          "caption": "This Pipedrive example shows how setup explains the permissions needed and lets teams decide whether website visits should be sent to their CRM."
        },
        {
          "title": "Start with the company",
          "caption": "When a company appeared in Web Visitors, the visit was only part of the picture. We surfaced relevant information from connected tools alongside the company, where people were already deciding whether to follow up."
        },
        {
          "title": "Connect the sales workflow",
          "caption": "I worked on Salesforce, HubSpot and Zoho integrations. Bringing CRM context into Web Visitors helped teams see how a visit fit into an existing relationship and decide on a next step."
        },
        {
          "title": "Connect campaigns and automation",
          "link": {"label": "See the Dealfront integration on Mailchimp", "url": "https://mailchimp.com/integrations/dealfront/"},
          "caption": "I also worked on Mailchimp, ActiveCampaign and Zapier. The email integrations helped teams connect website activity with campaign engagement, while Zapier gave them a way to pass visitor data into their own workflows."
        }
      ],
      "result": "I helped design how integrations were managed in Dealfront and where their data appeared. By bringing relevant information into views like Web Visitors, we made it easier for teams to use that data in their existing sales and marketing workflows."
    },
    "links": [
      {"label": "Watch CRM integration demo 1", "url": "https://youtu.be/2WZnLrfmLPg"},
      {"label": "Watch CRM integration demo 2", "url": "https://youtu.be/uHXpyMiawEc"},
      {"label": "Leadfeeder (formerly Dealfront)", "url": "https://www.leadfeeder.com/integrations/"}
    ]
  },
  "revotv": {
    "title": "RevoTV",
    "subtitle": "Designing a TV interface around the buttons on the remote.",
    "role": "UX/UI Design Lead",
    "intro": "RevoTV was a new TVBox designed for a very diverse group of viewers. They were already used to an older system, but their viewing habits and needs varied widely. I interviewed viewers with help from customer support, gathered feedback through surveys, and tried the hardware myself. That gave me a starting point for designing how the new box would feel from the sofa.",
    "problem": "On a TV, every action starts with the remote. I had to think through how people would move between options, select one and get back to where they started.",
    "ownership": "I led the end-to-end UX and UI design for RevoTV, from user research and navigation flows to interactive prototypes and high-fidelity screens. I ran usability tests with a customer support representative, worked closely with engineering on the TVBox constraints and iterated the designs based on feedback.",
    "images": [
      {
        "src": "assets/projects/archive/d44af5ce-d569-43f9-915c-bbc06c12e323.png",
        "width": 1920,
        "height": 1327,
        "caption": "The RevoTV programme guide, shown on a television.",
        "kind": "Programme guide"
      },
      {
        "src": "assets/projects/revotv/remote-navigation-flows.png",
        "width": 2048,
        "height": 1365,
        "caption": "Flow maps showing navigation paths and actions assigned to the coloured buttons on the remote.",
        "kind": "Design process"
      }
    ],
    "story": {
      "hook": "Designing for the sofa, one button press at a time.",
      "journey": [
        ["Start with the old box", "I spoke with viewers and tested the hardware to understand what they already knew and what the new box could support."],
        ["Try it with the remote", "I turned sketches into clickable wireframes, then worked through the flows with users, customer support and engineering."]
      ],
      "beats": [
        {
          "image": 0,
          "title": "Make the programme guide work from the sofa",
          "caption": "The guide brings the channel list, schedule and programme details into one view. An on-screen legend shows what the coloured buttons on the remote do."
        },
        {
          "image": 1,
          "title": "Map what happens after each button press",
          "caption": "I mapped how people could move through the interface and how remote shortcuts behaved in different parts of the TVBox. Those flows helped me design within the platform’s constraints."
        }
      ]
    },
    "decisions": []
  },
  "tomtom": {
    "title": "TomTom",
    "subtitle": "Travel and traffic information, made easier to navigate.",
    "role": "UX Designer",
    "intro": "User experience work for TomTom’s travel and traffic information portal.",
    "problem": "Make real-time travel and traffic information easier to understand and navigate.",
    "ownership": "I developed UX solutions focused on real-time data presentation and navigation interfaces.",
    "images": [
      {
        "src": "assets/projects/archive/1754a986-624e-4743-83a4-9325293d1b34.png",
        "width": 1667,
        "height": 1000,
        "caption": "TomTom Travel and Traffic Information",
        "kind": "Project screen"
      }
    ],
    "decisions": [],
    "link": {
      "url": "https://www.tomtom.com/products/tomtom-move/",
      "label": "Explore TomTom Move"
    }
  },
  "uol": {
    "title": "University of Lodz",
    "subtitle": "One university, thirteen departments and more than one way in.",
    "role": "UX Lead",
    "intro": "I joined Inovatica as UX Lead in 2018, after the business requirements for the new University of Lodz multiportal had been agreed. The university needed a central website and a consistent structure for thirteen department sites.",
    "problem": "Students, staff and prospective applicants came to the site with different questions. The portal had to help each group find relevant information while giving departments room to publish content that was still being developed.",
    "ownership": "I led UX design and designed the information architecture and interactions, taking the work from research through wireframes, prototyping and testing. I facilitated workshops with the university team and worked with Inovatica’s designers and developers to carry the navigation into the build. Directors, a Warsaw-based advertising agency, developed the visuals and design language.",
    "images": [
      {
        "src": "assets/projects/archive/f6018a9e-2ab2-4f3a-9eef-d8b6941533b7.png",
        "width": 1920,
        "height": 1055,
        "caption": "The homepage offers dedicated entry points for applicants, students, doctoral students, employees and graduates.",
        "kind": "Homepage"
      },
      {
        "src": "assets/projects/archive/e1699d74-a0c7-413a-8cc1-4b58535b1baa.png",
        "width": 1920,
        "height": 1064,
        "caption": "The University menu groups site-wide information and shows current news alongside the navigation.",
        "kind": "Navigation"
      },
      {
        "src": "assets/projects/archive/688616d3-03b4-4efd-9c69-ab8013fca71a.png",
        "width": 1920,
        "height": 1061,
        "caption": "A homepage feature introduces UNIC, the European university alliance for post-industrial cities.",
        "kind": "International collaboration"
      },
      {
        "src": "assets/projects/archive/2e34a4fc-5f95-46bd-9b52-381b61d6af20.png",
        "width": 1920,
        "height": 1056,
        "caption": "The English-language study offer highlights master’s programmes and links to the full listing.",
        "kind": "Study offer"
      },
      {
        "src": "assets/projects/uol/UL_competitive_analysis.png",
        "width": 1980,
        "height": 1300,
        "caption": "A comparison of university websites that informed the discovery work.",
        "kind": "Competitive analysis"
      },
      {
        "src": "assets/projects/uol/UL_use_cases.png",
        "width": 1980,
        "height": 1300,
        "caption": "A spreadsheet mapping what different university audiences needed to do on the portal.",
        "kind": "User flows"
      },
      {
        "src": "assets/projects/uol/workshop-1.jpg",
        "width": 1350,
        "height": 1800,
        "caption": "A paper layout and sticky notes from the navigation workshop.",
        "kind": "Workshop"
      },
      {
        "src": "assets/projects/uol/workshop-3.jpg",
        "width": 1350,
        "height": 1800,
        "caption": "A workshop board grouping university menu content into categories.",
        "kind": "Workshop"
      },
      {
        "src": "assets/projects/uol/navigation-poster.jpg",
        "width": 1440,
        "height": 806,
        "caption": "A walkthrough of the proposed navigation for the multiportal.",
        "kind": "Prototype recording",
        "video": "assets/projects/uol/navigation-prototype.mp4"
      },
      {
        "src": "assets/projects/uol/ul_wire3.png",
        "width": 2938,
        "height": 2168,
        "caption": "A wireframe exploring the homepage layout.",
        "kind": "Wireframe"
      },
      {
        "src": "assets/projects/uol/ul_wireframe1.png",
        "width": 2938,
        "height": 2168,
        "caption": "A wireframe exploring a content page and its local navigation.",
        "kind": "Wireframe"
      },
      {
        "src": "assets/projects/uol/ul_mockups2048.png",
        "width": 2048,
        "height": 853,
        "caption": "Three multiportal views showing the visuals and design language developed by Directors.",
        "kind": "High-fidelity mockups"
      }
    ],
    "story": {
      "hook": "How do you give thirteen departments a shared website structure when students, staff and applicants all come looking for different things?",
      "beats": [
        {
          "image": 5,
          "title": "Find out what people came to do",
          "caption": "I mapped audiences and their tasks, then worked with the university team on surveys and interviews. Doctoral students brought a valuable dual perspective because they used the portal as both students and staff."
        },
        {
          "image": 6,
          "title": "Give people two ways into the portal",
          "caption": "In workshops, we designed navigation that let people start from their role or from a department. The portal then surfaced relevant content, with a way back to the starting point and the rest of the site still available through the menu."
        },
        {
          "image": 8,
          "title": "Put the navigation in people’s hands",
          "caption": "We turned the wireframes into a clickable Adobe XD prototype. I tested it with the Inovatica team and university stakeholders, compared variants where we had open questions and kept doctoral students involved as we refined the flows."
        },
        {
          "image": 11,
          "title": "Build a shared home for the university",
          "caption": "I worked with developers as the visual design went into production, filling gaps in the designs and refining interactions as the site took shape."
        }
      ],
      "result": "The main university site went live in March 2021. The department sites were still preparing their content at that point."
    },
    "decisions": [],
    "link": {
      "url": "https://www.uni.lodz.pl/en/",
      "label": "Visit the university website"
    }
  },
  "polcrux": {
    "title": "Polcrux",
    "subtitle": "From research to a live website.",
    "role": "Product Designer",
    "intro": "Designed and developed the Polcrux Group mattress manufacturer’s website from concept to launch.",
    "problem": "Give the manufacturer a complete web presence.",
    "ownership": "As a one-person team, I handled research, user personas, information architecture and implementation.",
    "images": [
      {
        "src": "assets/projects/archive/7fe049f6-66e1-4cbc-8f08-685039a16b2e.png",
        "width": 1920,
        "height": 1066,
        "caption": "Polcrux - Web content design",
        "kind": "Project screen"
      }
    ],
    "decisions": [],
    "link": {
      "url": "https://polcrux.com/en/home-english/",
      "label": "Visit Polcrux"
    }
  },
  "financial-services": {
    "title": "Financial services",
    "subtitle": "Research in the workplace. Interfaces grounded in real tasks.",
    "role": "UX Designer",
    "intro": "UX and UI work for financial-service applications.",
    "problem": "Understand the needs of people using financial tools in their everyday work.",
    "ownership": "I conducted onsite research in client offices, designed UI solutions and supported development.",
    "images": [
      {
        "src": "assets/projects/archive/973256f5-8fd6-498a-bf23-4e75747032ba.png",
        "width": 1000,
        "height": 667,
        "caption": "Design for Financial Services",
        "kind": "Project screen"
      }
    ],
    "decisions": []
  },
  "healthcare": {
    "title": "Healthcare web application",
    "subtitle": "Making complex medical information easier to work with.",
    "role": "UX Lead",
    "intro": "A healthcare web application focused on patient-care workflows and provider efficiency.",
    "problem": "Support complex medical-data management with understandable interfaces.",
    "ownership": "I led UX design, applying user-centred design principles to healthcare workflows.",
    "images": [
      {
        "src": "assets/projects/archive/787b1e4f-4f67-4c25-80f4-2ebb33639160.png",
        "width": 1920,
        "height": 1306,
        "caption": "Web application for Healthcare",
        "kind": "Project screen"
      }
    ],
    "decisions": []
  },
  "grading": {
    "title": "University grading system",
    "subtitle": "A clearer assessment workflow for students and educators.",
    "role": "UX Designer",
    "intro": "A grading-system interface informed by research with students and faculty.",
    "problem": "Understand the pain points in academic grading and assessment.",
    "ownership": "I conducted user research and designed an interface to streamline assessment workflows.",
    "images": [
      {
        "src": "assets/projects/archive/2d1526f9-4305-4c56-8d65-bbac020f3734.png",
        "width": 1920,
        "height": 1250,
        "caption": "Grading system for University",
        "kind": "Project screen"
      }
    ],
    "decisions": []
  },
  "tax-calculations": {
    "title": "Tax calculations",
    "subtitle": "From manual calculations to a focused banking workflow.",
    "role": "UX Designer",
    "intro": "A Windows application for a major American bank to calculate and settle taxes on investment transactions.",
    "problem": "The bank’s teams relied on Excel spreadsheets and did many of the calculations by hand with calculators. Taxing investment transactions demanded precise calculations, careful verification and strict security.",
    "ownership": "I researched the workflow on site and designed the UX and UI. Early in the project, I ran remote sessions with users to test a clickable prototype and refined the design based on what I learned. The dashboard surfaced tasks that needed attention each day, and detailed views let staff review and verify the results.",
    "story": {
      "beats": [
        {"image": 0, "title": "See what needs attention", "caption": "The dashboard brought daily tax tasks into one view, with a status breakdown to help staff decide what to review first."},
        {"image": 1, "title": "Review exceptions and adjustments", "caption": "The detailed list gave staff a place to review tax exceptions and trade adjustments after the system handled much of the calculation work."}
      ]
    },
    "images": [
      {
        "src": "assets/projects/archive/10505cd7-e4ee-4ae6-a6bb-fa623c44643b.png",
        "width": 1667,
        "height": 1000,
        "caption": "Dashboard showing the status of tax tasks.",
        "kind": "Project screen"
      },
      {
        "src": "assets/projects/archive/tax-calculations-review.jpeg",
        "width": 1667,
        "height": 1000,
        "caption": "The detailed view of tax exceptions and trade adjustments.",
        "kind": "Project screen"
      }
    ],
    "decisions": [],
    "outcome": "The application automated many of the calculations staff had done by hand. That shifted the daily workflow from working out the numbers to reviewing results and addressing the tasks that needed human attention."
  },
  "ev-concept": {
    "title": "EV companion",
    "subtitle": "A calendar that knows when the car needs charging.",
    "role": "UX Designer",
    "intro": "A mobile app concept connecting calendar appointments with electric-vehicle status.",
    "problem": "Help people plan journeys around upcoming meetings and vehicle readiness.",
    "ownership": "I designed a concept that checks vehicle status before appointments and recommends charging stations and travel options based on meeting locations.",
    "images": [
      {
        "src": "assets/projects/archive/67e5aca8-2d3c-4bd7-ab66-ce20e7264a53.png",
        "width": 1317,
        "height": 965,
        "caption": "EV vehicle integration mobile app | Concept",
        "kind": "Project screen"
      }
    ],
    "decisions": []
  },
  "time-management": {
    "title": "Time management",
    "subtitle": "A flexible system that different organisations can make their own.",
    "role": "UX Designer",
    "intro": "A time-management solution using native components and a modular architecture.",
    "problem": "Support different organisational brands without losing a consistent user experience.",
    "ownership": "I designed a modular system for flexible branding and white-label implementation.",
    "images": [
      {
        "src": "assets/projects/archive/8e1b13da-0a4c-4a69-8bf6-9f14f2d66a38.png",
        "width": 1920,
        "height": 1156,
        "caption": "Time management mobile app",
        "kind": "Project screen"
      }
    ],
    "decisions": []
  },
  "dad-game": {
    "title": "Dad Game",
    "subtitle": "A Father’s Day quest, made by the people who know Dad best.",
    "role": "Game creator, designer & developer",
    "intro": "A personal Father’s Day present: a game inspired by Stardew Valley, set in the new home we moved into in 2026. Familiar places, everyday tasks and little family references became the world of the game.",
    "problem": "Turn everyday family life into a playful quest made especially for Dad.",
    "ownership": "I created and coded the game myself with AI assistance. The story was co-designed with two game designers: 10-year-old Zofia and 8-year-old Tymoteusz.",
    "cover": {
      "src": "assets/projects/archive/dad-game-cover.png",
      "width": 1308,
      "height": 850
    },
    "images": [
      {
        "src": "assets/projects/archive/dad-game-loop.gif",
        "width": 1308,
        "height": 850,
        "caption": "Dad’s quest begins in the garden, with a note waiting in the mailbox.",
        "kind": "Gameplay"
      },
      {
        "src": "assets/projects/archive/dad-game.png",
        "width": 802,
        "height": 818,
        "caption": "Three favourites in one Father’s Day gift: Game Boy nostalgia, Stardew Valley charm, and family in-jokes tucked into every corner.",
        "kind": "Gameplay"
      }
    ],
    "decisions": [
      [
        "A world Dad recognises",
        "The setting is our new home, filled with personal connections and family details."
      ],
      [
        "Everyday life becomes the quest",
        "Dad needs to complete a series of tasks inspired by daily life."
      ],
      [
        "A family-written adventure",
        "Zofia, Tymoteusz and I designed the story together; I built the game with AI assistance."
      ]
    ],
    "period": "2026",
    "status": "Playable",
    "outcome": "A playable, personal Father’s Day gift.",
    "link": {
      "url": "https://serwer2033482.home.pl/dadgame/",
      "label": "Play Dad Game",
      "placement": "outcome",
      "showArrow": false
    }
  }
});
