const projectId = 'axon-evidence-ai'

const financialModel = {
  customers: 20,
  annualSubscription: 50000,
  expenses: [
    { label: 'Three employees, including benefits', amount: 300000 },
    { label: 'Evidence AI processing and drafting', amount: 55000 },
    { label: 'Google Cloud infrastructure', amount: 40000 },
    { label: 'Microsoft Security Copilot', amount: 35040 },
    { label: 'ServiceNow licensing', amount: 30000 },
    { label: 'Databricks and LangGraph', amount: 20000 },
    { label: 'Security, backups, and monitoring', amount: 20000 },
    { label: 'Power BI Pro for 28 users', amount: 4704 },
  ],
}

export const AXON_RESEARCH_PROJECT = {
  id: projectId,
  instance: 'INSTANCE_06',
  title: 'Axon Evidence AI — Enterprise Architecture & Strategy',
  categories: ['Research & System Design', 'Cybersecurity', 'Cloud Infrastructure'],
  type: 'Independent Academic Research Proposal — Wayne State University',
  status: 'Research Completed',
  research: true,
  desc: 'Researched a security-first integration layer for digital evidence management, with AI orchestration, cloud infrastructure, operational reporting, and an academic cost model.',
  tags: ['Enterprise Architecture', 'Google Cloud', 'LangGraph', 'Zero Trust', 'Power BI'],
  overviewHeading: 'Executive Summary',
  overview: 'I designed a proposal to connect an existing evidence platform with AI workflows, security monitoring, and Power BI reporting. The design keeps original evidence in agency-controlled storage and routes sensitive actions through human approval. I compared hosting options and modeled the costs of serving 20 police departments.',
  scope: 'This independent university proposal describes a concept and its projected costs. Axon did not commission, endorse, or deploy it.',
  goalHeading: 'Business Problem',
  goal: [
    'Agencies must protect sensitive recordings, reports, and chain-of-custody records. Separate evidence, support, security, cloud, and billing systems make it harder to see processing delays, incidents, and operating costs together.',
    'Axon Evidence, AI Case Search, and Draft One are existing commercial capabilities. The proposal would use them where applicable and add approved workflow coordination and reporting across systems.',
    'Proposed support agents would answer questions from approved documentation and route sensitive requests to staff. Public-facing support and sales workflows would remain isolated from evidence systems.',
  ],
  technologyHeading: 'Technologies Evaluated',
  technologies: ['Google Cloud Run', 'Cloud SQL for PostgreSQL', 'Google Cloud Storage', 'Vertex AI', 'Gemini', 'Azure OpenAI', 'Microsoft Security Copilot', 'ServiceNow Now Assist', 'Databricks Mosaic AI', 'LangGraph', 'Power BI', 'Zero Trust'],
  diagram: {
    title: 'Proposed integration and oversight',
    heading: 'Proposed Enterprise Architecture',
    summary: 'Agency users and the existing evidence platform connect through the proposed gateway. LangGraph coordinates approved tasks and routes sensitive results for human review. Power BI reports on structured operational records.',
    initialNode: 'orchestration',
    route: [
      { id: 'gateway', layer: 'Access boundary', label: 'Secure API Gateway', kind: 'Agency access checks', what: 'The gateway would verify that an agency is authorized to access the platform. Evidence transfer would also depend on agency authorization, vendor and contract terms, and security review.' },
      { id: 'orchestration', layer: 'Workflow', label: 'LangGraph', kind: 'Hosted on Cloud Run', what: 'LangGraph would coordinate service calls and approval steps. The workflow would record which tool was used, what it could access, and who authorized it. The design assigns permission decisions outside orchestration.', tech: ['LangGraph', 'Google Cloud Run'] },
      { id: 'review', layer: 'Control point', label: 'Human Review', kind: 'Approval for sensitive actions', what: 'Authorized staff would validate findings against source evidence and approve changes to evidence access, security policies, or official reports.' },
    ],
    groups: [
      {
        title: 'Agency access and governance',
        nodes: [
          { id: 'agency', layer: 'Authorized users', label: 'Police Departments', kind: 'Control access and use', what: 'Each department would decide which evidence may be processed and who may view its reporting data.' },
          { id: 'evidence-platform', layer: 'Existing system', label: 'Axon Evidence', kind: 'Original files and custody records', what: 'The agency’s existing evidence platform remains the system of record. Evidence processing in the proposal relies on authorization and retains source references.' },
          { id: 'governance', layer: 'Oversight', label: 'Governance Committee', kind: 'Vendor, policy, and rollout review', what: 'The proposed committee would review contracts, retention, model changes, security requirements, and approval to move to the next rollout stage.' },
        ],
      },
      {
        title: 'Proposed AI and service integrations',
        nodes: [
          { id: 'gemini', layer: 'Media analysis', label: 'Gemini via Vertex AI', kind: 'Approved footage', what: 'The proposal assigns Gemini media analysis for approved footage, subject to service, data location, security, and contractual review.' },
          { id: 'azure', layer: 'Drafting', label: 'Azure OpenAI', kind: 'Summaries and report drafts', what: 'GPT would draft summaries from approved inputs. Investigators would compare output with source records before any official use.' },
          { id: 'security-copilot', layer: 'Security monitoring', label: 'Microsoft Security Copilot', kind: 'Alert investigation support', what: 'Security Copilot would assist the analyst in investigating security alerts. Staff would remain responsible for escalation and incident response.' },
          { id: 'servicenow', layer: 'IT support', label: 'ServiceNow Now Assist', kind: 'Common support requests', what: 'The proposed IT support integration would organize common requests and route unresolved or sensitive issues to authorized staff.' },
          { id: 'databricks', layer: 'Analytics', label: 'Databricks Mosaic AI', kind: 'Operational forecasting', what: 'Mosaic AI would analyze de-identified operational data to forecast storage, processing volume, and staffing needs.' },
        ],
      },
      {
        title: 'Storage and reporting',
        nodes: [
          { id: 'postgres', layer: 'Structured data', label: 'Cloud SQL for PostgreSQL', kind: 'References and operational records', what: 'Cloud SQL would hold case references, job state, review decisions, and other structured records. Figure 2 proposes high-availability failover and backups.' },
          { id: 'storage', layer: 'Temporary processing', label: 'Google Cloud Storage', kind: 'Initial 5 TB capacity plan', what: 'Temporary storage would hold approved processing inputs and derived files under agency retention rules and legal holds. The original evidence stays in the agency’s evidence platform.' },
          { id: 'power-bi', layer: 'Reporting', label: 'Microsoft Power BI', kind: 'Executive and agency views', what: 'Power BI would display permitted operational, security, support, and financial metrics. The paper proposes row-level security and separate datasets or workspaces where needed.' },
        ],
      },
    ],
  },
  detailSections: [
    {
      id: 'orchestration', label: 'Workflow design', title: 'AI Orchestration and Workflow',
      items: [
        'Use existing Axon evidence, search, and reporting capabilities when they can complete the task. Route additional media analysis to Gemini through Vertex AI and approved drafting inputs to GPT through Azure OpenAI.',
        'LangGraph would record the tool, purpose, data scope, and authorizer. Treat uploaded documents and transcripts as data. Agents would have scoped access and would require separate authorization for sensitive actions or evidence exports.',
        'Investigators would review drafts and verify source references. The proposal assigns alert triage to the security analyst with Security Copilot support, common IT requests to Now Assist, and forecasts based on de-identified metrics to Mosaic AI.',
      ],
    },
    {
      id: 'security', label: 'Control design', title: 'Security and Compliance',
      items: [
        'The Zero Trust design proposes MFA, user and device checks, least privilege, separate service permissions, and temporary tokens. Evidence, support, sales, and performance data would be segregated, with separate development and production environments.',
        'Encrypt data at rest and in transit, manage secrets and keys, rotate credentials, and log activity. Require agency authorization and review of service eligibility, contracts, data location, and applicable FBI CJIS Security Policy requirements before sharing sensitive data. Compliance would require validation and agency approval.',
        'Track each record’s department, classification, retention rule, and source when needed. Verify the integrity of processing copies and expire them under approved retention rules, with exceptions for legal or contractual holds. Original records stay under agency control.',
      ],
    },
    {
      id: 'cloud-infrastructure', label: 'Capacity and recovery', title: 'Cloud Infrastructure and Scalability',
      items: [
        'The paper proposes Cloud Run for orchestration, Cloud SQL for PostgreSQL for structured records, and up to 5 TB for temporary processing and derived files at initial scale. It leaves vector search conditional on testing and access review.',
        'The design calls for health checks, backups, job IDs to avoid duplicate processing, and tested recovery. The paper illustrates a four-hour dashboard recovery objective and a one-hour operational data loss objective for agency review.',
        'Table 1 models annual infrastructure at $40,000 on Google Cloud or $64,267 on premises, a $24,267 difference under its assumptions. The on-premises case annualizes $63,581 in hardware over five years and includes facilities, backup, and a secondary recovery site.',
      ],
    },
    {
      id: 'financial-analysis', label: 'Academic projections', title: 'Financial and Business Analysis',
      model: financialModel,
      items: [
        'Table 2 assumes a three-person team with support from existing departments, one continuously provisioned security compute unit at the modeled $4 per hour, and 28 Power BI Pro seats at $14 per user per month. The 28 seats include one per customer department and eight internal users.',
        'ServiceNow licensing is a preliminary allowance. The cloud and AI budgets depend on usage and negotiated terms. The model leaves one-time implementation, compliance testing, and customer acquisition costs for later planning.',
      ],
    },
    {
      id: 'operational-dashboard', label: 'Conceptual mockup', title: 'Operational Dashboard',
      items: [
        'Figure 3 models an executive Power BI view for security alerts and vulnerabilities, evidence processing queues, human-reviewed AI accuracy, failed workflows, costs, subscriptions, and support workload. The mockup uses simulated operational data and projected finances.',
        'Executives would see aggregate performance. Agency users would see authorized records for their own department. The design proposes Power BI row-level security for viewers, restricted workspace roles, and separate workspaces or datasets where needed.',
      ],
    },
    {
      id: 'governance-strategy', label: 'Staffing and rollout', title: 'Governance and Implementation Strategy',
      items: [
        'The proposed team includes a business and systems manager, an AI/cloud integration engineer, and a cybersecurity and support analyst. A cross-functional committee would review risks, contracts, and rollout decisions. Agencies would retain authority over use of their evidence.',
        'Start with synthetic or approved test data to verify permissions, audit logs, isolation, and reporting. A limited pilot would follow only after review, with checks for source traceability, access revocation, human approval, restore procedures, and measurable benefits before expansion.',
      ],
    },
    {
      id: 'limitations', label: 'Open validation', title: 'Limitations and Future Considerations',
      items: [
        'The paper sets pilot targets of 99.9% dashboard availability, load times under five seconds, five-minute operational updates, 25% shorter evidence processing times, and 30% less repetitive manual work. Validate these targets against a baseline, including difficult media and the time staff spend reviewing results.',
        'Five-minute source updates and automatic report-page refresh are separate requirements. Microsoft documents a 30-minute minimum for automatic page refresh on shared Power BI Pro capacity. Validate the reporting configuration and license cost before promising the five-minute cadence to dashboard users.',
        'Validate department isolation, approved vendor and region combinations, retention enforcement, recovery, and staffing coverage before using real evidence. Reconcile backup and monitoring costs across the infrastructure budget and its separate security allowance.',
      ],
    },
  ],
  evidenceHeading: 'Research Figures and Tables',
  evidence: [
    { id: 'security-first-architecture', technology: 'Figure 2 · Proposed architecture', caption: 'Security-first system architecture', alt: 'Proposed diagram connects police departments and Axon Evidence to a gateway, LangGraph on Cloud Run, review and service integrations, storage, and Power BI', description: 'The paper’s architecture diagram shows the path from agency access to approved workflows and structured reporting. Pratham Patel, Axon Evidence AI, p. 9.' },
    { id: 'power-bi-mockup', technology: 'Figure 3 · Simulated data', caption: 'Conceptual Power BI executive dashboard', alt: 'Conceptual dashboard with projected finances and simulated security, evidence queues, AI accuracy, availability, customer support, and storage trends', description: 'The paper’s draw.io mockup illustrates proposed Power BI reporting with simulated readings and projected financial figures. Pratham Patel, Axon Evidence AI, p. 13.' },
    { id: 'cloud-infrastructure-comparison', technology: 'Table 1 · Academic estimates', caption: 'Cloud versus on-premises cost comparison', alt: 'Estimated infrastructure costs total $40,000 annually for Google Cloud and $64,267 for on-premises following five-year hardware annualization', description: 'The original table compares compute, supporting infrastructure, and the on-premises cost of facilities and disaster recovery. Pratham Patel, Axon Evidence AI, p. 11.' },
    { id: 'annual-operating-expenses', technology: 'Table 2 · Academic estimates', caption: 'Estimated annual operating expenses', alt: 'Eight modeled expense categories total $504,744 per year, with three employees accounting for $300,000', description: 'The original table provides the inputs to the operating cost calculation above. Pratham Patel, Axon Evidence AI, p. 16.' },
    { id: 'proposed-organization', technology: 'Figure 1 · Proposed staffing', caption: 'Proposed organization and governance', alt: 'Governance committee oversees a proposed three-person unit led by a business and systems manager, with an integration engineer and a cybersecurity and support analyst', description: 'The original figure shows a hypothetical reporting structure and governance relationship. Pratham Patel, Axon Evidence AI, p. 6.' },
  ].map((item) => ({ ...item, src: `/projects/${projectId}/${item.id}.webp` })),
  paper: { label: 'Download Research Paper', href: `/projects/${projectId}/research-paper.pdf` },
  references: [
    { label: 'Axon Evidence', publisher: 'Axon', href: 'https://www.axon.com/products/axon-evidence' },
    { label: 'AI Case Search', publisher: 'Axon', href: 'https://www.axon.com/help/axon-evidence/software/axon-evidence/evidence/manage-evidence/ai-case-search.htm' },
    { label: 'Draft One', publisher: 'Axon', href: 'https://www.axon.com/responsibility/draft-one' },
    { label: 'Zero Trust Architecture (SP 800-207)', publisher: 'NIST', href: 'https://doi.org/10.6028/NIST.SP.800-207' },
    { label: 'AI Risk Management Framework', publisher: 'NIST', href: 'https://www.nist.gov/itl/ai-risk-management-framework' },
    { label: 'CJIS Security Policy Resource Center', publisher: 'FBI', href: 'https://le.fbi.gov/cjis-division/cjis-security-policy-resource-center' },
    { label: 'Criminal Justice Information Services (CJIS)', publisher: 'Google Cloud', href: 'https://cloud.google.com/security/compliance/cjis' },
    { label: 'Now Assist Overview', publisher: 'ServiceNow', href: 'https://www.servicenow.com/content/dam/servicenow-assets/public/en-us/doc-type/legal/sn-assist-overview.pdf' },
    { label: 'Row-level security with Power BI', publisher: 'Microsoft Learn', href: 'https://learn.microsoft.com/en-us/fabric/security/service-admin-row-level-security' },
    { label: 'Automatic page refresh in Power BI', publisher: 'Microsoft Learn', href: 'https://learn.microsoft.com/en-us/power-bi/create-reports/desktop-automatic-page-refresh' },
    { label: 'Cloud Run pricing', publisher: 'Google Cloud', href: 'https://cloud.google.com/run/pricing' },
    { label: 'Cloud SQL pricing', publisher: 'Google Cloud', href: 'https://cloud.google.com/sql/pricing' },
    { label: 'Cloud Storage pricing', publisher: 'Google Cloud', href: 'https://cloud.google.com/storage/pricing' },
    { label: 'Power BI pricing', publisher: 'Microsoft', href: 'https://www.microsoft.com/en-us/microsoft-fabric/features/power-bi/pricing' },
    { label: 'Security Copilot pricing', publisher: 'Microsoft', href: 'https://www.microsoft.com/en-us/security/pricing/microsoft-security-copilot/' },
  ],
}
