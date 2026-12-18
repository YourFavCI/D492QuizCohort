/**
 * D492 CompTIA Data+ (DA0-002) Question Bank
 * Domain 3: Data Analysis (45 questions)
 */
window.QUESTION_BANK = window.QUESTION_BANK || [];
window.QUESTION_BANK.push(
  // Objective 3.1
  {
    id: "D3-01", domainId: 3,
    question: "You are presenting a real-time sales dashboard powered by an API to both IT staff and non-technical managers. Which approach ensures clarity for everyone?",
    options: {
      A: "Avoid discussing the API entirely.",
      B: "Focus only on technical API setup details.",
      C: "Explain how the API makes real-time data possible in simple terms, and tailor language so both technical and non-technical stakeholders understand the value.",
      D: "Use technical jargon and email API docs afterward."
    },
    correct: "C",
    note: "Bridging technical mechanics with business outcomes keeps mixed audiences aligned."
  },
  {
    id: "D3-02", domainId: 3,
    question: "What is the primary advantage of using a Database View instead of joining raw tables inside Power BI?",
    options: {
      A: "Database Views organize and pre-filter data so users get only needed information, simplifying report creation.",
      B: "Database Views remove the need to document data sources.",
      C: "Database Views give everyone unrestricted access to all data.",
      D: "Joining raw tables each time is faster and less error-prone."
    },
    correct: "A",
    note: "Pre-built database views join and filter data ahead of time so reporting tools receive clean datasets."
  },
  {
    id: "D3-03", domainId: 3,
    question: "During a meeting with system admins and department managers, managers look confused by technical details while admins ask deeper technical questions. What should you do?",
    options: {
      A: "Keep going as planned and email documentation later.",
      B: "Split into two separate meetings with no technical answers for managers.",
      C: "Answer only admin questions first and give managers a quick recap.",
      D: "Adjust on the spot with analogies for managers while inviting admins to ask technical questions at designated points."
    },
    correct: "D",
    note: "Adapting in real time with analogies and dedicated technical slots serves both audiences effectively."
  },
  {
    id: "D3-04", domainId: 3,
    question: "Managers without backend access need monthly HR and payroll reports for the current month only. Which approach ensures clarity, consistency, and security?",
    options: {
      A: "Ask managers to filter both raw systems inside Power BI.",
      B: "Build a Database View joining HR and payroll with a current-month date filter and grant managers access only to that View.",
      C: "Grant managers direct backend database access.",
      D: "Email raw Excel exports each month for manual joining."
    },
    correct: "B",
    note: "A pre-filtered Database View delivers consistent records while restricting access strictly to approved data."
  },
  {
    id: "D3-05", domainId: 3,
    question: "Your consulting analysis includes sensitive internal notes, detailed time logs, and summarized client billing. How should you share these?",
    options: {
      A: "Send everything to both the internal PM and external client.",
      B: "Send only a high-level summary to both.",
      C: "Share internal notes and time logs only with the internal project manager, and summarized billing only with the external client.",
      D: "Send internal logs to the client and billing only to the PM."
    },
    correct: "C",
    note: "Separating internal operational details from external billing protects confidentiality while giving each audience what it needs."
  },
  {
    id: "D3-06", domainId: 3,
    question: "You are presenting an API reporting automation project to developers and senior management. Which explanation BEST fits both groups?",
    options: {
      A: "Start with deep code snippets and diagrams, summarizing outcomes at the end.",
      B: "Explain in plain language that the API captures new records to automate reporting, then pause for follow-up questions from either group.",
      C: "Mention only cost savings with no technical context.",
      D: "Tell non-technical staff the details do not apply to them."
    },
    correct: "B",
    note: "Framing technical mechanisms clearly and inviting questions keeps both developers and executives engaged."
  },
  {
    id: "D3-07", domainId: 3,
    question: "What is the main purpose of creating a mockup or wireframe during dashboard design?",
    options: {
      A: "To benchmark dashboard performance with large datasets",
      B: "To finalize colors and branding guidelines",
      C: "To test real-time data refresh functionality",
      D: "To provide a visual draft of layout and gather user feedback"
    },
    correct: "D",
    note: "Wireframes visualize layout and structure so stakeholders can give feedback before development begins."
  },
  {
    id: "D3-08", domainId: 3,
    question: "A department manager without SQL access needs a monthly current-year training report pulled from multiple SQL tables. What is MOST effective?",
    options: {
      A: "Export raw tables monthly and filter in Excel.",
      B: "Create a Database View joining the tables with a current-year filter to generate monthly reports.",
      C: "Ask the manager to request direct database access.",
      D: "Send static table copies once at the start of the year."
    },
    correct: "B",
    note: "A filtered Database View automates recurring joins and keeps sensitive data restricted."
  },
  {
    id: "D3-09", domainId: 3,
    question: "An accessibility review finds missing alt text, inaccurate video captions, poor contrast in charts, and untagged decorative images. What should you do?",
    options: {
      A: "Add generic alt text like 'image' or 'chart' everywhere.",
      B: "Add meaningful alt text to non-decorative visuals, fix captions manually, use color-safe palettes, and tag decorative images properly.",
      C: "Remove all images and video from the report.",
      D: "Fix only the video captions."
    },
    correct: "B",
    note: "Meaningful alt text, accurate captions, color-safe palettes, and tagged decorative images remove accessibility barriers."
  },
  {
    id: "D3-10", domainId: 3,
    question: "A data architect sets a KPI quality threshold for rows passing integrity checks on critical data. What is a good standard to adopt?",
    options: {
      A: "80%",
      B: "70%",
      C: "100%",
      D: "95%"
    },
    correct: "D",
    note: "95% sets a high quality bar for critical data while remaining operationally realistic compared to 100%."
  },
  {
    id: "D3-11", domainId: 3,
    question: "To make a quarterly PDF report readable by screen readers, what should you add before distribution?",
    options: {
      A: "Convert all images into text tables.",
      B: "Add descriptive alternate text to all images.",
      C: "Add alt text only to charts with numbers.",
      D: "Use generic descriptions like 'Excel screenshot'."
    },
    correct: "B",
    note: "Descriptive alt text conveys the meaningful context of images to screen reader users."
  },
  {
    id: "D3-12", domainId: 3,
    question: "You are designing a sales dashboard for both C-suite executives and individual sales reps. What is the MOST effective approach?",
    options: {
      A: "Use deep technical jargon for both groups.",
      B: "Give both groups the exact same granular dashboard.",
      C: "Provide high-level KPIs and summaries for executives, and detailed regional/individual figures for sales reps.",
      D: "Show only granular sales figures to everyone."
    },
    correct: "C",
    note: "Tailoring detail level to each persona gives executives strategic KPIs and reps actionable data."
  },
  {
    id: "D3-13", domainId: 3,
    question: "After gathering feedback from HR staff on initial dashboard wireframes, what should you do next?",
    options: {
      A: "Focus only on color choices and postpone layout changes until after launch.",
      B: "Skip updates and build the production dashboard right away.",
      C: "Code the original design and adjust it later.",
      D: "Incorporate HR feedback into updated mockups and iterate until the design meets user needs."
    },
    correct: "D",
    note: "Iterating on wireframes catches usability issues early and prevents costly rework later."
  },
  {
    id: "D3-14", domainId: 3,
    question: "Executives need strategic cost summaries, managers need unit breakdowns, and external vendors should see only their contract POs. What is BEST?",
    options: {
      A: "Send the executive summary to everyone.",
      B: "Create tailored reports for each persona so executives get summaries, managers get unit details, and vendors get only contract-specific PO data.",
      C: "Share unit breakdowns with managers and vendors alike.",
      D: "Send one complete report to everyone."
    },
    correct: "B",
    note: "Persona-specific reports match relevance while protecting internal cost data from external vendors."
  },
  {
    id: "D3-15", domainId: 3,
    question: "A report contains employee performance reviews and salaries for both department managers and external auditors. How should you handle sensitive fields?",
    options: {
      A: "Send the full report only to auditors.",
      B: "Send the complete unredacted report to both groups.",
      C: "Give managers full details, and give auditors a redacted or masked version that still enables compliance verification.",
      D: "Send a vague summary with no details to either group."
    },
    correct: "C",
    note: "Masking or redacting sensitive fields for external auditors protects privacy while enabling compliance checks."
  },

  // Objective 3.2
  {
    id: "D3-16", domainId: 3,
    question: "Which Excel sequence determines if there is a statistically significant difference in mean test scores between two groups of students?",
    options: {
      A: "Scatter plot with visual trendline comparison.",
      B: "Open Analysis ToolPak, run a t-Test on both groups' scores, and interpret the resulting p-value.",
      C: "Compare MAX and MIN values after filtering.",
      D: "Use Conditional Formatting with AVERAGE."
    },
    correct: "B",
    note: "A t-test compares two group means and outputs a p-value to evaluate statistical significance."
  },
  {
    id: "D3-17", domainId: 3,
    question: "Classroom 105 has a consistent mean of 81.21. Classroom 106 has a mean of 74.46 with a few unusually low scores. What is the BEST analysis?",
    options: {
      A: "Unusually low outliers pulled Classroom 106's mean down; comparing mean and median gives a clearer picture.",
      B: "All students in Classroom 105 scored above average.",
      C: "Equal class sizes always yield equal means.",
      D: "Focus only on the highest scores in Classroom 105."
    },
    correct: "A",
    note: "Extreme low scores pull the mean downward; comparing mean against median reveals outlier skew."
  },
  {
    id: "D3-18", domainId: 3,
    question: "A school compares a new study program against a control group and finds a p-value of 0.03. What should be concluded?",
    options: {
      A: "The program is guaranteed to raise scores in all future classes.",
      B: "Ignore the p-value and look only at which average is higher.",
      C: "The difference is statistically significant, so it is likely the new study program had an effect.",
      D: "Because p < 0.05, results happened purely by chance."
    },
    correct: "C",
    note: "A p-value of 0.03 is below 0.05, meaning the observed difference is statistically significant."
  },
  {
    id: "D3-19", domainId: 3,
    question: "After launching a chatbot, average resolution time dropped from 25 to 18 minutes, but unresolved first-contact inquiries rose from 15% to 28%. What is the BEST action?",
    options: {
      A: "Report both changes and recommend further investigation into the rise in unresolved inquiries.",
      B: "Keep the chatbot based strictly on lower resolution time.",
      C: "Declare the chatbot fully successful.",
      D: "Discontinue the chatbot immediately without investigation."
    },
    correct: "A",
    note: "Balanced performance analysis evaluates all relevant KPIs before drawing final conclusions."
  },
  {
    id: "D3-20", domainId: 3,
    question: "Which Excel formula calculates business days (Mon-Fri) between a start date in C3 and an end date in D3?",
    options: {
      A: "=NETWORKDAYS(D3, C3)",
      B: "=D3-C3",
      C: "=WORKDAY(C3, D3)",
      D: "=NETWORKDAYS(C3, D3)"
    },
    correct: "D",
    note: "=NETWORKDAYS(start_date, end_date) counts working days while excluding weekends."
  },
  {
    id: "D3-21", domainId: 3,
    question: "A retailer wants to estimate unit sales for the next three months using two years of sales data, promotions, and market trends. Which approach is BEST?",
    options: {
      A: "Apply predictive analytics to estimate likely unit sales over the next three months.",
      B: "Report total past sales with no forward projection.",
      C: "Run inferential tests on past promotions without forecasting.",
      D: "Survey employees informally for planning estimates."
    },
    correct: "A",
    note: "Predictive analytics leverages historical patterns to forecast future outcomes."
  },
  {
    id: "D3-22", domainId: 3,
    question: "Which of the following is an example of a logical function in Excel or SQL?",
    options: {
      A: "IF",
      B: "TODAY()",
      C: "SUM()",
      D: "DATEDIFF()"
    },
    correct: "A",
    note: "IF evaluates a condition and branches output, whereas TODAY() and DATEDIFF() are date functions and SUM() is an aggregate function."
  },
  {
    id: "D3-23", domainId: 3,
    question: "Which function type checks whether a field is empty and returns a standard message or the existing value?",
    options: {
      A: "Aggregate functions, such as SUM",
      B: "System functions, such as paginated reports",
      C: "Date functions, such as DATEDIFF()",
      D: "Logical functions, such as IF conditionals"
    },
    correct: "D",
    note: "Logical functions like IF perform conditional checks for NULL or blank fields."
  },
  {
    id: "D3-24", domainId: 3,
    question: "Daily sales over 14 days include one unusually high special-event spike. Which measure of central tendency BEST represents typical daily sales?",
    options: {
      A: "Mean, to reflect maximum inventory need.",
      B: "Median, since it resists the extreme outlier and better reflects typical daily sales.",
      C: "Mean, because it never underestimates.",
      D: "Mode, because it is always the average."
    },
    correct: "B",
    note: "The median is resistant to extreme outliers and represents a typical value better on skewed data."
  },
  {
    id: "D3-25", domainId: 3,
    question: "Order amounts have a mean of $50 and standard deviation of $8. What is the z-score and interpretation for a $34 order?",
    options: {
      A: "(34 / 50) * 8 = 5.44; definitely an outlier.",
      B: "(34 - 50) / 8 = -2; two standard deviations below the mean, may be unusually low.",
      C: "(50 - 34) / 8 = 2; two standard deviations above the mean.",
      D: "(50 + 34) / 8 = 10.5; well above the mean."
    },
    correct: "B",
    note: "Using z = (x - mean) / std dev, (34 - 50) / 8 = -2 places the order two standard deviations below the mean."
  },
  {
    id: "D3-26", domainId: 3,
    question: "Which Excel function returns a number 1 through 7 representing the day of the week?",
    options: {
      A: "DISTINCT COUNT",
      B: "WEEKDAY([StartDate])",
      C: "DATEDIFF()",
      D: "WEEKNUM([StartDate])"
    },
    correct: "B",
    note: "WEEKDAY() returns 1 to 7 for the day of the week; WEEKNUM() returns week 1 to 52."
  },
  {
    id: "D3-27", domainId: 3,
    question: "Three years of monthly sales show recurring spikes every November and December during holiday promotions. What is the MOST appropriate action?",
    options: {
      A: "Disregard the trend as coincidental.",
      B: "Use the identified trend to forecast future Nov/Dec spikes for inventory and staffing plans.",
      C: "Collect only December data going forward.",
      D: "Cancel holiday promotions since sales are already high."
    },
    correct: "B",
    note: "Recurring seasonal trends help organizations plan inventory and staffing proactively."
  },
  {
    id: "D3-28", domainId: 3,
    question: "In Excel, B3 holds Original Price ($15) and C3 holds New Price ($25). Which formula calculates Percent of Change?",
    options: {
      A: "=((C3-B3)/B3)*100",
      B: "((B3-C3)/C3)*100",
      C: "=((B3-C3)/C3)*100",
      D: "((C3-B3)/B3))*100"
    },
    correct: "A",
    note: "Excel formulas start with =, subtract original (B3) from new (C3), divide by original (B3), and multiply by 100."
  },
  {
    id: "D3-29", domainId: 3,
    question: "Which Excel function returns the week number of the year (1 to 52) from a date in cell E5?",
    options: {
      A: "=WEEKDAY(E5)",
      B: "=MONTH(E5)",
      C: "=YEAR(E5)+WEEKDAY(E5)",
      D: "=WEEKNUM(E5)"
    },
    correct: "D",
    note: "=WEEKNUM(E5) extracts the week number (1 to 52) for weekly segmentation."
  },
  {
    id: "D3-30", domainId: 3,
    question: "Employee X's 12 monthly sales (in $K) are: 12, 15, 13, 14, 28, 13, 15, 14, 15, 13, 14, 13. What is the mean rounded to two decimals?",
    options: {
      A: "$13 thousand (mode)",
      B: "$14 thousand (median)",
      C: "Sum all 12 figures and divide by 12: $14.92 thousand",
      D: "Trim highest and lowest and divide by 10: $13.80 thousand"
    },
    correct: "C",
    note: "Summing all 12 months yields 179, and 179 / 12 rounds to 14.92 thousand."
  },

  // Objective 3.3
  {
    id: "D3-31", domainId: 3,
    question: "Recent order records suddenly show unusually high prices and unexpected null values. Which conclusion is MOST supported?",
    options: {
      A: "Only user training is needed.",
      B: "Possible data corruption caused by human error, system failure, or malicious activity.",
      C: "Only the analytics software is broken.",
      D: "Changing backup frequency will fix current errors."
    },
    correct: "B",
    note: "Simultaneous unexpected nulls and extreme erroneous values indicate potential data corruption."
  },
  {
    id: "D3-32", domainId: 3,
    question: "Queries on a huge Orders table (indexed only on OrderID) are slow when filtering by OrderDate and sorting by CustomerID. What is the BEST analysis?",
    options: {
      A: "Remove all indexes to speed up queries.",
      B: "Only upgrade server hardware.",
      C: "Lack of indexes on OrderDate and CustomerID causes full-table scans; add non-clustered indexes on those fields.",
      D: "Split Orders into regional tables regardless of indexing."
    },
    correct: "C",
    note: "Missing indexes on filtered/sorted columns force full-table scans; non-clustered indexes speed them up."
  },
  {
    id: "D3-33", domainId: 3,
    question: "When compiling millions of records from multiple sources into one report, which validation check is optimal?",
    options: {
      A: "Improper conditions",
      B: "Automated",
      C: "Improper data joins",
      D: "Invalid calculations"
    },
    correct: "B",
    note: "Automated validation tools catch join, condition, and calculation errors efficiently across millions of rows."
  },
  {
    id: "D3-34", domainId: 3,
    question: "After a project begins with clearly defined tasks, a new director makes extensive changes expanding those tasks. What is this called?",
    options: {
      A: "KPIs",
      B: "Performance analysis",
      C: "Scope",
      D: "Scope creep"
    },
    correct: "D",
    note: "Scope creep occurs when extensive unapproved changes expand a project beyond its original plan."
  },
  {
    id: "D3-35", domainId: 3,
    question: "Which factor should be considered when scheduling backups so they do not hurt daily operations?",
    options: {
      A: "Total database size",
      B: "Number of production servers",
      C: "The timing of other processes that use system resources",
      D: "Brand of backup software"
    },
    correct: "C",
    note: "Scheduling backups around other resource-intensive jobs prevents contention and slowdowns."
  },
  {
    id: "D3-36", domainId: 3,
    question: "Why is a backup strategy important when data corruption occurs?",
    options: {
      A: "It lets you quickly restore clean data to minimize downtime.",
      B: "It permanently removes old data.",
      C: "It guarantees live data never fails.",
      D: "It automatically prevents future corruption."
    },
    correct: "A",
    note: "Backups do not prevent corruption, but they enable rapid recovery to minimize downtime."
  },
  {
    id: "D3-37", domainId: 3,
    question: "You face complex SQL Server table locks not covered in internal docs. What external action is MOST valuable?",
    options: {
      A: "Restart the server every time a lock happens.",
      B: "Blindly apply the first blog post fix found.",
      C: "Search official Microsoft SQL Server forums and reputable DBA communities, comparing findings to your environment before applying.",
      D: "Avoid external research completely."
    },
    correct: "C",
    note: "Vetted vendor forums and DBA communities offer practical solutions you should test against your own environment."
  },
  {
    id: "D3-38", domainId: 3,
    question: "Which of the following is considered a knowledge factor in authentication?",
    options: {
      A: "Fingerprint scan",
      B: "Physical security token",
      C: "One-time SMS code",
      D: "Password"
    },
    correct: "D",
    note: "A password is something you know (knowledge factor); tokens and codes are ownership factors."
  },
  {
    id: "D3-39", domainId: 3,
    question: "An automated pipeline shows incomplete daily reports and you cannot tell where transfers fail. What is MOST effective?",
    options: {
      A: "Hide incomplete rows in queries.",
      B: "Increase database server size.",
      C: "Enable logging and monitoring alerts inside the pipeline to flag failed transfers.",
      D: "Ask users to track every record manually."
    },
    correct: "C",
    note: "Logging and alerts pinpoint failed pipeline records so teams can fix root causes quickly."
  },
  {
    id: "D3-40", domainId: 3,
    question: "Your query hangs indefinitely while a large update transaction holds table locks on the same tables. What is the root cause?",
    options: {
      A: "Query syntax error",
      B: "Unstable network connection",
      C: "Active transaction table lock preventing competing queries until committed",
      D: "Overheating hardware"
    },
    correct: "C",
    note: "Active transaction locks pause competing queries until the transaction commits or rolls back."
  },
  {
    id: "D3-41", domainId: 3,
    question: "Which SQL clause filters rows to dates before a specific cutoff date?",
    options: {
      A: "TODAY()",
      B: "FROM",
      C: "SELECT",
      D: "WHERE"
    },
    correct: "D",
    note: "The WHERE clause filters records matching specified conditions."
  },
  {
    id: "D3-42", domainId: 3,
    question: "During a storm outage, critical recovery steps were missed. Which DR documentation shortcoming is MOST likely?",
    options: {
      A: "Docs were stored securely in multiple places.",
      B: "DR documentation was not updated to reflect recent team role and technology changes.",
      C: "Docs listed all natural disasters.",
      D: "Docs were reviewed by management."
    },
    correct: "B",
    note: "Outdated DR plans that omit recent role or tech changes lead directly to missed recovery steps."
  },
  {
    id: "D3-43", domainId: 3,
    question: "Sam moved from sales to software development but still has access to sensitive customer contacts. What should the DBA do?",
    options: {
      A: "Schedule full backups and leave access alone.",
      B: "Add HR data access too.",
      C: "Remove Sam's permission to access customer contact information.",
      D: "Let Sam keep both sets of permissions."
    },
    correct: "C",
    note: "Under least privilege, unnecessary permissions from prior roles must be revoked."
  },
  {
    id: "D3-44", domainId: 3,
    question: "An analyst receives completed study data gathered earlier by another team. Which statement is TRUE?",
    options: {
      A: "The analyst can control when data was collected.",
      B: "The analyst can control how data was collected.",
      C: "The analyst can note the source of the data.",
      D: "The analyst can change past collection methods."
    },
    correct: "C",
    note: "Analysts cannot retroactively alter past collection, but can document the source and method."
  },
  {
    id: "D3-45", domainId: 3,
    question: "Multiple users report slow load times right after a new dashboard launches, though solo test queries were fast. What is the BEST next step?",
    options: {
      A: "Remove charts without checking backend performance.",
      B: "Analyze whether database/server capacity can handle increased demand and consult IT/DBA.",
      C: "Rewrite the app in another programming language.",
      D: "Tell users to clear browser cache."
    },
    correct: "B",
    note: "Multi-user slowdowns immediately post-launch typically indicate backend capacity or concurrency bottlenecks."
  }
);