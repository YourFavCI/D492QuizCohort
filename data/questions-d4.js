/**
 * D492 CompTIA Data+ (DA0-002) Question Bank
 * Domain 4: Visualization & Reporting (45 questions)
 */
window.QUESTION_BANK = window.QUESTION_BANK || [];
window.QUESTION_BANK.push(
  // Objective 4.1
  {
    id: "D4-01", domainId: 4,
    question: "A manager reading a black-and-white printed bar chart cannot differentiate between bars representing product sales. How can the author improve the chart?",
    options: {
      A: "Add a title to each chart.",
      B: "Add a label to each column.",
      C: "Add color to each column.",
      D: "Add a legend to each chart."
    },
    correct: "C",
    note: "Adding distinct colors to each column makes bars easier to differentiate visually."
  },
  {
    id: "D4-02", domainId: 4,
    question: "An analyst uses a visual isolating each month's revenue so values are quickly comparable side by side. What visual is this?",
    options: {
      A: "Line graph",
      B: "Treemap",
      C: "Column chart",
      D: "Stacked chart"
    },
    correct: "C",
    note: "Column charts plot categories on the x-axis and numeric values on the y-axis for easy side-by-side comparison."
  },
  {
    id: "D4-03", domainId: 4,
    question: "How does Crystal Reports support an R&D team querying large volumes of printed data?",
    options: {
      A: "It creates reports designed to print neatly across numerous pages.",
      B: "It builds interactive dashboard visualizations only.",
      C: "It transforms and mines raw datasets.",
      D: "It runs advanced statistical tests."
    },
    correct: "A",
    note: "Crystal Reports is a paginated reporting tool designed for structured multi-page printed output."
  },
  {
    id: "D4-04", domainId: 4,
    question: "A team needs one visual showing monthly sales for multiple products compared directly to each product's annual average. Which is BEST?",
    options: {
      A: "Multi-line graph with static averages in the title.",
      B: "Stacked column chart with averages in a table below.",
      C: "Side-by-side histograms.",
      D: "Combination chart with columns for monthly sales and lines for annual averages, with clear labels and legends."
    },
    correct: "D",
    note: "Combination charts pair columns with average lines so comparisons stand out immediately."
  },
  {
    id: "D4-05", domainId: 4,
    question: "An annual financial Waterfall Chart ends lower than expected. How should an analyst pinpoint which months caused the shortfall?",
    options: {
      A: "Average all monthly changes.",
      B: "Examine each downward segment to find the largest decreases and compare them to other months.",
      C: "Switch to a stacked column chart.",
      D: "Look only at starting and ending balances."
    },
    correct: "B",
    note: "Downward segments on a waterfall chart isolate the largest negative impacts on the running balance."
  },
  {
    id: "D4-06", domainId: 4,
    question: "Which visual shows BOTH total monthly revenue and each product line's contribution within every month?",
    options: {
      A: "Stacked column chart",
      B: "Cumulative area chart",
      C: "Separate pie charts for each month",
      D: "Simple bar chart of total revenue only"
    },
    correct: "A",
    note: "Stacked column charts display both the monthly total and each segment's share."
  },
  {
    id: "D4-07", domainId: 4,
    question: "A map displays multiple geographic data points using stacked dot and filled layers. What is this called?",
    options: {
      A: "Filled map",
      B: "Heat map",
      C: "Waterfall",
      D: "Layered map"
    },
    correct: "D",
    note: "Layered maps combine multiple dot and filled geographic layers in one visual."
  },
  {
    id: "D4-08", domainId: 4,
    question: "Which visual BEST compares 12 months of sales trends across four products simultaneously?",
    options: {
      A: "Four separate single-line graphs",
      B: "One multi-line graph with a different colored line for each product",
      C: "Scatter plot",
      D: "Stacked column chart"
    },
    correct: "B",
    note: "Multi-line graphs share one timeline so trends across products can be compared directly."
  },
  {
    id: "D4-09", domainId: 4,
    question: "A histogram of test scores (1 to 100) using 10 equal-width bins has taller bars on the right side. What does this indicate?",
    options: {
      A: "Higher concentration of high scores; equal-width bins ensure fair frequency comparisons.",
      B: "Symmetric distribution.",
      C: "Right-skewed distribution with mostly low scores.",
      D: "Left-skewed distribution where bins exist mainly to combine with scatter plots."
    },
    correct: "A",
    note: "Taller bins on the right reflect more high scores, and equal-width bins keep comparisons fair."
  },
  {
    id: "D4-10", domainId: 4,
    question: "Which chart BEST compares Product A's monthly revenue against its flat annual average?",
    options: {
      A: "Scatter plot",
      B: "Histogram",
      C: "Basic bar chart only",
      D: "Combination chart with columns for monthly revenue and a line for annual average"
    },
    correct: "D",
    note: "A combination chart overlays an average reference line across monthly columns."
  },
  {
    id: "D4-11", domainId: 4,
    question: "A colleague sent #0000ff to fix the blue color on a chart. Which value should you update?",
    options: {
      A: "Update the hexadecimal code.",
      B: "Update the HTML code.",
      C: "Update the font style.",
      D: "Update the RGB code."
    },
    correct: "A",
    note: "#0000ff is a hexadecimal color code for pure blue."
  },
  {
    id: "D4-12", domainId: 4,
    question: "Which chart compares one or more data points against a trend?",
    options: {
      A: "Combination chart",
      B: "Bar chart",
      C: "Column chart",
      D: "Line graph"
    },
    correct: "A",
    note: "Combination charts layer columns for values with a line for a trend."
  },
  {
    id: "D4-13", domainId: 4,
    question: "Which font strategy gives the BEST readability for a printed and PDF annual report with long narratives and charts?",
    options: {
      A: "Sans serif font everywhere",
      B: "Serif font for narrative text and sans serif font for chart titles and labels",
      C: "Monospaced font everywhere",
      D: "Decorative font for headings and labels"
    },
    correct: "B",
    note: "Serif improves long narrative readability while sans serif keeps chart labels crisp."
  },
  {
    id: "D4-14", domainId: 4,
    question: "Which visual BEST shows monthly website traffic growth, decline, and seasonality over two years?",
    options: {
      A: "Treemap",
      B: "Horizontal Bar Chart",
      C: "Line Graph",
      D: "Pie Chart"
    },
    correct: "C",
    note: "Line graphs connect chronological points continuously to highlight trends and seasonality."
  },
  {
    id: "D4-15", domainId: 4,
    question: "A coordinator needs a row-by-row lookup list of team members (names, roles, dates, status) with no aggregation. Which visual is BEST?",
    options: {
      A: "Pie chart",
      B: "Matrix visual",
      C: "Table visual",
      D: "Card visual"
    },
    correct: "C",
    note: "Table visuals present granular unaggregated records for fast row-by-row lookup."
  },

  // Objective 4.2
  {
    id: "D4-16", domainId: 4,
    question: "Executives need company-wide metrics, managers need department trends, and an external analyst needs integration details without confidential data. What is BEST?",
    options: {
      A: "Give everyone the exact same detailed report.",
      B: "Display overall metrics for executives, department trends for managers, and restricted integration details for the external analyst.",
      C: "Give managers everything and executives summaries only.",
      D: "Collapse all sections to summaries only."
    },
    correct: "B",
    note: "Tailoring detail by role prevents overload and protects confidential data."
  },
  {
    id: "D4-17", domainId: 4,
    question: "Users of a real-time Power BI operations dashboard want current transactions immediately without waiting for scheduled refreshes. What should you add?",
    options: {
      A: "Tell users to ask IT for a daily manual refresh.",
      B: "Rebuild and republish the dashboard daily.",
      C: "Ask users to sign out and back in.",
      D: "Add a visible refresh button users can click to update data on demand."
    },
    correct: "D",
    note: "A visible refresh button lets operational users pull live updates on demand."
  },
  {
    id: "D4-18", domainId: 4,
    question: "A sales report dated Dec 2, 2021 has data refreshed Nov 1, 2021. Why should the manager NOT use it?",
    options: {
      A: "The data should come from the most recent refresh date.",
      B: "It should use the latest document version number.",
      C: "It should use the Nov 1 print date.",
      D: "It lacks an appendix."
    },
    correct: "A",
    note: "Month-old refreshed data is outdated for current decision-making."
  },
  {
    id: "D4-19", domainId: 4,
    question: "Store managers need to monitor checkout wait times daily and intervene immediately when thresholds spike. Which solution is BEST?",
    options: {
      A: "Weekly ad-hoc reports after complaints.",
      B: "Annual research-driven report.",
      C: "Monthly compliance report.",
      D: "Tactical dashboard displaying real-time checkout metrics for each store."
    },
    correct: "D",
    note: "Tactical dashboards provide real-time operational monitoring for fast action."
  },
  {
    id: "D4-20", domainId: 4,
    question: "Sending a scheduled month-end document so employee data stays current as of a set date is an example of what?",
    options: {
      A: "Data model",
      B: "Tooltips",
      C: "Data refreshers",
      D: "Frequency reports"
    },
    correct: "D",
    note: "Frequency reporting sets the schedule for updating and delivering recurring reports."
  },
  {
    id: "D4-21", domainId: 4,
    question: "Which tool allows users to access curated data and create their own self-service reports?",
    options: {
      A: "Root cause analysis",
      B: "Static report",
      C: "Dashboard",
      D: "Research-driven report"
    },
    correct: "C",
    note: "Interactive dashboards let non-technical users explore and build self-service views."
  },
  {
    id: "D4-22", domainId: 4,
    question: "Which action is appropriate when finalizing a draft report for C-level executive publication?",
    options: {
      A: "Leave 'DRAFT' watermarks on every page",
      B: "Remove any watermarks",
      C: "Update HTML code",
      D: "Use random unapproved colors"
    },
    correct: "B",
    note: "Draft watermarks should be removed prior to final executive distribution."
  },
  {
    id: "D4-23", domainId: 4,
    question: "Which statement BEST describes data lineage documentation?",
    options: {
      A: "Summarizes analysis findings.",
      B: "Tracks where data originates, the changes it undergoes, and how it flows through systems.",
      C: "Lists every user who viewed a table.",
      D: "Defines database field labels only."
    },
    correct: "B",
    note: "Data lineage tracks the origin, transformations, and flow of data across systems."
  },
  {
    id: "D4-24", domainId: 4,
    question: "Which stakeholder typically approves a new cross-department dashboard for security and internal technical best practices?",
    options: {
      A: "Chief Executive Officer (CEO)",
      B: "Customer support representative",
      C: "External vendor",
      D: "IT manager"
    },
    correct: "D",
    note: "The IT manager reviews dashboards for security, governance, and technical standards."
  },
  {
    id: "D4-25", domainId: 4,
    question: "Displaying completed marketing and sales metrics on office monitors represents which stage of data analysis?",
    options: {
      A: "Data acquisition",
      B: "Final product",
      C: "Data accuracy",
      D: "Conversion"
    },
    correct: "B",
    note: "Office dashboards deliver the final consumable product to stakeholders."
  },
  {
    id: "D4-26", domainId: 4,
    question: "A nonprofit fundraising team wants a web-based donation report where they can filter and view live data on login. What should you build?",
    options: {
      A: "Static webpage without filters",
      B: "Fixed monthly PDF summary",
      C: "Power BI dashboard connected directly to the donation database with filtering and refresh",
      D: "Monthly Excel email export"
    },
    correct: "C",
    note: "Dynamic dashboards connected to live databases support filtering and current data."
  },
  {
    id: "D4-27", domainId: 4,
    question: "After finishing your own testing of a new dashboard, what should you do next before production launch?",
    options: {
      A: "Schedule User Acceptance Testing (UAT) with end users.",
      B: "Add unrequested filters right before launch.",
      C: "Go live immediately and fix issues later.",
      D: "Assign user permissions after launch."
    },
    correct: "A",
    note: "UAT confirms real end users can use the dashboard properly before full rollout."
  },
  {
    id: "D4-28", domainId: 4,
    question: "What data would a system engineer most need on an IT operations dashboard?",
    options: {
      A: "Product pricing trends",
      B: "System health status",
      C: "Stock market prices",
      D: "Store coupon redemptions"
    },
    correct: "B",
    note: "IT operations dashboards track system health and network outages."
  },
  {
    id: "D4-29", domainId: 4,
    question: "Which dashboard feature reveals extra details when a user hovers over a value?",
    options: {
      A: "Drill-through capability",
      B: "Visual filters",
      C: "Tooltips",
      D: "Data refreshers"
    },
    correct: "C",
    note: "Tooltips show extra contextual information on hover without cluttering the visual."
  },
  {
    id: "D4-30", domainId: 4,
    question: "Where should a new analyst look FIRST for company branding and presentation style guidelines?",
    options: {
      A: "Ask the marketing department.",
      B: "Always use APA guidelines.",
      C: "Check a watermark.",
      D: "Copy a logo from the public website."
    },
    correct: "A",
    note: "Marketing maintains the official style guide, logo rules, and color palettes."
  },

  // Objective 4.3
  {
    id: "D4-31", domainId: 4,
    question: "A dynamic pie chart was refreshed on Dec 31, 2021. Which date range filter shows data from approximately six months ago?",
    options: {
      A: "July 26 - July 30, 2021",
      B: "May 31 - June 04, 2021",
      C: "June 28 - July 02, 2021",
      D: "November 29 - December 03, 2021"
    },
    correct: "C",
    note: "Late June to early July 2021 sits approximately six months before Dec 31, 2021."
  },
  {
    id: "D4-32", domainId: 4,
    question: "An admissions committee wants application counts as of the end of each of the past three quarters side by side. Which approach is point-in-time reporting?",
    options: {
      A: "Real-time live dashboard during meetings.",
      B: "Single annual summary.",
      C: "Quarterly report capturing a snapshot as of each quarter-end for side-by-side comparison.",
      D: "Direct download of the live current database."
    },
    correct: "C",
    note: "Point-in-time reporting saves historical snapshots as of specific dates for accurate comparison."
  },
  {
    id: "D4-33", domainId: 4,
    question: "Regional managers want to click a region on a Power BI chart and immediately see product-level sales inside the dashboard. What is BEST?",
    options: {
      A: "Manual slicer and separate page lookup.",
      B: "Add a drill-through page linked to the sales-by-region visual.",
      C: "Export spreadsheets and email managers.",
      D: "Build separate dashboards for every region."
    },
    correct: "B",
    note: "Drill-through pages let users click a summary category to jump straight to filtered details."
  },
  {
    id: "D4-34", domainId: 4,
    question: "A SQL sales report runs slowly in SSMS. What should you do FIRST to pinpoint bottlenecks?",
    options: {
      A: "Index every column in SELECT.",
      B: "Remove the WHERE clause.",
      C: "Export data to Excel.",
      D: "View the query execution plan to see which steps consume the most resources."
    },
    correct: "D",
    note: "The query execution plan visually pinpoints expensive scans and joins before making edits."
  },
  {
    id: "D4-35", domainId: 4,
    question: "Right after an outage, reports show wrong prices and unexpected nulls. What is the BEST next step?",
    options: {
      A: "Rebuild all database tables immediately.",
      B: "Restore immediately from backup.",
      C: "Review change logs, consult the DBA, and collaborate with IT security to find the root cause before restoring.",
      D: "Edit values manually inside reports."
    },
    correct: "C",
    note: "Investigating logs with DBA and security preserves evidence and identifies root causes first."
  },
  {
    id: "D4-36", domainId: 4,
    question: "A weekly dashboard refresh jumped from under 1 minute to over 10 minutes even though queries are efficient. What should you do next?",
    options: {
      A: "Restart all servers overnight without change control.",
      B: "Redesign all database indexes without DBA approval.",
      C: "Tell users to change DNS settings.",
      D: "Compare current refresh time and freshness with prior weeks and include those metrics in a ticket to IT/dev."
    },
    correct: "D",
    note: "Documenting baseline versus current refresh metrics gives IT concrete data for root-cause analysis."
  },
  {
    id: "D4-37", domainId: 4,
    question: "Complex multi-table Power BI reports are timing out while simple SQL SELECT queries run fast. What is MOST logical?",
    options: {
      A: "Delete all historical database data.",
      B: "Review Power BI queries to optimize inefficient joins or filters.",
      C: "Buy new server RAM/SSDs immediately.",
      D: "Reset all user passwords."
    },
    correct: "B",
    note: "Fast simple queries point toward inefficient joins or filters in complex report queries."
  },
  {
    id: "D4-38", domainId: 4,
    question: "In Excel, unshipped orders have blank Ship Date cells. How should you create separate shipped and unshipped lists?",
    options: {
      A: "Filter Ship Date for blank (NULL) cells for unshipped, then non-blank cells for shipped orders.",
      B: "Color highlight and manually separate rows.",
      C: "Delete all blank Ship Date rows.",
      D: "Fill blank Ship Dates with today's date."
    },
    correct: "A",
    note: "Filtering on blank vs. non-blank cells cleanly separates pending and shipped orders safely."
  },
  {
    id: "D4-39", domainId: 4,
    question: "A help desk missed a sudden call spike until end-of-day reports. Which solution applies real-time reporting?",
    options: {
      A: "Monthly department summary.",
      B: "Hourly manual spreadsheet logs.",
      C: "Live dashboard connected directly to the call-tracking database showing real-time call volumes.",
      D: "Nightly static PDF email."
    },
    correct: "C",
    note: "Live dashboards give immediate visibility so managers can respond to spikes as they happen."
  },
  {
    id: "D4-40", domainId: 4,
    question: "A dashboard joining Customers and Orders shows duplicate purchase totals. What is the BEST fix?",
    options: {
      A: "Review SQL join conditions for incorrect join types or extra tables and fix the query.",
      B: "Archive orders more often.",
      C: "Increase dashboard refresh frequency.",
      D: "Ask users to delete duplicates manually."
    },
    correct: "A",
    note: "Fixing flawed SQL join logic resolves duplicated totals at the root."
  },
  {
    id: "D4-41", domainId: 4,
    question: "A joined current-year orders report filtered after Jan 1 is missing some customers. What is MOST likely?",
    options: {
      A: "The filter hides earlier orders.",
      B: "The filter is misspelled.",
      C: "The database server is offline.",
      D: "An INNER JOIN excludes customers who have no matching orders for the current year."
    },
    correct: "D",
    note: "INNER JOIN keeps only matching records, dropping customers without orders matching the filter."
  },
  {
    id: "D4-42", domainId: 4,
    question: "A daily SQL report slowed down right after a bulk insert into the main source table while smaller reports stayed fast. Why?",
    options: {
      A: "Full network outage.",
      B: "Power BI needs reinstalling.",
      C: "Network bandwidth is exhausted.",
      D: "The main table grew significantly, increasing query processing size."
    },
    correct: "D",
    note: "Slowdowns isolated to a recently enlarged table indicate increased data volume."
  },
  {
    id: "D4-43", domainId: 4,
    question: "Orders filtered for blank Carrier Tracking Number also have blank Ship Date. What do those NULLs mean?",
    options: {
      A: "Data corruption; delete those rows.",
      B: "Carriers failed to provide tracking numbers.",
      C: "Those orders have not yet been shipped, so filtering NULLs highlights pending orders.",
      D: "Employee data entry errors."
    },
    correct: "C",
    note: "Meaningful NULLs in shipping fields represent pending orders awaiting fulfillment."
  },
  {
    id: "D4-44", domainId: 4,
    question: "Before sharing a monthly sales report combining CRM and accounting data with marketing (who lack database access), what should you do?",
    options: {
      A: "Remove all source references.",
      B: "Email raw customer records.",
      C: "Document data sources and calculations within the report or as a supplemental file.",
      D: "Share your database login credentials."
    },
    correct: "C",
    note: "Documenting sources and calculations builds transparency without exposing credentials."
  },
  {
    id: "D4-45", domainId: 4,
    question: "During a code review of order software, customer data is occasionally missing after checkout. Which design review activity helps MOST?",
    options: {
      A: "Ensure all required fields are validated before saving the order to the database.",
      B: "Allow incomplete form submissions.",
      C: "Log errors without blocking transactions.",
      D: "Review UI aesthetics only."
    },
    correct: "A",
    note: "Validating required fields before saving prevents incomplete records from entering the database."
  }
);