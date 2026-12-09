// Workflow automation hub (/workflow-automation/): automation tools and use cases.
// Facts reviewed against official documentation in December 2026. No vendor prices.
import type { Hub, HubChild } from './types';
import { platformGuides } from '../platforms';

const hubPath = 'workflow-automation';
const href = (slug: string) => `/${hubPath}/${slug}/`;
const price = 'workflow-automation';

const children: HubChild[] = [
  // ── Tools ─────────────────────────────────────────────────────────────
  {
    slug: 'n8n',
    title: 'n8n Automation Development',
    name: 'n8n',
    group: 'tools',
    badge: 'Self-host or cloud',
    icon: 'n8n',
    scene: 'automation',
    sceneLabel: 'Workflows you can host yourself',
    nodes: ['Trigger', 'Logic', 'AI', 'Action'],
    highlights: [
      'Self-hosted or n8n Cloud',
      'Code where it helps',
      'AI agent workflows',
      'Error handling and logs',
    ],
    noun: 'n8n',
    answer:
      'n8n is a workflow automation tool that connects apps, APIs and AI models in visual workflows, with code nodes when logic needs JavaScript or Python. It can run on n8n’s cloud or be self-hosted on your own server under its fair-code Sustainable Use License. Its AI nodes can build agents that choose which tools to call.',
    tools: 'n8n Cloud or self-hosted n8n, webhooks, code nodes, AI agent nodes',
    intro:
      'Automate repeated work with n8n: workflows that connect your apps and AI, hosted on n8n Cloud or your own server, with error handling so nothing fails silently.',
    scope: [
      'Map the process, its triggers, data and failure cases before building.',
      'Build and test the workflow in n8n, adding code or AI steps only where they help.',
      'Add error alerts and logging, then document how to change or pause it.',
    ],
    decision:
      'Choose n8n when you want control, complex logic, AI agents or self-hosting for data or cost reasons. For simple app-to-app tasks a non-technical team will maintain, compare Zapier.',
    handover:
      'Run the workflow with real and unusual data, show where to see executions and errors, and agree who is alerted when it fails.',
    enquiry:
      'Describe the process, the apps involved and whether data must stay on your own servers.',
    faqs: [
      [
        'Is n8n free?',
        'The self-hosted Community Edition can be used free under n8n’s Sustainable Use License, but you pay for and maintain the server. n8n Cloud is a paid, managed option.',
      ],
      [
        'Should I self-host n8n?',
        'Self-host when data control or volume makes it worthwhile and someone can maintain updates, backups and security. Otherwise n8n Cloud is simpler.',
      ],
      [
        'Is n8n open source?',
        'n8n describes itself as fair-code. Its source is available and self-hosting is allowed, but the licence restricts some commercial uses, so it is not OSI open source.',
      ],
    ],
    deliverables: [
      ['Process map', 'Triggers, data, decisions and failure cases written down before building.'],
      ['Working workflow', 'The n8n workflow built, tested with real data and deployed.'],
      ['Monitoring and notes', 'Error alerts, logs and a guide to changing or pausing it.'],
    ],
    example: [
      'Routing website enquiries with AI',
      'A consultancy gets mixed enquiries through its site. An n8n workflow classifies each one with an AI model, adds it to the CRM with the right owner and replies with relevant information, flagging anything unclear for a person.',
    ],
    check:
      'List the apps and accounts involved, confirm API access and decide between n8n Cloud and self-hosting.',
    costs:
      'The quote depends on the number of steps and integrations, AI use, error handling and whether self-hosting is set up.',
    source: ['n8n docs: choose how to use n8n', 'https://docs.n8n.io/choose-n8n/'],
    pairs: ['ai-agents', 'crm-automation', 'make'],
    guide: 'n8n',
    priceKey: price,
    capabilities: {
      can: [
        'Runs on n8n Cloud or on your own server',
        'JavaScript or Python code nodes for custom logic',
        'AI agent nodes that call tools and models',
        'Billed per workflow run on cloud, not per step',
      ],
      limits: [
        'More technical than Zapier or Make',
        'Self-hosting means you maintain updates, backups and security',
        'Fair-code licence restricts some commercial uses',
        'Fewer ready-made app integrations than Zapier',
      ],
    },
  },
  {
    slug: 'make',
    title: 'Make.com Automation Development',
    name: 'Make',
    group: 'tools',
    badge: 'Visual scenarios',
    icon: 'make',
    scene: 'crm',
    sceneLabel: 'Visual scenarios between your apps',
    nodes: ['Trigger', 'Router', 'Filter', 'Action'],
    highlights: [
      'Visual scenario builder',
      'Routers, filters and iterators',
      'Hundreds of app modules',
      'Error handlers built in',
    ],
    noun: 'Make (formerly Integromat)',
    answer:
      'Make, formerly Integromat, is a cloud automation platform where workflows, called scenarios, are built visually by connecting app modules. Routers, filters and iterators handle branching and lists, and error handlers manage failures. Usage is billed by the operations or credits each scenario uses.',
    tools: 'Make scenarios, routers, filters, iterators, webhooks',
    intro:
      'Automate your processes with Make: visual scenarios that connect your apps, handle branches and errors, and stay readable for the next person who opens them.',
    scope: [
      'Map the process and estimate how many operations it will use.',
      'Build the scenario with clear routes, filters and error handlers.',
      'Test with real data, name every module clearly and document the scenario.',
    ],
    decision:
      'Choose Make for visual, multi-step automations with branching logic. If you need self-hosting or heavy custom code, compare n8n.',
    handover:
      'Walk through the scenario, its history and error notifications with the person who owns it.',
    enquiry: 'Describe the process, apps involved and roughly how often it runs.',
    faqs: [
      [
        'Is Make cheaper than Zapier?',
        'It depends on your volume and steps. Make bills by operations or credits, Zapier by tasks. Estimate your usage before choosing.',
      ],
      [
        'Can Make handle complex logic?',
        'Yes. Routers, filters, iterators and aggregators handle branching and lists. Very complex logic may be easier to maintain in n8n with code.',
      ],
    ],
    deliverables: [
      ['Process map and usage estimate', 'What the scenario does and roughly what it will use.'],
      ['Tested scenario', 'Scenario built with routes, filters and error handlers.'],
      ['Documentation', 'Module names, notes and an owner’s walkthrough.'],
    ],
    example: [
      'Turning orders into fulfilment tasks',
      'A small shop sends each new order to its fulfilment sheet, notifies the team in chat for priority orders and emails customers when tracking is added, with an error route if any step fails.',
    ],
    check: 'Confirm the apps have Make modules or an API, and estimate monthly volume.',
    costs: 'The quote depends on the number of scenarios, steps, integrations and error handling.',
    source: [
      'Make Help Center: create your first scenario',
      'https://help.make.com/create-your-first-scenario',
    ],
    pairs: ['ecommerce-automation', 'zapier', 'reporting-automation'],
    priceKey: price,
    capabilities: {
      can: [
        'Visual builder that shows the whole flow',
        'Routers, filters, iterators and aggregators',
        'Built-in error handlers',
        'Large library of app modules',
      ],
      limits: [
        'Cloud only, with no self-hosting',
        'Usage-based billing can grow with volume',
        'Large scenarios can become hard to read',
        'Limited custom code compared with n8n',
      ],
    },
  },
  {
    slug: 'zapier',
    title: 'Zapier Automation Development',
    name: 'Zapier',
    group: 'tools',
    badge: 'Largest app library',
    icon: 'zapier',
    scene: 'leads',
    sceneLabel: 'Zaps between the apps you use',
    nodes: ['Trigger', 'Filter', 'Action', 'Notify'],
    highlights: [
      'Thousands of app integrations',
      'Easy for non-technical teams',
      'Paths, filters and formatters',
      'AI steps and agents',
    ],
    noun: 'Zapier',
    answer:
      'Zapier is a cloud automation platform that connects thousands of apps through workflows called Zaps. Each Zap has a trigger and one or more actions, with filters, paths and formatters for logic. It is the easiest of the main tools for non-technical teams, and usage is billed by tasks.',
    tools: 'Zapier Zaps, filters, paths, formatter, webhooks',
    intro:
      'Automate everyday tasks between your apps with Zapier: reliable Zaps your team can understand, with filters and paths so each one does exactly what you need.',
    scope: [
      'Map the task, apps and conditions, and estimate monthly task use.',
      'Build Zaps with clear names, filters and paths, testing each step.',
      'Turn on error notifications and show your team how to check Zap history.',
    ],
    decision:
      'Choose Zapier when a non-technical team will own the automations and the apps you use are in its library. For high volume or complex logic, compare Make or n8n.',
    handover:
      'Show your team the Zap history, how to replay a failed run and who gets error emails.',
    enquiry: 'List the apps involved and what should happen when.',
    faqs: [
      [
        'Why is my Zapier bill growing?',
        'Zapier bills by tasks, so high-volume Zaps or unnecessary steps add up. Filters and smarter structure reduce task use.',
      ],
      [
        'Can Zapier connect to apps it does not list?',
        'Often, through webhooks or an app’s API. Check what the app supports during planning.',
      ],
    ],
    deliverables: [
      ['Task map', 'Triggers, actions, conditions and expected task use.'],
      ['Tested Zaps', 'Clearly named Zaps with filters, paths and error notifications.'],
      ['Team walkthrough', 'How to read Zap history and fix common issues.'],
    ],
    example: [
      'Lead follow-up without copy and paste',
      'Every website form entry is added to the CRM, a welcome email is sent and the sales channel is notified. A filter skips spam, and a path sends large enquiries straight to the owner.',
    ],
    check: 'Confirm each app is supported and who owns the Zapier account.',
    costs: 'The quote depends on the number of Zaps, steps and integrations.',
    source: [
      'Zapier Help Center: glossary',
      'https://help.zapier.com/hc/en-us/articles/8496181725453',
    ],
    pairs: ['crm-automation', 'email-automation', 'make'],
    priceKey: price,
    capabilities: {
      can: [
        'The largest library of ready-made app integrations',
        'Easy for non-technical teams to build and read',
        'Filters, paths, formatters and webhooks',
        'AI steps and Zapier Agents',
      ],
      limits: [
        'Cloud only, with no self-hosting',
        'Task-based billing grows with volume',
        'Complex logic gets awkward and costly',
        'Less control over code and data flow than n8n',
      ],
    },
  },
  {
    slug: 'power-automate',
    title: 'Microsoft Power Automate Development',
    name: 'Power Automate',
    group: 'tools',
    badge: 'Microsoft 365',
    icon: 'power',
    scene: 'portal',
    sceneLabel: 'Automation inside Microsoft 365',
    nodes: ['Trigger', 'Approve', 'Update', 'Notify'],
    highlights: [
      'Built for Microsoft 365',
      'Cloud and desktop flows',
      'Approvals in Teams and Outlook',
      'AI Builder for documents',
    ],
    noun: 'Microsoft Power Automate',
    answer:
      'Power Automate is Microsoft’s automation service. Cloud flows connect Microsoft 365 apps such as Outlook, Teams, SharePoint and Excel with other services, while desktop flows automate tasks in desktop applications through robotic process automation. AI Builder adds document processing, and licensing depends on your Microsoft plans and the connectors used.',
    tools: 'Power Automate cloud and desktop flows, connectors, AI Builder',
    intro:
      'Automate work inside Microsoft 365 with Power Automate: approvals in Teams and Outlook, SharePoint and Excel updates, and document processing that saves manual entry.',
    scope: [
      'Map the process and check which connectors and licences it needs.',
      'Build cloud or desktop flows with approvals, conditions and error handling.',
      'Test with real users and document ownership in your Microsoft environment.',
    ],
    decision:
      'Choose Power Automate when your organisation runs on Microsoft 365 and the process lives in Outlook, Teams, SharePoint or Excel.',
    handover:
      'Run the flow with the people involved, check approvals and show the owner the run history.',
    enquiry: 'Describe the process, the Microsoft apps involved and your Microsoft 365 plan.',
    faqs: [
      [
        'Is Power Automate included in Microsoft 365?',
        'Many Microsoft 365 plans include Power Automate with standard connectors. Premium connectors, desktop flows at scale and AI Builder may need extra licences.',
      ],
      [
        'What is the difference between cloud and desktop flows?',
        'Cloud flows connect online services. Desktop flows automate clicks and typing in desktop applications that have no API.',
      ],
    ],
    deliverables: [
      ['Process and licence check', 'The flow mapped, with connectors and licences confirmed.'],
      ['Tested flows', 'Cloud or desktop flows with approvals and error handling.'],
      ['Ownership notes', 'Who owns the flow, its connections and how to change it.'],
    ],
    example: [
      'Purchase approvals in Teams',
      'A request form starts a flow that asks the right manager to approve in Teams, logs the decision in SharePoint and emails the requester, escalating if nobody responds.',
    ],
    check: 'Confirm your Microsoft 365 plan and whether premium connectors are needed.',
    costs: 'The quote depends on flows, connectors, approvals and any desktop automation.',
    source: [
      'Microsoft Learn: what is Power Automate?',
      'https://learn.microsoft.com/en-us/power-automate/flow-types',
    ],
    pairs: ['document-automation', 'reporting-automation', 'crm-automation'],
    priceKey: price,
    capabilities: {
      can: [
        'Deep integration with Microsoft 365',
        'Cloud flows and desktop automation (RPA)',
        'Built-in approvals in Teams and Outlook',
        'AI Builder for document processing',
      ],
      limits: [
        'Best inside the Microsoft ecosystem',
        'Premium connectors and AI Builder need extra licences',
        'Licensing can be complex to plan',
        'Fewer non-Microsoft integrations than Zapier',
      ],
    },
  },

  // ── Use cases ─────────────────────────────────────────────────────────
  {
    slug: 'crm-automation',
    title: 'CRM & Lead Automation',
    name: 'CRM & lead automation',
    group: 'uses',
    badge: 'Sales',
    icon: 'crm',
    scene: 'leads',
    sceneLabel: 'Every lead followed up',
    nodes: ['Capture', 'Enrich', 'Assign', 'Follow up'],
    highlights: [
      'Leads captured from every form',
      'Assigned to the right person',
      'Instant first response',
      'No lead left without follow-up',
    ],
    noun: 'CRM and lead automation',
    answer:
      'CRM and lead automation captures enquiries from forms, ads and email, adds them to the CRM with the right details, assigns them to the right person and starts follow-up automatically. It shortens response times and makes sure no lead is forgotten.',
    tools: 'CRM workflows, n8n, Make or Zapier, forms, email',
    intro:
      'Make sure every lead is captured, assigned and followed up: enquiries flow from your website and ads into the CRM, with instant replies and reminders for your team.',
    scope: [
      'Map every lead source and what should happen to each enquiry.',
      'Connect sources to the CRM, assign owners and start follow-up sequences.',
      'Add reminders for stalled leads and test each route end to end.',
    ],
    decision:
      'Start here when leads arrive in several places, responses are slow or enquiries get lost between inbox and CRM.',
    handover: 'Send a test enquiry from each source and follow it through the CRM and follow-up.',
    enquiry: 'List your lead sources, CRM and what a good follow-up looks like.',
    faqs: [
      [
        'Which CRM works best?',
        'The one your team will use. HubSpot, Pipedrive, Zoho and others all support automation through their own workflows or tools like n8n, Make and Zapier.',
      ],
      [
        'Can follow-up feel personal if automated?',
        'Yes, when messages use the enquiry’s details and a person steps in at the right moment.',
      ],
    ],
    deliverables: [
      ['Lead flow map', 'Every source and route from enquiry to follow-up.'],
      ['Connected CRM', 'Leads captured, assigned and followed up automatically.'],
      ['Reminders and testing', 'Stalled-lead reminders and end-to-end tests.'],
    ],
    example: [
      'A trades business that missed callbacks',
      'Enquiries from the website, Google and email go straight into the CRM, the customer gets an instant reply and the right engineer is assigned, with a reminder if nobody calls back within a day.',
    ],
    check: 'Confirm CRM access and who should own each type of lead.',
    costs: 'The quote depends on lead sources, CRM setup and follow-up complexity.',
    source: [
      'HubSpot: create workflows',
      'https://knowledge.hubspot.com/workflows/create-workflows',
    ],
    pairs: ['email-automation', 'ai-agents', 'zapier'],
    related: ['CRM & email integrations', '/crm-email-integrations/'],
    priceKey: price,
  },
  {
    slug: 'email-automation',
    title: 'Email Marketing Automation',
    name: 'Email marketing automation',
    group: 'uses',
    badge: 'Marketing',
    icon: 'email',
    scene: 'crm',
    sceneLabel: 'The right email at the right time',
    nodes: ['Sign-up', 'Welcome', 'Nurture', 'Convert'],
    highlights: [
      'Welcome and nurture sequences',
      'Triggered by real behaviour',
      'Segments that make sense',
      'Connected to your website',
    ],
    noun: 'email marketing automation',
    answer:
      'Email marketing automation sends emails triggered by what people do, such as signing up, booking, buying or going quiet, rather than one-off newsletters. It uses tools such as Mailchimp, Klaviyo or a CRM to run welcome, nurture and follow-up sequences for the right segments.',
    tools: 'Mailchimp, Klaviyo or CRM email, website forms, segments',
    intro:
      'Send the right email when it matters: welcome, nurture and follow-up sequences triggered by what subscribers and customers do on your site.',
    scope: [
      'Plan sequences, triggers and segments around your customer journey.',
      'Connect your website, forms or store to the email tool.',
      'Write or refine emails, then test triggers and timing.',
    ],
    decision:
      'Start here when people sign up or buy but hear nothing useful afterwards, or when newsletters are the only emails you send.',
    handover:
      'Trigger each sequence with a test contact and review timing, content and unsubscribe handling.',
    enquiry: 'Share your email tool, audience and the journeys you want to automate.',
    faqs: [
      [
        'Which email tool should I use?',
        'Mailchimp suits many small businesses, Klaviyo suits online stores, and a CRM’s built-in email suits sales-led teams.',
      ],
      [
        'Do automated emails hurt deliverability?',
        'Not when they are wanted, relevant and sent from a properly authenticated domain.',
      ],
    ],
    deliverables: [
      ['Journey plan', 'Sequences, triggers and segments mapped.'],
      ['Connected email tool', 'Website, forms or store sending data to the email tool.'],
      ['Tested sequences', 'Emails, timing and unsubscribes tested.'],
    ],
    example: [
      'A course creator’s welcome sequence',
      'New subscribers get a welcome email, a useful guide two days later and a course invitation a week after, while anyone who buys moves to an onboarding sequence instead.',
    ],
    check:
      'Confirm your sending domain is authenticated and you have consent for marketing emails.',
    costs: 'The quote depends on sequences, segments, integrations and copywriting.',
    source: [
      'Mailchimp: about marketing automation flows',
      'https://mailchimp.com/help/about-customer-journeys/',
    ],
    pairs: ['crm-automation', 'ecommerce-automation', 'make'],
    related: ['CRM & email integrations', '/crm-email-integrations/'],
    priceKey: price,
  },
  {
    slug: 'ai-agents',
    title: 'AI Agent & AI Workflow Automation',
    name: 'AI agents & AI workflows',
    group: 'uses',
    badge: 'AI',
    icon: 'ai',
    scene: 'answer',
    sceneLabel: 'AI that works inside your process',
    nodes: ['Input', 'Reason', 'Tools', 'Review'],
    highlights: [
      'AI steps inside real workflows',
      'Agents that use your tools',
      'Human review where it matters',
      'Logged and measurable',
    ],
    noun: 'AI workflow automation',
    answer:
      'AI workflow automation adds language models to business processes to read, classify, summarise or draft, and AI agents go further by deciding which tools or steps to use. Built in tools like n8n, Make or Zapier, they work best with clear limits, human review for important decisions and logs of what the AI did.',
    tools: 'n8n AI agents, Make or Zapier AI steps, OpenAI, Anthropic or other models',
    intro:
      'Put AI to work inside your processes: classify enquiries, summarise documents, draft replies or run agents that use your tools, with human review and logs built in.',
    scope: [
      'Pick a process where AI saves real time and define what good output looks like.',
      'Build the workflow or agent with limits, tools and human review steps.',
      'Test with real examples, log every run and measure accuracy.',
    ],
    decision:
      'Start with a narrow, repeated task such as sorting enquiries or summarising documents. Avoid giving AI final say on decisions with legal or financial impact.',
    handover:
      'Review a batch of real outputs together, agree the review step and show where logs are kept.',
    enquiry: 'Describe the task, examples of inputs and what a correct result looks like.',
    faqs: [
      [
        'Is my data safe with AI tools?',
        'It depends on the provider and settings. Choose providers and plans whose data policies fit your needs, and send only the data a task requires.',
      ],
      [
        'Can AI agents make mistakes?',
        'Yes. Good designs limit what agents can do, check outputs and keep a person in the loop for important actions.',
      ],
    ],
    deliverables: [
      ['Use case and success measure', 'The task, limits and what a good result looks like.'],
      ['AI workflow or agent', 'Built with tools, prompts, limits and review steps.'],
      ['Testing and logs', 'Accuracy tested on real examples, with every run logged.'],
    ],
    example: [
      'Summarising support emails for the team',
      'Each support email is summarised, tagged by topic and urgency, and posted to the right team channel with a suggested reply, which a person edits before sending.',
    ],
    check: 'Decide which data AI may process and who reviews its output.',
    costs:
      'The quote depends on the task, tools, integrations and testing, plus AI usage costs paid to the provider.',
    source: ['n8n docs: integrate AI', 'https://docs.n8n.io/advanced-ai/'],
    pairs: ['n8n', 'crm-automation', 'document-automation'],
    priceKey: price,
  },
  {
    slug: 'ecommerce-automation',
    title: 'E-commerce Automation',
    name: 'E-commerce automation',
    group: 'uses',
    badge: 'Online stores',
    icon: 'cart',
    scene: 'orders',
    sceneLabel: 'Orders that run themselves',
    nodes: ['Order', 'Stock', 'Ship', 'Review'],
    highlights: [
      'Orders to fulfilment automatically',
      'Stock and supplier updates',
      'Customer notifications',
      'Shopify Flow or WooCommerce webhooks',
    ],
    noun: 'e-commerce automation',
    answer:
      'E-commerce automation handles repeated store tasks without manual work: sending orders to fulfilment, updating stock, tagging customers, alerting staff about high-value or risky orders and asking for reviews. It uses tools such as Shopify Flow, WooCommerce webhooks, n8n, Make or Zapier.',
    tools: 'Shopify Flow, WooCommerce webhooks, n8n, Make, Zapier',
    intro:
      'Take repeated store tasks off your team: orders, stock, fulfilment, customer tags and review requests handled automatically, with alerts when something needs a person.',
    scope: [
      'List the store tasks your team repeats each day.',
      'Automate them with the store’s own tools or a connected workflow.',
      'Test with sample orders, including refunds and edge cases.',
    ],
    decision:
      'Start here when order volume grows faster than your team, or the same order tasks are done by hand every day.',
    handover: 'Place test orders, including a refund, and check every automated step.',
    enquiry: 'Share your store platform, apps and the tasks you repeat.',
    faqs: [
      [
        'Shopify Flow or a separate tool?',
        'Use Shopify Flow for tasks inside Shopify. Use n8n, Make or Zapier when the process involves other systems.',
      ],
      [
        'Can WooCommerce be automated too?',
        'Yes, through webhooks, plugins or the REST API connected to an automation tool.',
      ],
    ],
    deliverables: [
      ['Task list', 'Repeated store tasks listed and prioritised.'],
      ['Automations', 'Built in the store’s tools or a connected workflow.'],
      ['Order testing', 'Sample orders, refunds and edge cases tested.'],
    ],
    example: [
      'A store that tags and routes orders',
      'High-value orders are flagged to the owner, wholesale customers are tagged automatically and supplier stock files update inventory every morning.',
    ],
    check: 'Confirm admin and API access to your store and connected apps.',
    costs: 'The quote depends on the tasks, platforms and integrations involved.',
    source: [
      'Shopify Help Center: Shopify Flow',
      'https://help.shopify.com/en/manual/shopify-flow',
    ],
    pairs: ['email-automation', 'make', 'reporting-automation'],
    related: ['E-commerce development', '/ecommerce-development/'],
    priceKey: price,
  },
  {
    slug: 'document-automation',
    title: 'Invoice & Document Automation',
    name: 'Invoice & document automation',
    group: 'uses',
    badge: 'Admin & finance',
    icon: 'invoice',
    scene: 'portal',
    sceneLabel: 'Documents filed and processed for you',
    nodes: ['Receive', 'Extract', 'Check', 'File'],
    highlights: [
      'Data extracted from documents',
      'Invoices into accounting',
      'Contracts and PDFs generated',
      'Checks before anything is posted',
    ],
    noun: 'document automation',
    answer:
      'Document automation reads, creates and files business documents without manual entry. It can extract data from invoices or forms using AI document processing, send it to accounting or spreadsheets, generate quotes and contracts from templates, and file everything in the right folder, with checks before anything is posted.',
    tools: 'AI document processing, accounting apps, n8n, Make, Power Automate',
    intro:
      'Stop retyping documents: invoices, forms and receipts read automatically, data sent to accounting, and quotes or contracts generated and filed, with checks along the way.',
    scope: [
      'List the documents you handle and where their data must go.',
      'Set up extraction, generation and filing with validation rules.',
      'Test with real documents, including poor scans and unusual layouts.',
    ],
    decision:
      'Start here when staff spend hours copying data from documents or creating the same paperwork by hand.',
    handover:
      'Process a batch of real documents together and review anything flagged for checking.',
    enquiry: 'Send sample documents and tell me where their data goes today.',
    faqs: [
      [
        'How accurate is AI document extraction?',
        'Good on clear, consistent documents and weaker on poor scans or unusual layouts. Validation rules and a review step catch errors.',
      ],
      [
        'Can quotes and contracts be generated automatically?',
        'Yes, from templates filled with data from your CRM, forms or spreadsheets.',
      ],
    ],
    deliverables: [
      ['Document map', 'Each document type and where its data must go.'],
      ['Extraction and generation', 'Automations with validation and filing rules.'],
      ['Real-document testing', 'Tested with real and difficult examples.'],
    ],
    example: [
      'Supplier invoices into accounting',
      'Invoices arriving by email are read, matched to the supplier and added to accounting as drafts, while anything that does not match is flagged for a person to check.',
    ],
    check: 'Confirm access to your accounting tool and any data protection rules.',
    costs: 'The quote depends on document types, volume, integrations and AI processing costs.',
    source: [
      'Microsoft Learn: document processing with AI Builder',
      'https://learn.microsoft.com/en-us/ai-builder/form-processing-model-overview',
    ],
    pairs: ['power-automate', 'ai-agents', 'reporting-automation'],
    priceKey: price,
  },
  {
    slug: 'reporting-automation',
    title: 'Reporting & Data Sync Automation',
    name: 'Reporting & data sync',
    group: 'uses',
    badge: 'Data',
    icon: 'report',
    scene: 'dashboard',
    sceneLabel: 'Numbers updated without spreadsheets',
    nodes: ['Collect', 'Clean', 'Sync', 'Report'],
    highlights: [
      'Data pulled from every tool',
      'Systems kept in sync',
      'Scheduled reports',
      'Dashboards that stay current',
    ],
    noun: 'reporting and data sync automation',
    answer:
      'Reporting and data sync automation collects data from your tools, cleans it and keeps systems in step, so reports and dashboards update themselves. Typical examples are syncing contacts between a CRM and an email tool, combining sales and ad data in a sheet and sending a weekly summary automatically.',
    tools: 'Google Sheets, Looker Studio, n8n, Make, APIs',
    intro:
      'Stop building the same report every week: data collected from your tools, systems kept in sync and reports or dashboards that update on their own.',
    scope: [
      'Agree the numbers that matter and where each comes from.',
      'Build scheduled syncs and data cleaning between your tools.',
      'Deliver the report or dashboard and test it against known figures.',
    ],
    decision:
      'Start here when someone spends hours each week copying numbers between tools, or two systems disagree about the same customer.',
    handover:
      'Compare the automated report with a manual one for the same period and agree who owns it.',
    enquiry: 'List the tools that hold your data and the report you build by hand today.',
    faqs: [
      [
        'Can you sync my CRM and email tool both ways?',
        'Often, yes. Two-way syncs need rules for which system wins when data conflicts.',
      ],
      [
        'Do I need a data warehouse?',
        'Most small businesses do not. A well-structured sheet or dashboard tool is enough until data volume grows.',
      ],
    ],
    deliverables: [
      ['Metric map', 'The numbers that matter and their sources.'],
      ['Syncs and cleaning', 'Scheduled data flows with cleaning rules.'],
      ['Report or dashboard', 'Checked against known figures.'],
    ],
    example: [
      'A weekly sales summary that writes itself',
      'Every Monday, sales from the store, leads from the CRM and ad spend are combined in a sheet and a short summary is emailed to the owners.',
    ],
    check: 'Confirm API access to each tool and who should receive reports.',
    costs: 'The quote depends on data sources, sync frequency, cleaning and reporting.',
    source: [
      'Google Sheets API overview',
      'https://developers.google.com/sheets/api/guides/concepts',
    ],
    pairs: ['crm-automation', 'make', 'ecommerce-automation'],
    related: ['Analytics dashboards', '/analytics-dashboards/'],
    priceKey: price,
  },
];

