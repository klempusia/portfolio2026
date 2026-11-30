// Curated from the local work review dated 27 Oct 2026. Statuses are historical.
const portfolioCases = {
  "knowledge": {
    "visualStory": {"highlights": [2, 4], "chapters": [["The standalone Glean experiment", [0, 1]], ["Making AI answers traceable", [3]]]},
    "overview": {
      "delivered": "Glean reached general availability in September 2025. Copilot and Gemini entered private beta soon after that.",
      "owned": "I led research and user testing for the standalone apps.\nAfter we shifted to a connector-based approach, I owned integration design across Sidekicks, Flows and Miro Search, including setup, citations and canvas interactions.",
      "value": "Teams can find company knowledge and trace AI answers back to their sources right in Miro. With everything in one place, they can stay focused on the work at hand."
    },
    "title": "Knowledge Integrations",
    "subtitle": "From a standalone knowledge app to answers with sources, inside Miro.",
    "role": "Led research and design",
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
        {"image": 9, "title": "Turn a source into work", "caption": "Drag a cited document straight onto the canvas, or add it with one click."}
      ],
      "result": "Glean GA in Sep 2025. The citations I designed still power answers in Miro AI!",
      "lesson": "Design the activation path as carefully as the experience after it."
    },
    "intro": "It started as a Glean MVP: a Miro app that brought company knowledge onto the canvas. It reached around 700 Marketplace downloads. Not a runaway hit, but it taught us what mattered. We scaled the pattern to other AI agents (Microsoft Copilot and Gemini), then made the bigger move and built knowledge directly into Miro’s Sidekicks. In Sidekicks, I designed citations that let people trace an answer to its sources and bring those sources onto the canvas.",
    "problem": "People had to move between their knowledge tools and their board. Bringing the answer into Miro was only part of the problem: they also needed to understand where it came from, what generated it and what they could do with it next.",
    "ownership": "I led the research and ran user testing for the standalone apps. When we brought knowledge into Miro AI Chat (Sidekicks), I owned the integration design, including source selection, citations and ways to bring cited material onto the canvas. I also designed the configuration flows and extended the integrations to Flows and the Omnibar (Miro Search).",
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
    "outcome": "Glean reached general availability in September 2025. Copilot and Gemini knowledge integrations went into private beta in February 2026, after my January handover. The citation patterns I designed for Sidekicks show where answers come from and let people drag sources onto the canvas.",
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
  },
  {
    "src": "assets/projects/knowledge/sidekick-citations-drag-drop.jpg",
    "video": "assets/projects/knowledge/sidekick-citations-drag-drop.mp4",
    "width": 1384,
    "height": 1144,
    "caption": "Dragging a cited source from a Sidekick answer onto the Miro canvas.",
    "kind": "Product recording"
  }
]
  },
  "brand-center": {
    "visualStory": {
      "highlights": [0, 1],
      "chapters": [
        ["Set up and manage brand themes", [3], "I designed a guided path from creation to preview and publishing, with a central place to manage several themes, shared fonts, images and GIFs. In early beta, fixed colour roles confused admins and restricted their palettes. We let teams define their own colours, which gave them more flexibility and made AI styling harder to predict."],
        ["Use brand styles on the canvas", [2, 4], "I redesigned the colour picker with the design-system team and reused the same theme-switching pattern for fills, borders and fonts. People could reach their brand styles from the contextual controls they already used."],
        ["See and switch the theme in AI Chat", [], "I helped define how the agent chooses a theme when several are available. I designed an indicator for the active theme and a switcher so people could review or change it before generating content."],
        ["Explore branded slide collections", [5], "Customers already had Slides in Miro. We explored how to make it easier to create presentations that follow their brand guidelines, especially when a team has several brand themes or uses both light and dark variants."]
      ]
    },
    "overview": {
      "delivered": "I led Brand Themes to public beta, including multi-theme admin tools and redesigned colour and font controls on the canvas.",
      "owned": "I designed theme management and asset uploads, prototyped brand import, and designed theme switching on the canvas and in AI Chat.",
      "value": "Teams can manage multiple brands in one place and carry the right colours and fonts into their boards and AI-generated content."
    },
    "title": "Brand Themes",
    "subtitle": "A company’s brand, from admin settings to the canvas and AI.",
    "thumb": "assets/projects/brand/thumb.png",
    "role": "Lead product designer",
    "period": "Nov 2025 to Oct 2026",
    "status": "Public beta · as of Oct 2026",
    "intro": "The challenge was to make the first theme easy to set up while giving enterprise admins room to manage several brands. I worked with product, engineering, design and content design to connect that admin experience to the canvas and AI.",
    "outcome": "The experience progressed through an internal release, an enterprise private beta and public beta. By October 2026, themes also connected to Board Gen V2 and MCP. It was too early to claim an adoption lift.",
    "learning": "Consistency is a system problem. The admin model, the everyday canvas controls and AI behaviour all have to agree on what a theme means.",
    "quote": {
      "text": "I would expect that anytime anyone ever created a slide in Miro, it would default to this branding.",
      "person": "Director of Agile Tooling",
      "label": "Customer insights"
    },
    "story": {
      "beats": [
        {"image": 1, "title": "Designing for first-time and advanced admins", "caption": "I designed a guided flow for first-time admins to create, preview and publish a theme. Advanced admins could manage multiple themes in one place and upload brand assets such as images and GIFs."},
        {"image": 0, "title": "Find brand styles where you work", "caption": "I designed entry points for switching themes and applying brand colours and fonts across the canvas, including contextual menus and the fill, border and font pickers."},
        {"image": 5, "title": "Redesigning the colour picker", "caption": "This design iteration after feedback shows how the active theme, personal colours and the full palette fit into the picker, alongside a menu for switching themes."},
        {"image": 2, "title": "Prototyping brand import", "caption": "I designed a prototype for bringing an existing brand into Miro. The import flow shown here stayed at the concept stage."},
        {"image": 3, "title": "Creating content on the canvas"},
        {"image": 4, "title": "Previewing different themes in the slide picker", "caption": "The prototype let people switch themes while browsing a collection and see each layout update before adding it to a deck. Testing with beta customers showed that they rarely needed to switch themes when choosing slide layouts. We kept the work at the prototype stage and put development time into more common workflows."}
      ]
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
      },
      {
        "src": "assets/projects/brand/brand-import-concept.jpg",
        "video": "assets/projects/brand/brand-import-concept.mp4",
        "width": 1920,
        "height": 1110,
        "caption": "Brand Import concept: We explored how admins could import their brand into Miro. This version of the flow stayed at the prototype stage.",
        "kind": "Prototype exploration"
      },
      {
        "src": "assets/projects/brand/brand-create-prototype.jpg",
        "video": "assets/projects/brand/brand-create-prototype.mp4",
        "width": 1814,
        "height": 1080,
        "caption": "Creating a prototype with Brand Themes on the Miro canvas.",
        "kind": "Prototype recording"
      },
      {
        "src": "assets/projects/brand/slides-brand-exploration.jpg",
        "video": "assets/projects/brand/slides-brand-exploration.mp4",
        "width": 686,
        "height": 856,
        "caption": "Prototype walkthrough showing slide collections and branded template previews in the Slides picker.",
        "kind": "Prototype exploration"
      },
      {
        "src": "assets/projects/brand/color-picker-iteration.png",
        "width": 1391,
        "height": 723,
        "caption": "Revised colour picker states showing theme swatches, all colours and the Brand Themes switcher.",
        "kind": "Design iteration"
      }
    ]
  },
  "curated-templates": {
    "visualStory": {"highlights": [0, 2], "chapters": [["Testing how company templates appear on Home", [1]]]},
    "overview": {
      "delivered": "Admin Curated Solutions reached private beta before it was paused. Template Picker onboarding shipped separately.",
      "owned": "I led the admin experience from concepts to beta and designed the picker onboarding.",
      "value": "Companies can put recommended templates where teammates start their work."
    },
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
        "src": "assets/projects/acs/visual-interaction-variants.jpg",
        "video": "assets/projects/acs/visual-interaction-variants.mp4",
        "width": 1964,
        "height": 1182,
        "caption": "Exploring visual treatments and interaction patterns for company templates on Miro Home.",
        "kind": "Prototype exploration"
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
    "visualStory": {"highlights": [0], "chapters": [["Keeping up with board activity in Chat", [1]], ["Working together in Google Meet", [2]]]},
    "overview": {
      "delivered": "The Google Chat integration launched in November 2025. Smart Screenshot shipped earlier that year.",
      "owned": "I designed Chat flows and notifications, led launch QA and designed the Smart Screenshot add-on panel.",
      "value": "Teams can keep up with board activity in Chat and refresh board snapshots in Docs and Slides."
    },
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
      },
      {
        "src": "assets/projects/google/miro-in-google-meet.jpg",
        "video": "assets/projects/google/miro-in-google-meet.mp4",
        "width": 1318,
        "height": 912,
        "caption": "Demo: bringing a Miro board into a Google Meet call.",
        "kind": "Integration demo"
      }
    ]
  },
  "microsoft-work": {
    "visualStory": {"highlights": [0, 2], "chapters": [["Exploring content creation from Copilot", [1]]]},
    "overview": {
      "delivered": "Copilot and migration flows shipped. Microsoft showed our demos at Build and Ignite.",
      "owned": "I led Microsoft 365 migration design and built and recorded the animated Build prototype.",
      "value": "Teams can use meeting recaps and existing Microsoft 365 files as a starting point for work in Miro."
    },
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
        "src": "assets/projects/microsoft/copilot-stickies.jpg",
        "video": "assets/projects/microsoft/copilot-stickies.mp4",
        "width": 1920,
        "height": 1260,
        "caption": "Requesting Miro sticky notes from Copilot in Microsoft Teams.",
        "kind": "Integration walkthrough"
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
    "overview": {
      "delivered": "I handed off the first version in November 2024. The feature reached general availability in August 2026.",
      "owned": "I was the sole designer of the initial flows, configuration and selection behaviour.",
      "value": "Teams can run repeatable workflows from a button on the board."
    },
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
      },
      {
        "src": "assets/projects/action/action-shortcuts-demo.jpg",
        "video": "assets/projects/action/action-shortcuts-demo.mp4",
        "width": 1920,
        "height": 1094,
        "caption": "One button, a configurable workflow. I designed how people connect an AI action to board content, choose a prompt and set where the output goes.",
        "kind": "First-version walkthrough"
      }
    ]
  },
  "context-toolbars": {
    "overview": {
      "delivered": "I delivered research findings, toolbar proposals for five widget types and a shadow build.",
      "owned": "I analysed existing controls, prototyped variants and partnered with the design lead on five customer sessions.",
      "value": "The proposals explored how to keep common editing actions close while reducing toolbar clutter."
    },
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
    "visualStory": {"highlights": [0, 2], "chapters": [["Designing the flip-card experience", [1]]]},
    "overview": {
      "delivered": "I built a four-week camp in Atlas, Miro’s internal tool for sharing design project updates.",
      "owned": "I designed and coded the weekly prompts, flip cards, activity feed and Sisu levels.",
      "value": "The camp gave designers a reason to take breaks and made those moments visible to teammates."
    },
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
    "visualStory": {"highlights": [0, 2], "chapters": [["From copying in Figma to editing in Uizard", [1, 3]]]},
    "overview": {
      "delivered": "A Figma plugin for transferring selected design elements into Uizard as editable components.",
      "owned": "I owned the plugin design, user research and testing. I worked closely with engineers to understand how the two editors handle design elements and decide what we could reliably import.",
      "value": "Designers can start prototyping in Uizard with the work they already have in Figma, saving time they would otherwise spend recreating it."
    },
    "title": "Figma to Uizard",
    "subtitle": "Bring designs from Figma into Uizard and keep them editable.",
    "role": "Product Designer · Design, research and user testing",
    "statusLines": ["Launched February 2024", "42.6k users"],
    "intro": "The handoff spans two editors. I designed the Figma side around a familiar action: select the elements you need and copy them before continuing in Uizard.",
    "problem": "Teams had already invested in their Figma designs. Recreating those elements in a second editor slowed down the move from design to prototype.",
    "ownership": "I designed the plugin, conducted user research and ran iterative usability tests. I worked closely with engineers to understand how Figma and Uizard represent elements, what would survive the transfer and where the formats differed. Together we defined what the import could preserve reliably and used those limits to shape the workflow.",
    "story": {
      "beats": [
        {"image": 0, "title": "Start with the design you already have", "caption": "The plugin shows how many elements are selected in Figma before you copy them."},
        {"image": 1, "title": "Confirm the copy and show where to go next", "caption": "I designed the confirmation to make it clear that the elements were copied and that the next step happens in the Uizard editor."},
        {"image": 2, "title": "Keep the design editable after import", "caption": "Working with engineering, I helped define what could carry over reliably as native Uizard elements."},
        {"image": 3, "title": "Paste the elements and keep editing", "caption": "In Uizard, the imported buttons and card can be selected and adjusted. That gives designers a starting point for prototyping with their existing work.", "link": {"label": "Screenshot from Uizard’s plugin walkthrough", "url": "https://uizard.io/blog/figma-to-uizard-figma-plugin/"}}
      ]
    },
    "images": [
      {
        "src": "assets/projects/archive/9fcc6704-6aaa-4003-819f-93758a4bf91d.png",
        "width": 1920,
        "height": 1080,
        "caption": "Copy selected elements from Figma into Uizard",
        "kind": "Project screen"
      },
      {
        "src": "assets/projects/archive/90e168f1-a33c-4c7a-b91d-5d080c52a9b4.png",
        "width": 1920,
        "height": 1080,
        "caption": "The plugin confirms that the elements were copied and explains how to paste them in Uizard.",
        "kind": "Project screen"
      },
      {
        "src": "assets/projects/archive/e6244188-fe8f-4bae-b490-1d1a9a5c76c7.png",
        "width": 1920,
        "height": 1080,
        "caption": "Figma elements in the Uizard import workflow.",
        "kind": "Project screen"
      },
      {
        "src": "assets/projects/archive/uizard-editable-import.png",
        "width": 2000,
        "height": 1240,
        "caption": "Imported buttons and a card selected in the Uizard editor, with editable properties in the Design panel.",
        "kind": "Project screen"
      }
    ],
    "decisions": [
      [
        "Keep imported elements editable",
        "I worked with engineering to balance fidelity with editability. The goal was to preserve as much of the original design as the two editors could reliably support, while giving people native Uizard elements they could keep working with."
      ],
      [
        "Make the handoff straightforward",
        "The plugin shows how many elements are selected and provides a Copy action. Designers then paste the selection into the Uizard editor."
      ]
    ],
    "link": {
      "url": "https://uizard.io/blog/figma-to-uizard-figma-plugin/",
      "label": "See the plugin walkthrough on Uizard"
    }
  },
  "dealfront-ui": {
    "visualStory": {"highlights": [0, 3], "chapters": [["Applying the shared UI to everyday workflows", [1, 2]]]},
    "overview": {
      "delivered": "The updated UI rolled out across components from Leadfeeder and Echobot.",
      "owned": "I contributed to the design system, dashboards and the Web Visitors, Promote and Integrations experiences.",
      "value": "Customers moving between the two products get a more consistent interface."
    },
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
    "visualStory": {"highlights": [0, 1], "chapters": [["Connecting visits to sales and marketing workflows", [2, 3, 4]]]},
    "overview": {
      "delivered": "An integration catalogue, CRM setup flows and connected data in Web Visitors.",
      "owned": "I helped design account-level integration management and where connected data appeared in the product.",
      "value": "Sales and marketing teams can act on website visits in the tools they already use."
    },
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
    "overview": {
      "delivered": "Remote-first navigation flows, clickable prototypes and high-fidelity TVBox screens.",
      "owned": "I led UX and UI from viewer research through testing and worked with engineering on hardware constraints.",
      "value": "Viewers with varied habits have a clearer way to navigate, select and go back with the remote."
    },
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
    "overview": {
      "delivered": "UX designs for TomTom’s travel and traffic information portal.",
      "owned": "I designed ways to present real-time data and navigate the portal.",
      "value": "Travellers can find and make sense of live traffic information more easily."
    },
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
        "caption": "Presenting live travel and traffic information in the TomTom portal.",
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
    "visualStory": {"highlights": [1, 4], "chapters": [["Researching how people find university information", [0]], ["Testing navigation and bringing it into the portal", [2, 3]]]},
    "overview": {
      "delivered": "The main University of Lodz site launched in March 2021, with a shared structure for thirteen departments.",
      "owned": "I led UX, designed the information architecture and interactions, and took them from workshops through testing.",
      "value": "Applicants, students and staff can start from their role or a department to find relevant information."
    },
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
      },
      {
        "src": "assets/projects/uol/university-portal-walkthrough.jpg",
        "video": "assets/projects/uol/university-portal-walkthrough.mp4",
        "width": 1920,
        "height": 1184,
        "caption": "A walkthrough of the University of Lodz portal.",
        "kind": "Portal walkthrough"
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
        },
        {
          "image": 12,
          "title": "The portal in motion",
          "caption": "A walkthrough of the university site. I led the UX, information architecture and interaction design. Directors developed the visuals and design language."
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
    "overview": {
      "delivered": "I designed and built the Polcrux Group website from concept to launch.",
      "owned": "I owned research, personas, information architecture and implementation as a one-person team.",
      "value": "The mattress manufacturer gained a complete web presence."
    },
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
        "caption": "Giving the mattress manufacturer a web presence with a site I researched, designed and built.",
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
    "overview": {
      "delivered": "Interface designs for financial-service applications, with support during development.",
      "owned": "I researched daily work onsite in client offices and translated it into UI designs.",
      "value": "The interfaces were designed around the tasks people actually perform at work."
    },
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
        "caption": "Translating onsite research into an interface for everyday financial work.",
        "kind": "Project screen"
      }
    ],
    "decisions": []
  },
  "healthcare": {
    "overview": {
      "delivered": "UX designs for a healthcare web application.",
      "owned": "I led UX design for workflows involving complex medical data.",
      "value": "The interface was designed to make medical information easier for providers to work with."
    },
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
        "caption": "Organising complex medical information for healthcare providers.",
        "kind": "Project screen"
      }
    ],
    "decisions": []
  },
  "grading": {
    "overview": {
      "delivered": "An interface design for a university grading system.",
      "owned": "I researched student and faculty needs and designed the assessment workflow.",
      "value": "The design gave students and educators a clearer way to work through assessments."
    },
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
        "caption": "Designing an assessment workflow informed by research with students and faculty.",
        "kind": "Project screen"
      }
    ],
    "decisions": []
  },
  "tax-calculations": {
    "overview": {
      "delivered": "A Windows application that automated many manual tax calculations on investment transactions.",
      "owned": "I researched the workflow onsite, designed the UX and UI, and tested a clickable prototype with staff.",
      "value": "Bank staff can focus on verifying results and handling exceptions instead of calculating by hand."
    },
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
    "overview": {
      "delivered": "A mobile app concept that combines calendar appointments with vehicle status.",
      "owned": "I designed the experience for checking charge and suggesting stops or travel options.",
      "value": "Drivers can plan around upcoming meetings and know when they’ll need to charge."
    },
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
        "caption": "Using calendar appointments and vehicle status to suggest when and where to charge. Mobile app concept.",
        "kind": "Project screen"
      }
    ],
    "decisions": []
  },
  "time-management": {
    "overview": {
      "delivered": "A modular time-management design built around native components.",
      "owned": "I designed the structure for white-label implementation and flexible branding.",
      "value": "Organisations can apply their own brand while keeping a consistent experience."
    },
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
        "caption": "Using native components and modular layouts to support multiple organisations’ brands.",
        "kind": "Project screen"
      }
    ],
    "decisions": []
  },
  "dad-game": {
    "overview": {
      "delivered": "A playable Father’s Day quest made as a family gift.",
      "owned": "I designed and coded the game with AI assistance and co-designed the story with Zofia and Tymoteusz.",
      "value": "Familiar moments from family life became a game made especially for Dad."
    },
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
