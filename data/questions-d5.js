/**
 * D492 CompTIA Data+ (DA0-002) Question Bank
 * Domain 5: Data Governance (45 questions)
 */
window.QUESTION_BANK = window.QUESTION_BANK || [];
window.QUESTION_BANK.push(
  // Objective 5.1
  {
    id: "D5-01", domainId: 5,
    question: "Multiple research projects on a new database use conflicting definitions for metrics and fields. What did the DBA NOT create?",
    options: {
      A: "Data dictionary",
      B: "Compliance",
      C: "Final product",
      D: "Conversion"
    },
    correct: "A",
    note: "A data dictionary standardizes definitions for data elements, metrics, and fields."
  },
  {
    id: "D5-02", domainId: 5,
    question: "An analyst wants to revive old, unused company reports to boost adoption. What simple addition helps most?",
    options: {
      A: "Header",
      B: "Appendix",
      C: "Instructions",
      D: "Narrative"
    },
    correct: "C",
    note: "Clear written instructions and screenshots make reports easier to understand and use."
  },
  {
    id: "D5-03", domainId: 5,
    question: "Why is documenting data lineage important for data governance?",
    options: {
      A: "It lets organizations trace data history and transformations, ensuring trust and compliance.",
      B: "It creates new data sources automatically.",
      C: "It builds predictive models with no review.",
      D: "It updates MDM software code."
    },
    correct: "A",
    note: "Data lineage traces origin and transformations, building trust and supporting compliance."
  },
  {
    id: "D5-04", domainId: 5,
    question: "What is recommended practice for recurring leadership status reports?",
    options: {
      A: "Share informally in hallway chats.",
      B: "Wait until project completion.",
      C: "Set a schedule so reports generate and deliver automatically at regular intervals.",
      D: "Send randomly whenever events occur."
    },
    correct: "C",
    note: "Recurring reports should run on a consistent automated schedule."
  },
  {
    id: "D5-05", domainId: 5,
    question: "Why might a DBA use a snapshot instead of rerunning complex queries on live data?",
    options: {
      A: "To avoid degrading live database performance with repeated intensive queries.",
      B: "To review disaster recovery plans.",
      C: "To synchronize writes synchronously.",
      D: "To enable instant site failover."
    },
    correct: "A",
    note: "Snapshots save static point-in-time results, lowering repeated load on production databases."
  },
  {
    id: "D5-06", domainId: 5,
    question: "Which of the following is a primary benefit of implementing Master Data Management (MDM)?",
    options: {
      A: "Data quality",
      B: "Customer outreach",
      C: "Confidentiality",
      D: "Automated server backups"
    },
    correct: "A",
    note: "MDM establishes consistent rules and a single source of truth, improving data quality and integrity."
  },
  {
    id: "D5-07", domainId: 5,
    question: "Which element is critical to include in a presentation prepared for next Monday's meeting?",
    options: {
      A: "Correlation",
      B: "Histogram",
      C: "Refresh date",
      D: "Infographic"
    },
    correct: "C",
    note: "The last refresh date gives stakeholders vital context on how current the data is."
  },
  {
    id: "D5-08", domainId: 5,
    question: "Which vendor is widely recognized for enterprise Master Data Management (MDM) solutions?",
    options: {
      A: "SAP",
      B: "Tableau",
      C: "Epicor",
      D: "Elastic"
    },
    correct: "A",
    note: "SAP provides enterprise MDM capabilities (such as SAP Master Data Governance)."
  },
  {
    id: "D5-09", domainId: 5,
    question: "After several acquisitions, a corporation wants to consolidate data into a single source of truth. Which software helps?",
    options: {
      A: "CRM software",
      B: "Entity relationship diagram (ERD)",
      C: "Middleware",
      D: "Master data management (MDM) software"
    },
    correct: "D",
    note: "MDM software consolidates and governs master records across disparate systems."
  },
  {
    id: "D5-10", domainId: 5,
    question: "Which CRM tool includes a built-in report builder and dashboard options?",
    options: {
      A: "Microsoft Access",
      B: "Salesforce",
      C: "Power BI",
      D: "Tableau"
    },
    correct: "B",
    note: "Salesforce is a CRM platform featuring native reporting and dashboard builders."
  },
  {
    id: "D5-11", domainId: 5,
    question: "How does MDM help during mergers and acquisitions?",
    options: {
      A: "Transfers only legacy data to archival storage.",
      B: "Removes the need for governance policies.",
      C: "Creates real-time finance dashboards only.",
      D: "Helps merge and standardize critical business data from different companies."
    },
    correct: "D",
    note: "MDM integrates and standardizes critical records from merged companies."
  },
  {
    id: "D5-12", domainId: 5,
    question: "Which team typically determines the rules and metrics for organizational data quality standards?",
    options: {
      A: "Governance",
      B: "Legal",
      C: "HR",
      D: "C-level executives"
    },
    correct: "A",
    note: "The data governance team defines quality rules and metrics for executive sign-off."
  },
  {
    id: "D5-13", domainId: 5,
    question: "What is the main goal of master data management (MDM)?",
    options: {
      A: "Increase total report count.",
      B: "Create a single, consistent source of key business information.",
      C: "Automate system backups.",
      D: "Track every transactional change."
    },
    correct: "B",
    note: "MDM aims to establish one consistent golden record for key business entities."
  },
  {
    id: "D5-14", domainId: 5,
    question: "A manager requests a formatted report designed to carry cleanly across multiple printed or PDF pages. What type of report is this?",
    options: {
      A: "Paginated report",
      B: "Spreadsheet",
      C: "Salesforce",
      D: "Word cloud"
    },
    correct: "A",
    note: "Paginated reports are built specifically to span cleanly across multiple printed pages."
  },
  {
    id: "D5-15", domainId: 5,
    question: "Senior leadership is meeting in a secure facility where phones and computers are prohibited. What is the best way to share data?",
    options: {
      A: "Power BI",
      B: "PDF",
      C: "Printed",
      D: "Intranet site"
    },
    correct: "C",
    note: "Printed documents are the only viable compliant option when electronic devices are banned."
  },

  // Objective 5.2
  {
    id: "D5-16", domainId: 5,
    question: "You accidentally shared a file containing patient names and addresses with an unauthorized contractor. What should you do FIRST?",
    options: {
      A: "Immediately escalate and formally report the incident to the data breach response team.",
      B: "Delete the file quietly without reporting.",
      C: "Monitor logs and report only if misused.",
      D: "Ask the contractor to sign an attestation without notifying incident response."
    },
    correct: "A",
    note: "Potential exposure of sensitive data must be escalated immediately via formal incident response."
  },
  {
    id: "D5-17", domainId: 5,
    question: "A presentation was criticized because blind and deaf attendees could not interpret it. What should have been considered?",
    options: {
      A: "Accuracy",
      B: "Compliance",
      C: "Conversion",
      D: "Merger"
    },
    correct: "B",
    note: "Accessibility standards are backed by legal regulations, making them a compliance requirement."
  },
  {
    id: "D5-18", domainId: 5,
    question: "Unaffiliated scientists verified that research data was valid during a study. What did they conduct?",
    options: {
      A: "Data consistency",
      B: "Data acquisition",
      C: "Data audits",
      D: "Data profiling"
    },
    correct: "C",
    note: "Data audits assess data quality and whether a dataset achieves its intended purpose."
  },
  {
    id: "D5-19", domainId: 5,
    question: "An American company plans research involving European Union participants. What must they consider to prevent legal issues?",
    options: {
      A: "Accuracy",
      B: "Conversion",
      C: "Compliance",
      D: "Merger"
    },
    correct: "C",
    note: "Processing EU residents' data requires legal compliance with regulations such as GDPR."
  },
  {
    id: "D5-20", domainId: 5,
    question: "A security researcher discovers malware on a sensitive network. What must they obtain first before sharing findings?",
    options: {
      A: "Data use agreement",
      B: "Acceptable use agreement",
      C: "Memorandum of understanding",
      D: "Release approval"
    },
    correct: "D",
    note: "Sharing sensitive or confidential findings requires formal release approval first."
  },
  {
    id: "D5-21", domainId: 5,
    question: "Most responses to a customer survey came from ages 18-25 though the company serves all ages. How should you report this ethically?",
    options: {
      A: "Claim results represent the entire customer base.",
      B: "Adjust results using assumptions about older groups.",
      C: "Clearly state results primarily represent ages 18-25 and note the sample limitation.",
      D: "Exclude all 18-25 responses."
    },
    correct: "C",
    note: "Ethical reporting transparently discloses sample skew and limitations."
  },
  {
    id: "D5-22", domainId: 5,
    question: "Some departments ignore a new data governance policy. Which action BEST applies accountability?",
    options: {
      A: "Allow voluntary adoption.",
      B: "Establish clear consequences and conduct regular compliance audits across all departments.",
      C: "Leave enforcement only to department heads with no audits.",
      D: "Send a memo and wait for an incident."
    },
    correct: "B",
    note: "Accountability pairs clear policies with proactive audits and defined consequences."
  },
  {
    id: "D5-23", domainId: 5,
    question: "For which data location is an organization directly responsible in the event of a breach?",
    options: {
      A: "Cloud storage",
      B: "External vendor's proprietary database",
      C: "Public open government data",
      D: "Third-party news archive"
    },
    correct: "A",
    note: "Organizations are responsible for protecting their own data on local drives, shared drives, and cloud storage."
  },
  {
    id: "D5-24", domainId: 5,
    question: "A U.S. nonprofit launching a public dashboard wants to meet accessibility laws. What is BEST?",
    options: {
      A: "Rely only on software defaults.",
      B: "Defer accessibility until after launch.",
      C: "Design to conform with WCAG 2.2 including keyboard navigation and screen reader support.",
      D: "Add a disclaimer telling users to contact support."
    },
    correct: "C",
    note: "Building proactively to WCAG 2.2 supports legal compliance and inclusive usability."
  },
  {
    id: "D5-25", domainId: 5,
    question: "A retailer requires every primary database write to be copied to a secondary site BEFORE the transaction confirms. Which method is this?",
    options: {
      A: "Periodic snapshots",
      B: "Weekly full and nightly incremental backups",
      C: "Synchronous replication",
      D: "Asynchronous replication"
    },
    correct: "C",
    note: "Synchronous replication waits for both primary and secondary writes to finish before confirming."
  },
  {
    id: "D5-26", domainId: 5,
    question: "Which policy governs legally compliant removal of data so it is permanently inaccessible?",
    options: {
      A: "Destruction",
      B: "Accountability",
      C: "Sovereignty",
      D: "Retention"
    },
    correct: "A",
    note: "Data destruction policies define compliant methods for permanently removing data."
  },
  {
    id: "D5-27", domainId: 5,
    question: "An international retailer wants real-time replication across thousands of miles without network latency stalling primary operations. Which method is BEST?",
    options: {
      A: "Database dumping",
      B: "Nightly full backups",
      C: "Synchronous replication",
      D: "Asynchronous replication"
    },
    correct: "D",
    note: "Asynchronous replication does not stall waiting for distant remote acknowledgment."
  },
  {
    id: "D5-28", domainId: 5,
    question: "Which scenario violates GDPR?",
    options: {
      A: "Labeling internal employee data confidential.",
      B: "Following NIST backup guidelines.",
      C: "Failing to protect EU residents' data stored on servers outside the EU.",
      D: "Following PCI DSS for credit cards."
    },
    correct: "C",
    note: "GDPR protections apply to EU residents' personal data regardless of where servers reside."
  },
  {
    id: "D5-29", domainId: 5,
    question: "Customer purchase data is no longer used daily but must be kept for compliance. What should the company do?",
    options: {
      A: "Archive it securely outside active workflows while keeping it accessible for compliance.",
      B: "Move it to less secure systems.",
      C: "Keep using it in daily projects.",
      D: "Destroy it immediately to save storage."
    },
    correct: "A",
    note: "Archiving moves inactive regulated data out of daily use while meeting retention rules."
  },
  {
    id: "D5-30", domainId: 5,
    question: "What concept states that data is subject to the laws of the country in which it is stored?",
    options: {
      A: "Jurisdiction",
      B: "Regulations",
      C: "Sovereignty",
      D: "Classifications"
    },
    correct: "C",
    note: "Data sovereignty means the host country's laws govern stored data."
  },

  // Objective 5.3
  {
    id: "D5-31", domainId: 5,
    question: "What is the primary risk of failing to encrypt data at rest?",
    options: {
      A: "Apps cannot process data if software is outdated.",
      B: "Keys become invalid if not backed up.",
      C: "Traffic can be intercepted during transmission.",
      D: "Stored data can be accessed by unauthorized individuals if devices are lost or stolen."
    },
    correct: "D",
    note: "Unencrypted stored data is readable if drives or devices are lost or stolen."
  },
  {
    id: "D5-32", domainId: 5,
    question: "Why can combining separate anonymous datasets increase privacy risk?",
    options: {
      A: "It always causes data loss.",
      B: "Anonymous data is never risky.",
      C: "Multiple datasets combined can reveal identifiable information about individuals.",
      D: "Unrelated datasets cannot be joined."
    },
    correct: "C",
    note: "Cross-referencing datasets can expose patterns that re-identify individuals."
  },
  {
    id: "D5-33", domainId: 5,
    question: "A manager needs team salary details but lacks direct payroll database access. What is MOST appropriate?",
    options: {
      A: "Send all department salaries to all managers.",
      B: "Share your payroll login credentials.",
      C: "Create a filtered view or export only the required subset for the manager.",
      D: "Grant temporary full payroll access."
    },
    correct: "C",
    note: "Sharing only the needed subset upholds least privilege and protects payroll privacy."
  },
  {
    id: "D5-34", domainId: 5,
    question: "Customer names are replaced with random strings and the key is stored separately. What happens if only the pseudonymized data leaks?",
    options: {
      A: "Exposure risk is significantly reduced, though not completely eliminated.",
      B: "Risk is completely eliminated.",
      C: "Risk stays the same without the key.",
      D: "Risk increases."
    },
    correct: "A",
    note: "Pseudonymization lowers risk significantly, though compromise of the separate key could allow re-identification."
  },
  {
    id: "D5-35", domainId: 5,
    question: "An app developer uses AES to protect collected marketing data. What is this an example of?",
    options: {
      A: "Breach",
      B: "De-identification",
      C: "Transmission",
      D: "Encryption"
    },
    correct: "D",
    note: "AES is an encryption algorithm that converts plaintext into unreadable ciphertext."
  },
  {
    id: "D5-36", domainId: 5,
    question: "Which BEST demonstrates an organization at an effective level of data governance maturity?",
    options: {
      A: "Only IT knows governance policies.",
      B: "Unaware of governance but runs backups.",
      C: "Manages data with transparency, accountability, and standardization.",
      D: "Siloed department rules with no unified standards."
    },
    correct: "C",
    note: "Effective governance maturity features organization-wide transparency, accountability, and standardization."
  },
  {
    id: "D5-37", domainId: 5,
    question: "A fast-food chain begins storing customer credit card numbers for online ordering. What data classification is this?",
    options: {
      A: "Protected Health Information (PHI)",
      B: "Intellectual Property (IP)",
      C: "Personally Identifiable Financial Information (PIFI)",
      D: "Personally Identifiable Information (PII)"
    },
    correct: "C",
    note: "Credit/debit card numbers fall specifically under Personally Identifiable Financial Information (PIFI)."
  },
  {
    id: "D5-38", domainId: 5,
    question: "What is the primary reason to encrypt data in transit?",
    options: {
      A: "Follow formatting preferences.",
      B: "Create backups automatically.",
      C: "Ensure intercepted data cannot be read by unauthorized parties.",
      D: "Replace endpoint authentication."
    },
    correct: "C",
    note: "Encrypting data in transit protects intercepted network traffic from being read."
  },
  {
    id: "D5-39", domainId: 5,
    question: "Which IAM process focuses on validating a user's identity before granting access?",
    options: {
      A: "Audit trail analysis",
      B: "Discretionary access control (DAC)",
      C: "Biometric multifactor authentication",
      D: "Encryption at rest and in transit"
    },
    correct: "C",
    note: "Authentication (such as biometric MFA) verifies identity before granting access."
  },
  {
    id: "D5-40", domainId: 5,
    question: "An IT manager wants everyone in the organization to have access to data governance policies. Which pillar is this?",
    options: {
      A: "Transparency",
      B: "Accountability",
      C: "Compliance",
      D: "Standardization"
    },
    correct: "A",
    note: "Transparency ensures governance policies are accessible and understood across the organization."
  },
  {
    id: "D5-41", domainId: 5,
    question: "Which scenario BEST illustrates the Principle of Least Privilege?",
    options: {
      A: "Support gets only the customer data needed for their role, and those permissions are revoked when transferring teams.",
      B: "New hires get every database role.",
      C: "Developers keep old permissions across all projects.",
      D: "A manager grants admin access to the whole department."
    },
    correct: "A",
    note: "Least privilege restricts access to current job needs and revokes old permissions upon role change."
  },
  {
    id: "D5-42", domainId: 5,
    question: "Which is a common method for de-identifying age data in a dataset?",
    options: {
      A: "Replace birth dates with random future dates.",
      B: "Create bands or groups representing age ranges.",
      C: "Hide actual ages in another table with generic labels.",
      D: "Set every age to the same fixed number."
    },
    correct: "B",
    note: "Banding ages into ranges protects privacy while retaining aggregate usefulness."
  },
  {
    id: "D5-43", domainId: 5,
    question: "Which data governance role is primarily responsible for labeling data with appropriate metadata and maintaining data quality?",
    options: {
      A: "Custodian",
      B: "Analyst",
      C: "Owner",
      D: "Steward"
    },
    correct: "D",
    note: "A data steward manages day-to-day data quality, labeling, and metadata."
  },
  {
    id: "D5-44", domainId: 5,
    question: "Which approach BEST uses value masking for student ID numbers in a report?",
    options: {
      A: "Display all IDs in full.",
      B: "Move IDs to a separate file while leaving names exposed.",
      C: "Replace IDs with changing random numbers every load.",
      D: "Show only the last four digits, masking the rest with asterisks."
    },
    correct: "D",
    note: "Masking conceals leading digits while keeping the last four visible for verification."
  },
  {
    id: "D5-45", domainId: 5,
    question: "Which situation clearly demonstrates anonymization?",
    options: {
      A: "Replacing last names with initials only.",
      B: "Grouping ages into broad ranges and replacing names/addresses with unrelated placeholders before public release.",
      C: "Masking credit cards to show only the last four digits.",
      D: "Assigning new IDs with a hidden mapping table."
    },
    correct: "B",
    note: "Anonymization generalizes and strips identifying links so individuals cannot be re-identified."
  }
);