export const automation: Hub = {
  key: 'automation',
  name: 'Workflow automation',
  eyebrow: 'AUTOMATION',
  startAccent: 'an automation project?',
  allLabel: 'All automation services',
  heroLinks: [
    ['Compare automation tools', '#automation-tools'],
    ['Explore all automation services', '#automation-services'],
  ],
  path: hubPath,
  parents: [['Services', '/services/']],
  role: 'workflow automation developer',
  docsLabel: 'Official documentation',
  groups: [
    {
      key: 'tools',
      eyebrow: 'AUTOMATION TOOLS',
      title: 'Choose the right automation tool',
      intro:
        'n8n, Make, Zapier and Power Automate all connect apps, but differ in hosting, cost model, technical depth and the ecosystem they fit best.',
    },
    {
      key: 'uses',
      eyebrow: 'WHAT TO AUTOMATE',
      title: 'Automations built around your work',
      intro:
        'Leads, emails, AI tasks, store orders, documents and reports: the repeated jobs that cost your team the most time.',
    },
  ],
  children,
  routes: [
    {
      icon: 'n8n',
      question: 'Not sure which tool to use?',
      label: 'Compare n8n, Make, Zapier and Power Automate',
      href: '#automation-compare',
    },
    {
      icon: 'crm',
      question: 'Losing leads or replying slowly?',
      label: 'Start with CRM and lead automation',
      href: href('crm-automation'),
    },
    {
      icon: 'ai',
      question: 'Want AI to take on real tasks?',
      label: 'Explore AI agents and AI workflows',
      href: href('ai-agents'),
    },
    {
      icon: 'invoice',
      question: 'Drowning in admin?',
      label: 'Automate invoices, documents and reports',
      href: '#automation-uses',
    },
  ],
  startIntro:
    'Start with the job, not the tool. Pick one repeated process that costs real time, map what happens at each step and what can go wrong, then choose the tool that fits your team and data.',
  guides: [
    { title: 'All platform guides', href: '/platforms/', note: 'Explainers for each platform' },
    {
      title: 'CRM & email integrations',
      href: '/crm-email-integrations/',
      note: 'Related service',
    },
    { title: 'Analytics dashboards', href: '/analytics-dashboards/', note: 'Related service' },
  ],
  childGuides: [
    {
      title: 'Compare automation tools',
      href: '/workflow-automation/#automation-compare',
      note: 'Comparison table',
    },
    {
      title: 'All automation services',
      href: '/workflow-automation/',
      note: 'Tools and use cases',
    },
  ],
  about: {
    eyebrow: 'AUTOMATION GUIDES',
    title: 'About',
    accent: 'workflow automation.',
    paragraphs: [
      'Workflow automation connects the apps you already use so repeated tasks happen on their own: a form entry becomes a CRM record, an order becomes a fulfilment task, an invoice becomes an accounting entry.',
      ...(platformGuides.find((guide) => guide.slug === 'n8n')?.what.slice(0, 1) ?? []),
    ],
  },
  capsIntro:
    'Every automation tool makes different trade-offs in hosting, cost and technical depth. Knowing them up front avoids rebuilding later.',
  capsSource: 'each vendor’s own documentation',
  capsNote:
    'Plans and features change, so I confirm them for your account before scoping the work.',
  compare: {
    title: 'Compare the automation tools at a glance',
    intro: 'How n8n, Make, Zapier and Power Automate differ, and where each is limited.',
    group: 'tools',
    note: 'Based on each vendor’s own documentation, reviewed December 2026. Pricing and plans change often, so I check them for your volume before recommending a tool.',
    link: 'Compare all automation tools',
    label: 'Automation tool comparison table',
    columns: [
      ['n8n', 'n8n'],
      ['make', 'Make'],
      ['zapier', 'Zapier'],
      ['power-automate', 'Power Automate'],
    ],
    rows: [
      [
        'Hosting',
        'n8n Cloud or self-hosted',
        'Cloud only',
        'Cloud only',
        'Microsoft cloud, plus desktop flows',
      ],
      [
        'Billed by',
        'Workflow runs (cloud); server cost if self-hosted',
        'Operations or credits',
        'Tasks',
        'Microsoft licences and connectors',
      ],
      [
        'Best for',
        'Technical teams, AI agents, data control',
        'Visual multi-step logic',
        'Non-technical teams, many apps',
        'Organisations on Microsoft 365',
      ],
      [
        'Custom code',
        'JavaScript and Python nodes',
        'Limited',
        'Limited code steps',
        'Expressions; desktop scripting',
      ],
      [
        'AI features',
        'AI agent and LangChain nodes',
        'AI modules and agents',
        'AI steps and Zapier Agents',
        'Copilot and AI Builder',
      ],
      [
        'Main limitation',
        'More technical; self-hosting needs upkeep',
        'Large scenarios get hard to read',
        'Costs grow with volume',
        'Best inside Microsoft only',
      ],
    ],
  },
};
