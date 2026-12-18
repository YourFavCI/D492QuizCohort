/**
 * D492 CompTIA Data+ (DA0-002) Question Bank
 * Domain 1: Data Concepts & Environments (45 questions)
 */
window.QUESTION_BANK = window.QUESTION_BANK || [];
window.QUESTION_BANK.push(
  // Objective 1.1: Explain Data Concepts
  {
    id: "D1-01", domainId: 1,
    question: "When a field in a data table contains a null value because the value does not apply to that particular item (for example, a product with no color option), what does the null value represent?",
    options: {
      A: "The survey respondent accidentally skipped the question, creating a null value.",
      B: "The data set was corrupted and some values were lost during storage.",
      C: "The field is missing data that should have been entered by a user.",
      D: "The value does not apply to that item, so the field is left null."
    },
    correct: "D",
    note: "A null value can intentionally indicate that a field does not apply to that specific record rather than missing or corrupted data."
  },
  {
    id: "D1-02", domainId: 1,
    question: "Which of the following BEST explains the Consistency principle in the context of the ACID principles for relational databases?",
    options: {
      A: "Consistency allows some incomplete data to be stored if part of a transaction fails.",
      B: "Consistency ensures that a transaction brings the database from one valid state to another.",
      C: "Consistency requires that data be stored in tables using rows and columns.",
      D: "Consistency guarantees that all transactions are processed in the order they are received."
    },
    correct: "B",
    note: "Consistency enforces all rules and constraints so every transaction leaves the database in a valid state."
  },
  {
    id: "D1-03", domainId: 1,
    question: "Which of the following statements correctly describes relational databases?",
    options: {
      A: "They primarily use key-value pairs for data storage.",
      B: "They store data best in unstructured formats.",
      C: "They use primary and foreign keys to control how a database relates to another database.",
      D: "They use tables to store data in rows and columns."
    },
    correct: "D",
    note: "Relational databases organize structured data into tables of rows and columns. Primary and foreign keys link tables inside a database, not separate databases."
  },
  {
    id: "D1-04", domainId: 1,
    question: "When a student has their picture taken for their student ID card, the school also links the photo with the student's school record. What kind of data is the student's record?",
    options: {
      A: "BLOB",
      B: "Semi-structured",
      C: "Structured",
      D: "Unstructured"
    },
    correct: "C",
    note: "Linking an unstructured photo to a record keeps the student record itself structured because the photo is referenced externally."
  },
  {
    id: "D1-05", domainId: 1,
    question: "A user is registering for a very basic account on an online dating site, but does not upload a profile picture. What kind of data does this represent?",
    options: {
      A: "Structured",
      B: "BLOB",
      C: "Semi-structured",
      D: "Unstructured"
    },
    correct: "A",
    note: "Account registration fields follow a predefined tabular structure and fit cleanly into structured data systems."
  },
  {
    id: "D1-06", domainId: 1,
    question: "What is the primary function of a source system in data management?",
    options: {
      A: "To perform complex data analysis and generate summary reports for executives.",
      B: "To create subsets of data from a warehouse intended for specific business departments.",
      C: "To provide a flexible place for holding unstructured and semi-structured data of all types.",
      D: "To serve as the first location where a specific type of data is entered and maintained."
    },
    correct: "D",
    note: "A source system is the original system of record where a specific data element is first captured and maintained."
  },
  {
    id: "D1-07", domainId: 1,
    question: "What data type can store unstructured data but is itself composed of a structured data type?",
    options: {
      A: "Date",
      B: "Numeric",
      C: "Text",
      D: "Audio"
    },
    correct: "C",
    note: "Multicharacter text fields (like TEXT in SQL) are structured arrays of alphanumeric characters that can hold unstructured free-form text."
  },
  {
    id: "D1-08", domainId: 1,
    question: "A database designer is reviewing a list of requirements for a new database and has determined that the new database will be relational. Which of the following requirements did the designer see on the list that helped make this determination?",
    options: {
      A: "The database must be easy to scale horizontally for web applications.",
      B: "The database will store both structured and unstructured data flexibly.",
      C: "The database will primarily rely on key-value pairs instead of tables.",
      D: "The analysts will use the database with an RDBMS."
    },
    correct: "D",
    note: "Relational databases are built for RDBMS platforms and use tables with primary and foreign keys to establish structured relationships."
  },
  {
    id: "D1-09", domainId: 1,
    question: "Which of the following statements correctly describes fact tables in data warehousing?",
    options: {
      A: "Fact tables usually store only categorical or descriptive data.",
      B: "Fact tables do not play a central role in star or snowflake schemas.",
      C: "Fact tables are used to store detailed attributes about products or customers.",
      D: "Fact tables hold measurable, quantitative data about business processes or events."
    },
    correct: "D",
    note: "Fact tables sit at the center of star and snowflake schemas and hold measurable quantitative metrics about business events."
  },
  {
    id: "D1-10", domainId: 1,
    question: "A data analyst has exported the files out of a database to perform calculations. Once the data in the database has updated, the analyst will have to export the data again since the exported data will not automatically update. What type of database file is the analyst working with?",
    options: {
      A: "Relational",
      B: "Flat file",
      C: "RDBMS",
      D: "NoSQL"
    },
    correct: "B",
    note: "Exported flat files store tabular records without live relationships or automatic syncing back to the source database."
  },
  {
    id: "D1-11", domainId: 1,
    question: "Which of the following BEST describes the purpose of referential integrity in a relational database?",
    options: {
      A: "To ensure that every record in a foreign key table corresponds to a valid primary key in another table.",
      B: "To prevent the duplication of data within a single table.",
      C: "To allow multiple tables to store the same data for easier access.",
      D: "To optimize the performance of database queries through indexing."
    },
    correct: "A",
    note: "Referential integrity enforces consistency between related tables so foreign keys always point to valid primary keys."
  },
  {
    id: "D1-12", domainId: 1,
    question: "What is the primary purpose of a Universal Identifier (GUID/UUID) in a database system?",
    options: {
      A: "To convert text data into numerical values",
      B: "To display currency symbols for international sales",
      C: "To guarantee that each record has a globally unique key",
      D: "To store large multimedia files efficiently"
    },
    correct: "C",
    note: "A GUID/UUID assigns a globally unique key so records will not collide across different tables or systems."
  },
  {
    id: "D1-13", domainId: 1,
    question: "A database designer created a table to track book information for a school library and used a unique identifier for each book. What is the book identifier called?",
    options: {
      A: "Primary key",
      B: "Foreign key",
      C: "Referential integrity",
      D: "Cardinality"
    },
    correct: "A",
    note: "A primary key uniquely identifies each record within its own table; it becomes a foreign key when referenced in another table."
  },
  {
    id: "D1-14", domainId: 1,
    question: "Which of the following statements BEST defines a schema in the context of data modeling?",
    options: {
      A: "A schema is used to describe the structure and organization of data tables and their relationships in a database.",
      B: "A schema is a visual tool that only displays the results of business analysis.",
      C: "A schema is a process for collecting raw, unstructured data from external sources.",
      D: "A schema is the name given to software used for scheduling data backups."
    },
    correct: "A",
    note: "A schema defines the structural design of tables, fields, and relationships inside a database or data model."
  },
  {
    id: "D1-15", domainId: 1,
    question: "A customer service representative is looking at customer data on the company's software program, which stores the data in multiple tables. The customer information is in one table, and the software interface identifies them by their customer account number. The software also uses codes, pulled from another table, to represent the different types of customer charges. What form is this data in?",
    options: {
      A: "3NF",
      B: "Not normalized",
      C: "1NF",
      D: "2NF"
    },
    correct: "D",
    note: "In Second Normal Form (2NF), related sets of data applicable across multiple records live in separate tables linked by foreign keys."
  },

  // Objective 1.2: Identify Types of Data Sources
  {
    id: "D1-16", domainId: 1,
    question: "A retail company has a main data warehouse that contains data from sales, inventory, finance, and human resources. The marketing team needs a faster way to access just the sales and customer information they use most often, without filtering through unrelated data. Which solution BEST addresses the marketing team's needs?",
    options: {
      A: "Allow the marketing team full access to the central data warehouse so they can search through all company data for what they need.",
      B: "Build a data mart that contains only the sales and customer data needed by the marketing team, providing controlled and efficient access.",
      C: "Ask the IT department to send daily email reports to the marketing team with summary statistics from all departments.",
      D: "Create a separate marketing database that periodically exports all data from the warehouse to a spreadsheet for their use."
    },
    correct: "B",
    note: "A data mart provides a focused, controlled subset of a data warehouse tailored to a specific department's reporting needs."
  },
  {
    id: "D1-17", domainId: 1,
    question: "A technician is looking for two unrelated systems to communicate with one another. What can the technician use to achieve this goal?",
    options: {
      A: "Public database",
      B: "Survey",
      C: "Application Programming Interface (API)",
      D: "Web scraping"
    },
    correct: "C",
    note: "An API is a set of protocols that allows two unrelated software systems to communicate and exchange data."
  },
  {
    id: "D1-18", domainId: 1,
    question: "You are a data analyst at a company that has separate systems for sales, human resources, and accounting. The leadership team wants to view a monthly report combining total sales by salesperson, department, and month. However, extracting this information directly from the source systems is slow and interrupts other business processes. Which solution should you recommend to address this reporting need most effectively?",
    options: {
      A: "Continue running manual queries on each source system and merge the data in Excel each month.",
      B: "Export data from each source system into text files and use them to create the monthly report.",
      C: "Build a new source system that combines all sales, HR, and accounting data into one system for reporting.",
      D: "Move all source system data into a data warehouse and use it to create the combined monthly report."
    },
    correct: "D",
    note: "A data warehouse combines data from multiple source systems for reliable reporting without slowing down live operational systems."
  },
  {
    id: "D1-19", domainId: 1,
    question: "An analyst that works for a technology training company is visiting the websites of all the colleges and training companies located within 25 miles and pulling information on what technology classes each school offers, the formats of the courses, and the pricing of the courses. What is this known as?",
    options: {
      A: "Machine data",
      B: "Web scraping",
      C: "API",
      D: "Web service"
    },
    correct: "B",
    note: "Web scraping (or data scraping) is the act of extracting information from websites, either manually or with automated tools."
  },
  {
    id: "D1-20", domainId: 1,
    question: "A technician is exploring popular search engines for useable data sets. Where do these search engines gain their data?",
    options: {
      A: "Web scraping",
      B: "Public databases",
      C: "Sampling",
      D: "API web services"
    },
    correct: "B",
    note: "Public databases provide thousands of freely accessible datasets that can be found through search engines for analysis."
  },
  {
    id: "D1-21", domainId: 1,
    question: "A cyber architect wants to use an API web service for communication between two hosted computers. What is the common language used in API web services as it is generic in nature?",
    options: {
      A: "Sampling",
      B: "Survey",
      C: "Extensible Markup Language (XML)",
      D: "Public databases"
    },
    correct: "C",
    note: "API web services commonly use XML because its generic markup structure transfers data reliably across systems built in different languages."
  },
  {
    id: "D1-22", domainId: 1,
    question: "Which of the following languages is used to perform web scraping?",
    options: {
      A: "HTML",
      B: "XML",
      C: "SQL",
      D: "Python"
    },
    correct: "D",
    note: "Python is widely used for web scraping because it offers dedicated libraries for extracting and parsing data from web pages."
  },
  {
    id: "D1-23", domainId: 1,
    question: "A software technician wants to explore various methods of working with data sets. What can the technician use to locate thousands of useable sets online?",
    options: {
      A: "Web scraping",
      B: "Public databases",
      C: "Survey",
      D: "Sampling"
    },
    correct: "B",
    note: "Public databases offer thousands of downloadable, ready-to-use datasets online."
  },
  {
    id: "D1-24", domainId: 1,
    question: "Which statement BEST describes the primary purpose of a data warehouse in an organization?",
    options: {
      A: "A data warehouse is mainly used to capture and store unstructured, raw data for later analysis.",
      B: "A data warehouse stores and unites data from multiple source systems for reporting and decision-making.",
      C: "A data warehouse is a dedicated system for managing a specific business process, such as payroll or human resources.",
      D: "A data warehouse provides real-time processing of transactions to support daily operational tasks."
    },
    correct: "B",
    note: "Data warehouses integrate structured historical data from multiple source systems to support reporting and decision-making."
  },
  {
    id: "D1-25", domainId: 1,
    question: "A mid-sized company has recently begun collecting customer feedback, website clickstream logs, and social media posts, in addition to its traditional sales transaction records. Currently, the company is not ready to analyze all of this new, diverse data, but it wants to keep it stored safely until proper analysis strategies are developed. Which solution should the company use to store all these data types together MOST effectively at this stage?",
    options: {
      A: "Implement a data lake to store all structured, semi-structured, and unstructured data for future analysis.",
      B: "Build a data mart to organize data for the marketing and sales departments immediately.",
      C: "Design a star schema data warehouse to structure all raw information before any analysis is planned.",
      D: "Set up an OLTP database to handle all customer feedback and social media posts in real time."
    },
    correct: "A",
    note: "A data lake holds large volumes of raw structured, semi-structured, and unstructured data without requiring a predefined schema."
  },
  {
    id: "D1-26", domainId: 1,
    question: "Which of the following BEST describes a data mart in the context of data management systems?",
    options: {
      A: "A data mart is a small, isolated database that stores transaction records for system maintenance only.",
      B: "A data mart is an application that processes all incoming organizational data in real time for immediate operational use.",
      C: "A data mart is a subset of a data warehouse, dedicated to serving the specific data needs of a particular department or group within an organization.",
      D: "A data mart is a system designed for storing only unstructured and semi-structured data for long-term archival."
    },
    correct: "C",
    note: "A data mart is a focused subset of a data warehouse tailored to serve a single department or business unit."
  },
  {
    id: "D1-27", domainId: 1,
    question: "A cyber engineer is looking for a method to pull information from selected websites. Which tool can be used to accomplish this task?",
    options: {
      A: "Sampling",
      B: "Data scraping",
      C: "Web wrangling",
      D: "Survey"
    },
    correct: "B",
    note: "Data scraping (also called web scraping) is the method used to extract information from websites."
  },
  {
    id: "D1-28", domainId: 1,
    question: "You have been asked to help your company's sales team automatically collect and analyze customer feedback data, which is stored in a third-party, cloud-based survey tool. Your company also wants this feedback to be available in its internal customer satisfaction dashboard. The survey vendor provides a well-documented API. What is the BEST way to use the provided API to achieve this goal?",
    options: {
      A: "Develop an automated script or integration that uses the survey tool's API to pull customer feedback data at scheduled intervals and update the internal customer satisfaction dashboard.",
      B: "Use a web scraping tool to extract feedback data from the survey tool's website, then format and import the data into the dashboard.",
      C: "Manually export the survey results from the third-party tool each week and upload them to the internal dashboard.",
      D: "Request that the survey tool's support team email the feedback data reports directly to the sales manager for manual review and entry into the dashboard."
    },
    correct: "A",
    note: "Using an automated integration against an official API is more reliable, secure, and maintainable than web scraping or manual exports."
  },
  {
    id: "D1-29", domainId: 1,
    question: "You are a data analyst at a company where customer data is managed in one system and order processing is handled in another. The order processing team complains that newly added customers are not showing up immediately in their system, causing delays. Both systems are connected via a web service. What is the MOST likely cause of the delay?",
    options: {
      A: "The web service is configured for asynchronous execution, so customer data is transferred when certain conditions are met, not instantly.",
      B: "The web service only operates during business hours, causing customer data to be transferred in scheduled batches at the end of the day.",
      C: "The two systems use different programming languages, so the web service cannot transfer data unless the code is manually rewritten for each transfer.",
      D: "The web service only supports transferring customer names, so other customer details must be added manually."
    },
    correct: "A",
    note: "Asynchronous web service execution transfers data based on triggers or queues rather than waiting for an immediate real-time response."
  },
  {
    id: "D1-30", domainId: 1,
    question: "A factory manager wants to ensure that daily production goals are being met efficiently. The machines in the factory are equipped with sensors that automatically record details such as the number of units produced, temperature readings, and run times. Which action BEST applies the use of machine data to address the manager's request?",
    options: {
      A: "Visually inspect the factory floor periodically and only review the machines that appear to be experiencing issues, ignoring machine data unless there is a visible sign of failure.",
      B: "Interview factory employees at the end of each day to gather estimates of machine productivity and record these estimates in the performance reports.",
      C: "Wait until a performance issue is noticed by the production supervisor, then check if manual shift records indicate a problem with a specific machine.",
      D: "Analyze the machine-generated data logs to track unit production counts, temperature readings, and run times for each machine, identifying any machines whose output or performance metrics fall short of daily goals."
    },
    correct: "D",
    note: "Machine data logs generated by sensors provide objective, automated tracking of output and runtime compared to manual estimates."
  },

  // Objective 1.3: Identify Infrastructure Concepts
  {
    id: "D1-31", domainId: 1,
    question: "You are part of a team of analysts working on a project that requires accessing and updating common files regularly. Your company wants to ensure all team members can work with the same set of documents, permissions can be controlled by IT, and everything is backed up by the organization's server infrastructure each night. Which storage solution best meets these needs?",
    options: {
      A: "Local storage",
      B: "Shared drive (shared storage)",
      C: "Object storage",
      D: "Block storage"
    },
    correct: "B",
    note: "A shared drive centralizes team files with IT-managed permissions and automated nightly server backups."
  },
  {
    id: "D1-32", domainId: 1,
    question: "A government agency is evaluating storage options for sensitive citizen records. The team's goals are to ensure data privacy, maintain strict access control, and comply with industry regulations. Based on your understanding of private cloud infrastructures, what would be the MOST suitable advice for this scenario?",
    options: {
      A: "Recommend adopting a private cloud infrastructure, as it allows the agency to maintain dedicated control, enhanced privacy, and customized security required for regulatory compliance.",
      B: "Suggest using a public cloud solution to benefit from shared lower costs, even if this means giving up some control and direct oversight of sensitive data.",
      C: "Propose moving all records to a hybrid cloud system, storing the majority of data with a public provider and only the most confidential files on-site.",
      D: "Advocate for outsourcing data storage to a third-party on-premise datacenter with shared tenancy to reduce maintenance responsibilities."
    },
    correct: "A",
    note: "A private cloud is dedicated to one organization, delivering strict access control, privacy, and customized security."
  },
  {
    id: "D1-33", domainId: 1,
    question: "A mid-sized marketing firm is considering moving its current email and file-sharing systems to a public cloud service offered by a major cloud provider. Which action BEST demonstrates applying public cloud infrastructure concepts?",
    options: {
      A: "Advise against a public cloud, as only private cloud infrastructures are capable of handling sensitive business data and scalability requirements.",
      B: "Suggest using a public cloud solution because it allows multiple organizations to share resources, resulting in reduced costs and simplified upgrades, while also noting some performance and security trade-offs.",
      C: "Recommend maintaining all current services entirely on-site to avoid any subscription or pay-as-you-go fees associated with cloud infrastructure.",
      D: "Propose building a custom, organization-owned cloud so no resources are shared externally, ensuring all upgrades and maintenance tasks are managed internally."
    },
    correct: "B",
    note: "Public cloud shares infrastructure across tenants to lower costs and simplify upgrades while introducing shared-resource trade-offs."
  },
  {
    id: "D1-34", domainId: 1,
    question: "A medium-sized organization is planning to expand its business analytics capabilities and wants to minimize time spent on server management, letting Google manage the infrastructure so the team can focus on analytics. Which Google solution best meets these requirements?",
    options: {
      A: "Google Sheets (SaaS)",
      B: "Google Cloud SQL (PaaS)",
      C: "Google Compute Engine (IaaS)",
      D: "Google Cloud Storage (Object Storage)"
    },
    correct: "B",
    note: "Google Cloud SQL is a PaaS option that handles database infrastructure, maintenance, and backups so teams can focus on analytics."
  },
  {
    id: "D1-35", domainId: 1,
    question: "You want to use nationwide demographic trends from the U.S. Census Bureau that can be freely accessed and legally reused. Which action is the MOST appropriate next step to comply with legal and ethical requirements?",
    options: {
      A: "Extract data from social media sites that users have posted publicly, assuming there are no restrictions.",
      B: "Use a sample dataset from Kaggle uploaded by another user, without checking licensing details.",
      C: "Download aggregated demographic tables from the U.S. Census Bureau's public website, review the terms of use, and document the source and data collection methods in your research.",
      D: "Obtain individual-level census responses (with names and full addresses) from a private data broker."
    },
    correct: "C",
    note: "Using official aggregated public data, reviewing the terms of use, and documenting the source meets legal and ethical standards."
  },
  {
    id: "D1-36", domainId: 1,
    question: "A medium-sized marketing company is merging with another firm, and each uses different versions of supporting software libraries. Which solution best deploys both companies' applications reliably despite underlying infrastructure differences?",
    options: {
      A: "Purchase new physical servers and rebuild the applications from scratch.",
      B: "Use containerization technology to package and deploy each application with all its dependencies.",
      C: "Install applications manually on each machine, configuring software libraries as needed.",
      D: "Host all applications on a single cloud-based server and ask employees to log in remotely."
    },
    correct: "B",
    note: "Containerization packages each application with its exact library versions and dependencies so it runs consistently across environments."
  },
  {
    id: "D1-37", domainId: 1,
    question: "Which of the following websites is a primary source for accessing public data made available by the U.S. government?",
    options: {
      A: "Kaggle",
      B: "U.S. Government Open Data (data.gov)",
      C: "GeoPostcodes",
      D: "Pew Research Center"
    },
    correct: "B",
    note: "data.gov is the official federal portal for public datasets published by U.S. government agencies."
  },
  {
    id: "D1-38", domainId: 1,
    question: "A financial services company processes highly sensitive customer data and wants to ensure that only employees in the organization can access client data. Which cloud deployment model should the IT manager choose?",
    options: {
      A: "Community Cloud",
      B: "Hybrid Cloud",
      C: "Public Cloud",
      D: "Private Cloud"
    },
    correct: "D",
    note: "A private cloud is restricted exclusively to a single organization, providing the highest privacy and regulatory control."
  },
  {
    id: "D1-39", domainId: 1,
    question: "A video streaming company needs to store thousands of high-definition videos that rarely change after upload and must be accessed quickly worldwide. Which storage type should you recommend?",
    options: {
      A: "Block storage",
      B: "Local storage",
      C: "Object storage",
      D: "File storage"
    },
    correct: "C",
    note: "Object storage scales cost-effectively for massive unstructured static files like high-definition videos."
  },
  {
    id: "D1-40", domainId: 1,
    question: "Your organization plans to support a rapidly growing, remote workforce that needs quick, secure data access from multiple locations. Which infrastructure recommendation is BEST?",
    options: {
      A: "Combine on-premise hardware with externally managed cloud backups primarily for disaster recovery.",
      B: "Migrate to a cloud-based infrastructure to enable flexible, scalable, and accessible data access for remote employees, leveraging provider-managed security features.",
      C: "Stay with the on-premise solution to maintain complete internal control despite limited remote access.",
      D: "Use a hybrid model, keeping most critical data on-premises and limiting cloud use to non-essential storage."
    },
    correct: "B",
    note: "Cloud infrastructure provides scalable compute, multi-location remote access, and provider-managed security for distributed teams."
  },

  // Objective 1.4 & 1.5 (trimmed selection keeping domain balanced + all extracted concepts)
  {
    id: "D1-41", domainId: 1,
    question: "Which of the following is a key function of an Integrated Development Environment (IDE) in software development?",
    options: {
      A: "Allows for the physical storage of project files.",
      B: "Functions as a network communication protocol.",
      C: "Offers a platform for cloud-based data backups.",
      D: "Provides a comprehensive application for code editing, compiling, and debugging."
    },
    correct: "D",
    note: "An IDE bundles a code editor, compiler or interpreter, and debugger into one application."
  },
  {
    id: "D1-42", domainId: 1,
    question: "Which of the following is considered a business intelligence software tool commonly used for data analysis and interactive dashboards?",
    options: {
      A: "MySQL Workbench",
      B: "Tableau",
      C: "RStudio",
      D: "IBM SPSS"
    },
    correct: "B",
    note: "Tableau is a business intelligence platform built for data transformation, visualization, and interactive dashboards."
  },
  {
    id: "D1-43", domainId: 1,
    question: "What key feature distinguishes Robotic Process Automation (RPA) from artificial intelligence (AI)?",
    options: {
      A: "RPA is mainly used for creative problem-solving tasks.",
      B: "RPA follows strict, rule-based workflows set by humans.",
      C: "RPA is designed to replicate human emotions and decision-making.",
      D: "RPA can adapt and learn from new data."
    },
    correct: "B",
    note: "RPA executes rigid, human-defined rules without learning or adapting over time like AI models do."
  },
  {
    id: "D1-44", domainId: 1,
    question: "A manufacturing company has millions of product images, but only a small percentage are labeled as 'defective' or 'non-defective.' Which machine learning approach should you recommend?",
    options: {
      A: "Supervised learning using only the small set of labeled images.",
      B: "Semi-supervised learning, because it can leverage both the small set of labeled images and the large set of unlabeled images.",
      C: "Unsupervised learning to cluster products with zero labels.",
      D: "Reinforcement learning based on reward feedback."
    },
    correct: "B",
    note: "Semi-supervised learning combines a small labeled set with a large unlabeled set, boosting performance without labeling every record."
  },
  {
    id: "D1-45", domainId: 1,
    question: "Which neural network architecture is especially well-suited for image recognition tasks in deep learning?",
    options: {
      A: "Transformers",
      B: "Feedforward networks",
      C: "Recurrent Neural Networks (RNNs)",
      D: "Convolutional Neural Networks (CNNs)"
    },
    correct: "D",
    note: "CNNs are specialized for processing pixel grids and detecting spatial patterns in image recognition."
  }
);