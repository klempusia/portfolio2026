const moreCaseIds=['google-chat','microsoft-work','action-shortcuts','context-toolbars'];
const soon='Case study coming soon.';
const projects=[
{group:'miro',id:'knowledge',title:'Knowledge Integrations',subtitle:'Company knowledge, right where the thinking happens.',tags:'AI EXPERIENCE · PRODUCT STRATEGY',a:'Knowledge',b:'Canvas',challenge:'Bring organizational knowledge from more than 100 source systems into a collaborative canvas, without breaking the flow of work.',approach:'A conversational interface and contextual knowledge access inside Miro. Research and iterative testing helped shape the experience around real customer workflows.'},
{group:'miro',id:'brand-center',title:'Brand Center',subtitle:'Keeping every board on brand.',tags:'ENTERPRISE · DESIGN SYSTEMS',challenge:'Help companies keep their boards consistent with their brand.',approach:soon},
{group:'miro',id:'curated-templates',title:'Curated Templates',subtitle:'The right starting point, picked by your company.',tags:'ENTERPRISE · CONTENT',challenge:'Help admins share company templates that teams can find and trust.',approach:soon},
...moreCaseIds.map(id=>({id,group:'miro',title:portfolioCases[id].title})),
{group:'before',id:'uizard',title:'Figma to Uizard',subtitle:'A bridge between design systems and new ideas.',tags:'DESIGN TOOLS · WORKFLOWS',a:'Figma',b:'Uizard',challenge:'Help people build interactive Uizard prototypes using their existing Figma design systems.',approach:'A plugin that converts Figma components into native Uizard elements. Research and testing informed the handoff between the two tools.'},
{group:'before',id:'dealfront-ui',title:'Dealfront UI',subtitle:'One platform. A shared language.',tags:'SAAS · DESIGN SYSTEMS',a:'Products',b:'Platform',challenge:'After a merger, bring two products together under one brand and rethink the design system and key features.',approach:'Work on the Figma design system, Web Visitors, Promote and dashboards, in collaboration with teams and stakeholders.'},
{group:'before',id:'dealfront-integrations',title:'Integrations',subtitle:'Connecting Dealfront with the tools teams already use.',tags:'SAAS · INTEGRATIONS',challenge:'Connect Dealfront data with the other tools in a sales team’s day.',approach:soon},
{group:'before',id:'tomtom',title:'TomTom',subtitle:'Travel and traffic information, made easier to navigate.',tags:'MOBILITY',challenge:'Travel and traffic information, made easier to navigate.',approach:soon},
{group:'before',id:'revotv',title:'RevoTV',subtitle:'A TV experience designed around the remote control.',tags:'TV · INTERACTION',challenge:'A TVBox experience designed around the constraints of a remote control.',approach:soon},
{group:'before',id:'uol',title:'University of Lodz',subtitle:'One university, 13 department sites, one experience.',tags:'WEB · INFORMATION ARCHITECTURE',challenge:'One coherent experience across a university and 13 department sites.',approach:soon},
{group:'side',id:'dad-game',title:'Dad Game',subtitle:'A side project.',tags:'SIDE PROJECT',challenge:soon,approach:soon},
{group:'side',id:'sisu-camp',title:'Sisu Camp',subtitle:'A side project.',tags:'COMMUNITY · BUILT IN CODE',challenge:soon,approach:soon}
];
projects.push(...[{"group": "before", "id": "polcrux", "title": "Polcrux", "subtitle": "From research to a live website.", "tags": "UX · PRODUCT DESIGN"}, {"group": "before", "id": "financial-services", "title": "Financial services", "subtitle": "Research in the workplace. Interfaces grounded in real tasks.", "tags": "UX · PRODUCT DESIGN"}, {"group": "before", "id": "healthcare", "title": "Healthcare web application", "subtitle": "Making complex medical information easier to work with.", "tags": "UX · PRODUCT DESIGN"}, {"group": "before", "id": "grading", "title": "University grading system", "subtitle": "A clearer assessment workflow for students and educators.", "tags": "UX · PRODUCT DESIGN"}, {"group": "before", "id": "tax-calculations", "title": "Tax calculations", "subtitle": "From manual calculations to a focused banking workflow.", "tags": "UX · PRODUCT DESIGN"}, {"group": "before", "id": "ev-concept", "title": "EV companion", "subtitle": "A calendar that knows when the car needs charging.", "tags": "UX · PRODUCT DESIGN"}, {"group": "before", "id": "time-management", "title": "Time management", "subtitle": "A flexible system that different organisations can make their own.", "tags": "UX · PRODUCT DESIGN"}]);
const projectEmployers={
 'uizard':'Uizard',
 'dealfront-ui':'Dealfront',
 'dealfront-integrations':'Dealfront',
 'tax-calculations':'GFT Technologies',
 'uol':'Inovatica'
};
// Every case has its own page; the studio and the project list link to it.
const projectURL=id=>`project.html?id=${encodeURIComponent(id)}`;
const featuredWork=[['brand-center','Brand Themes'],['knowledge','From a third-party AI integration to a platform-wide solution'],['uizard','Figma to Uizard']];
const featuredIds=new Set(featuredWork.map(([id])=>id));
const moreProjectPriority=['google-chat','curated-templates','microsoft-work','dealfront-ui','dealfront-integrations','tomtom','uol','dad-game'];
const moreProjects=[
 ...moreProjectPriority.map(id=>projects.find(project=>project.id===id)),
 ...projects.filter(project=>!featuredIds.has(project.id)&&!moreProjectPriority.includes(project.id))
];
