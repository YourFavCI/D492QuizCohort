/**
 * D492 CompTIA Data+ (DA0-002) Question Bank
 * Domain 2: Data Acquisition & Preparation (45 questions)
 */
window.QUESTION_BANK = window.QUESTION_BANK || [];
window.QUESTION_BANK.push(
  // Objective 2.1
  {
    id: "D2-01", domainId: 2,
    question: "A cyber engineer is developing a survey for the employee population of the company. Which of the following is a valid question type the engineer can use in their survey?",
    options: {
      A: "Stratified",
      B: "Cluster",
      C: "Likert",
      D: "Systematic"
    },
    correct: "C",
    note: "A Likert scale measures agreement or attitudes on a survey, whereas stratified, cluster, and systematic are sampling methods."
  },
  {
    id: "D2-02", domainId: 2,
    question: "A data analyst is preparing a sales report for the last calendar year from a dataset containing multiple years. What should the analyst do to include only last year's records?",
    options: {
      A: "Use an aggregate function like SUM on the entire dataset without filtering.",
      B: "Apply a filter to the dataset to display only records where the sale date falls within last year's date range.",
      C: "Sort the data by sale date so last year's records appear at the top.",
      D: "Delete all records from the dataset that are not from last year."
    },
    correct: "B",
    note: "Filtering restricts the view to last year's dates without permanently deleting historical records."
  },
  {
    id: "D2-03", domainId: 2,
    question: "A public health researcher divides a city into neighborhoods, randomly selects several neighborhoods, and then randomly chooses households within each selected neighborhood. Which sampling method is this?",
    options: {
      A: "Snowball sampling",
      B: "Systematic sampling",
      C: "Multi-stage sampling",
      D: "Stratified sampling"
    },
    correct: "C",
    note: "Multi-stage sampling selects clusters first and then samples individuals within those chosen clusters."
  },
  {
    id: "D2-04", domainId: 2,
    question: "An HR report requires trimming extra spaces, making state abbreviations two uppercase letters, and displaying middle names as a single capitalized initial with a period. Which transformation produces the best result for ' Sam ', 'p', 'Anderson ', 'illinois'?",
    options: {
      A: "Replace middle names with N/A and concatenate without spaces.",
      B: "Combine first and last names as entered without changing capitalization.",
      C: "Leave names as entered and display separate columns.",
      D: "Trim extra spaces, capitalize and abbreviate the state field, and combine into 'Sam P. Anderson, IL'."
    },
    correct: "D",
    note: "Trimming whitespace, standardizing state abbreviations, and formatting initials yield clean, consistent report output."
  },
  {
    id: "D2-05", domainId: 2,
    question: "A company collects large data sets of user behavior for training ML models. Recommend a method to reduce total data size while preserving subgroup representation.",
    options: {
      A: "Imputation",
      B: "Transposition",
      C: "Intermediate append",
      D: "Stratified sampling"
    },
    correct: "D",
    note: "Stratified sampling divides data into subgroups and samples randomly from each, keeping representation balanced."
  },
  {
    id: "D2-06", domainId: 2,
    question: "A software consultant is looking for a method to gather primary feedback tailored to a specific research question. What should they use?",
    options: {
      A: "Survey",
      B: "Public database",
      C: "Web scraping",
      D: "Sampling"
    },
    correct: "A",
    note: "Well-designed surveys directly collect primary insights tailored to a research question."
  },
  {
    id: "D2-07", domainId: 2,
    question: "In Excel, column A2 is First Name, B2 is Last Name (with trailing spaces), and C2 is Email (some uppercase). Which formula creates 'FirstName.LastName-email' cleanly?",
    options: {
      A: "=CONCATENATE(A2, B2, C2)",
      B: '=CONCAT(A2, ".", TRIM(B2), "-", LOWER(C2))',
      C: '=LOWER(TRIM(A2)&"."&B2&"-"&C2)',
      D: '=A2&"."&B2&"-"&C2'
    },
    correct: "B",
    note: "TRIM(B2) removes trailing spaces from the last name, LOWER(C2) lowercases the email, and CONCAT joins everything cleanly."
  },
  {
    id: "D2-08", domainId: 2,
    question: "If you use a FULL OUTER JOIN between Customers and Orders on CustomerID, what will your results include?",
    options: {
      A: "All customers and all orders, including unmatched records from both tables, with NULLs where there is no match.",
      B: "All customers with matched orders only, excluding orphaned orders.",
      C: "Only customers who have placed orders.",
      D: "Every possible combination of customers and orders regardless of CustomerID."
    },
    correct: "A",
    note: "FULL OUTER JOIN keeps every row from both tables and inserts NULLs for unmatched columns."
  },
  {
    id: "D2-09", domainId: 2,
    question: "An analyst uses Power BI's 'Merge Columns' function to combine two string columns. What operation is being performed?",
    options: {
      A: "Imputation",
      B: "Normalization",
      C: "Transposition",
      D: "Concatenation"
    },
    correct: "D",
    note: "Concatenation joins text strings end to end into a single string."
  },
  {
    id: "D2-10", domainId: 2,
    question: "How can Excel aggregation functions assist a financial analyst summarizing sales revenue?",
    options: {
      A: "Excel provides only basic sorting and filtering and cannot aggregate data.",
      B: "Excel does not include aggregation functions.",
      C: "Excel provides aggregation functions like SUM, AVERAGE, MAX, and MIN to quickly calculate summary metrics.",
      D: "Excel provides charts only, with no aggregation functions."
    },
    correct: "C",
    note: "Excel includes built-in aggregation functions like SUM, AVERAGE, MAX, and MIN."
  },
  {
    id: "D2-11", domainId: 2,
    question: "A company has just implemented a new data warehouse and wants to transfer all historical employee records for the first time. Which data load should be used?",
    options: {
      A: "Delta load only",
      B: "No data load is necessary",
      C: "Load a small sample only",
      D: "Full load to move all historical records at once"
    },
    correct: "D",
    note: "A full load populates the entire historical dataset during initial setup; delta loads handle later incremental updates."
  },
  {
    id: "D2-12", domainId: 2,
    question: "In the ELT method of transferring data, which step makes raw data more meaningful for reporting and decision-making?",
    options: {
      A: "Transform",
      B: "Extract",
      C: "Load",
      D: "Sampling"
    },
    correct: "A",
    note: "Transforming data cleans, reshapes, and enriches raw records for reporting and analysis."
  },
  {
    id: "D2-13", domainId: 2,
    question: "To count total orders per city in 2023 using Customers (CustomerID, City) and Orders (OrderID, CustomerID, OrderDate), which SQL query is correct?",
    options: {
      A: "SELECT c.City, o.OrderID FROM Customers c INNER JOIN Orders o ON c.CustomerID = o.CustomerID WHERE YEAR(o.OrderDate) = 2023 GROUP BY c.City, o.OrderID",
      B: "SELECT c.City, COUNT(o.OrderID) AS TotalOrders FROM Customers c INNER JOIN Orders o ON c.CustomerID = o.CustomerID WHERE YEAR(o.OrderDate) = 2023 GROUP BY c.City",
      C: "SELECT c.City, SUM(o.OrderID) FROM Customers c LEFT JOIN Orders o ON c.CustomerID = o.CustomerID WHERE o.OrderDate BETWEEN '2023-01-01' AND '2023-12-31' GROUP BY c.City, c.CustomerID",
      D: "SELECT City, COUNT(OrderID) FROM Orders WHERE YEAR(OrderDate) = 2023 GROUP BY City"
    },
    correct: "B",
    note: "Query B joins Customers for City, filters 2023 orders, counts OrderID values, and groups strictly by c.City."
  },
  {
    id: "D2-14", domainId: 2,
    question: "After plotting data points, an analyst notices the dataset skews to the left. What type of data does this demonstrate?",
    options: {
      A: "Median",
      B: "Mode",
      C: "Non-parametric",
      D: "Parametric"
    },
    correct: "C",
    note: "Skewed distributions deviate from a normal bell curve and represent non-parametric data."
  },
  {
    id: "D2-15", domainId: 2,
    question: "A logistics company collects real-time structured and unstructured sensor data and needs immediate raw access to transform subsets on demand. Which approach is BEST?",
    options: {
      A: "ELT: extract sensor data, load immediately into a data lake, and transform as needed.",
      B: "ETL: transform all data before loading into a warehouse.",
      C: "Store structured data in a warehouse and unstructured data in manual folders.",
      D: "Skip extraction and send sensors straight to dashboards."
    },
    correct: "A",
    note: "ELT loads raw diverse data into a data lake first so teams can transform subsets on demand without delaying ingestion."
  },

  // Objective 2.2
  {
    id: "D2-16", domainId: 2,
    question: "A software engineer is reviewing data to ensure that data types are correct for a current data project. What is this process?",
    options: {
      A: "Data type validation",
      B: "Non-parametric data",
      C: "Specification mismatch",
      D: "Data outliers"
    },
    correct: "A",
    note: "Data type validation verifies each column holds the expected data type before analysis or migration."
  },
  {
    id: "D2-17", domainId: 2,
    question: "Average purchase amounts from a new BI formula look much higher than past reports. What is the best first step to verify accuracy?",
    options: {
      A: "Spot-check sample calculations manually to confirm the formula's correctness.",
      B: "Assume the increase reflects a new upward trend.",
      C: "Delete the dashboard and start over.",
      D: "Ask management if they think the numbers look suspicious."
    },
    correct: "A",
    note: "Manually spot-checking a sample quickly catches formula errors before reporting unexpected results."
  },
  {
    id: "D2-18", domainId: 2,
    question: "Which of the following is a common cause of invalid data in an exported dataset?",
    options: {
      A: "Duplicate expected records",
      B: "Non-printable characters",
      C: "Normalization",
      D: "Indexing"
    },
    correct: "B",
    note: "Hidden non-printable characters introduced during exports can break sorting, filtering, and matching."
  },
  {
    id: "D2-19", domainId: 2,
    question: "What is typical of redundant data?",
    options: {
      A: "It is data that is not correct for the selected field.",
      B: "It is identical data found within the same data set.",
      C: "It is data that can be found in multiple locations that is identical in nature.",
      D: "It is data that skews left or right from the normal distribution."
    },
    correct: "C",
    note: "Redundant data is identical data stored across multiple locations or repositories."
  },
  {
    id: "D2-20", domainId: 2,
    question: "What is duplicate data?",
    options: {
      A: "It is data that can be found in multiple locations that is identical in nature.",
      B: "It is data that skews left or right from the normal distribution.",
      C: "It is data that is not correct for the selected field.",
      D: "It is identical data found within the same data set."
    },
    correct: "D",
    note: "Duplicate data consists of repeated identical records within the same dataset."
  },
  {
    id: "D2-21", domainId: 2,
    question: "An engineer graphs a formula and notices several data points lie a significant distance from the normal range. What are these points called?",
    options: {
      A: "Non-parametric data",
      B: "Outliers",
      C: "Specification mismatch",
      D: "Missing values"
    },
    correct: "B",
    note: "Outliers lie far outside the typical range and should be checked for valid extremes or collection errors."
  },
  {
    id: "D2-22", domainId: 2,
    question: "A DBA asks the front-end admin to validate user addresses because several entries are clearly fake. Which data quality dimension is being checked?",
    options: {
      A: "Differentials",
      B: "Accuracy",
      C: "Consistency",
      D: "Completeness"
    },
    correct: "B",
    note: "Data accuracy confirms recorded values reflect truthful, real-world information."
  },
  {
    id: "D2-23", domainId: 2,
    question: "The same product list exists in both CRM and accounting software with slight differences in names and prices. How should you resolve this redundant data?",
    options: {
      A: "Combine all records and note differences without resolving them.",
      B: "Immediately remove any mismatched product records.",
      C: "Compare product records from both systems, look for inconsistencies, and trace the data back to determine which system holds the most up-to-date and accurate information.",
      D: "Assume the accounting software is always correct."
    },
    correct: "C",
    note: "Resolving redundant data requires comparing both sources and tracing lineage to verify the authoritative value."
  },
  {
    id: "D2-24", domainId: 2,
    question: "An Excel export contains extra columns used only for internal accounting, but you only need product-specific fields for a sales trend analysis. What should you do?",
    options: {
      A: "Move unnecessary fields to another sheet and keep analyzing everything.",
      B: "Add formulas to all unnecessary fields.",
      C: "Remove the fields not related to product details to streamline your analysis.",
      D: "Create charts for every single column."
    },
    correct: "C",
    note: "Removing irrelevant fields reduces noise and keeps the analysis focused on pertinent variables."
  },
  {
    id: "D2-25", domainId: 2,
    question: "A critical column contains rows with invalid data whose correct values can be verified from other data in the record. Which option preserves the records while fixing them?",
    options: {
      A: "Replacing",
      B: "Converting",
      C: "Filtering",
      D: "Appending"
    },
    correct: "A",
    note: "When the true value can be verified from other reliable fields, replacing the invalid entry preserves the record."
  },
  {
    id: "D2-26", domainId: 2,
    question: "What impact does non-parametric data have on a normal distribution?",
    options: {
      A: "It is data that skews left or right from the normal distribution.",
      B: "It is data found identically in multiple locations.",
      C: "It is identical data within the same data set.",
      D: "It is data that is not valid for the field."
    },
    correct: "A",
    note: "Non-parametric data deviates from a normal curve and often skews left or right of the mean."
  },
  {
    id: "D2-27", domainId: 2,
    question: "Some survey respondents left mandatory questions blank (null). Which approach BEST handles missing values while preserving insight into data quality?",
    options: {
      A: "Exclude every response with any blank without checking why.",
      B: "Replace all blanks with the mode automatically.",
      C: "Write a logical function that flags any respondent who left key questions blank before proceeding with analysis.",
      D: "Assign a default 'No' to all unanswered Yes/No questions."
    },
    correct: "C",
    note: "Flagging incomplete responses preserves visibility into missingness patterns before deciding how to handle them."
  },
  {
    id: "D2-28", domainId: 2,
    question: "In an Excel export, 'Purchase OrderID' and 'Total Purchase Order' repeat across multiple line-item rows, inflating the summed total. Why did this happen and how can you detect it?",
    options: {
      A: "Unnecessary columns inflated the sum.",
      B: "Line items are missing from the export.",
      C: "Excel processed numeric values incorrectly.",
      D: "Each line item repeats the overall order total; analyzing the frequency of Purchase OrderID reveals the duplication."
    },
    correct: "D",
    note: "Summing repeated order-level totals across line items double-counts revenue; ID frequency checks expose the duplication."
  },
  {
    id: "D2-29", domainId: 2,
    question: "Which of the following is the simplest form of cross validation to confirm no client records were dropped in a report?",
    options: {
      A: "Data type comparison",
      B: "Output validation",
      C: "Record count",
      D: "Null value check"
    },
    correct: "C",
    note: "Comparing record counts between source and output systems is the simplest check to confirm complete transfer."
  },
  {
    id: "D2-30", domainId: 2,
    question: "After a merger and name change, the same product appears as multiple entries preventing accurate sales tracking. Which data issue is this?",
    options: {
      A: "Data accuracy",
      B: "Data manipulation",
      C: "Standardization of field names",
      D: "Data acquisition"
    },
    correct: "A",
    note: "Multiple inconsistent entries for the same product undermine data accuracy and sales totals."
  },

  // Objective 2.3
  {
    id: "D2-31", domainId: 2,
    question: "A legacy CRM stores ProductID as text (some older records have prefixes like 'A123'), but the new accounting system requires integers. What is the BEST approach?",
    options: {
      A: "Ignore the error and re-import.",
      B: "Convert all values to integers automatically even if errors occur.",
      C: "Analyze all ProductID values to locate non-numeric entries, convert only purely numeric records to integers, and decide how to handle prefixed records consistently before re-importing.",
      D: "Delete every record containing a non-numeric ProductID."
    },
    correct: "C",
    note: "Auditing non-numeric entries first preserves data completeness and avoids load failures from incompatible prefixes."
  },
  {
    id: "D2-32", domainId: 2,
    question: "An engineer is linking multiple datasets together and cleaning them to establish a single reliable source of truth. What method is this?",
    options: {
      A: "Conversion",
      B: "Data consistency",
      C: "Consolidation",
      D: "Acquisition"
    },
    correct: "C",
    note: "Consolidation merges multiple sources into a single, clean source of truth."
  },
  {
    id: "D2-33", domainId: 2,
    question: "Which SQL command removes ONLY outdated ToyProducts records with ProductIDs 30, 31, and 32?",
    options: {
      A: "TRUNCATE TABLE ToyProducts",
      B: "DELETE FROM ToyProducts",
      C: "DELETE FROM ToyProducts WHERE ProductID IN (30, 31, 32)",
      D: "UPDATE ToyProducts SET ProductCost = NULL, ProductListPrice = NULL WHERE ProductID IN (30, 31, 32)"
    },
    correct: "C",
    note: "DELETE with a WHERE clause targets only the specified rows, whereas TRUNCATE or omitting WHERE wipes the entire table."
  },
  {
    id: "D2-34", domainId: 2,
    question: "In Power Query, you have Orders (OrderID, CustomerID) and Customers (CustomerID, CustomerName). How do you display each order with its customer name?",
    options: {
      A: "Use a Union statement in Power Query.",
      B: "Use Append Queries on OrderID.",
      C: "Use Unpivot Columns on OrderID.",
      D: "Use Merge Queries on CustomerID and select CustomerName to add to Orders."
    },
    correct: "D",
    note: "Merge Queries performs a key-based join on CustomerID to add matching columns horizontally."
  },
  {
    id: "D2-35", domainId: 2,
    question: "Which SQL command adds new rows from StarRatingImport into ToyStarRatings?",
    options: {
      A: "UPDATE ToyStarRatings SET StarRating = (SELECT Star_Rating FROM StarRatingImport WHERE StarRatingImport.ProductID = ToyStarRatings.ProductID);",
      B: "INSERT INTO ToyStarRatings (ProductID, StarRating, CT_Rates, RatingDate) SELECT ProductID, Star_Rating, Number_of_Ratings, Rating_Date FROM StarRatingImport;",
      C: "SELECT * FROM StarRatingImport WHERE RatingDate >= '2024-06-01' AND RatingDate <= '2024-06-30';",
      D: "DELETE FROM StarRatingImport WHERE RatingDate < '2024-06-01';"
    },
    correct: "B",
    note: "INSERT INTO ... SELECT appends rows from a source table directly into a destination table."
  },
  {
    id: "D2-36", domainId: 2,
    question: "Which action saves space and reduces redundant data when preparing a dataset?",
    options: {
      A: "Removed entries",
      B: "Merged duplicate columns",
      C: "Derived",
      D: "Renamed columns"
    },
    correct: "B",
    note: "Merging duplicate columns eliminates redundant storage of the same attribute."
  },
  {
    id: "D2-37", domainId: 2,
    question: "Customer emails contain dates in multiple formats (12/05/2024, May 12, 2024, 2024-05-12). How can RegEx help standardize them to YYYY-MM-DD?",
    options: {
      A: "Use a regular expression pattern to locate all date strings and replace them with YYYY-MM-DD across the dataset.",
      B: "Remove all numbers from the emails.",
      C: "Manually rewrite every date in every email.",
      D: "Use basic find-and-replace on the word 'date'."
    },
    correct: "A",
    note: "Regular expressions automate pattern matching across varying date formats so they can be standardized cleanly."
  },
  {
    id: "D2-38", domainId: 2,
    question: "A newly hired analyst standardizes and merges datasets from four different research firms into one unified dataset. What business event typically requires this?",
    options: {
      A: "Conversion",
      B: "Merger",
      C: "Data acquisition",
      D: "Data manipulation"
    },
    correct: "B",
    note: "Mergers combine datasets from separate organizations that require standardization."
  },
  {
    id: "D2-39", domainId: 2,
    question: "Which Excel function removes non-printable characters (boxes and hidden symbols) from the CustomerName column?",
    options: {
      A: "=LEFT(CustomerName, 5)",
      B: "=CLEAN(CustomerName)",
      C: "=TRIM(CustomerName)",
      D: "=PROPER(CustomerName)"
    },
    correct: "B",
    note: "=CLEAN() strips non-printable export characters, whereas =TRIM() only removes extra spaces."
  },
  {
    id: "D2-40", domainId: 2,
    question: "Product prices are stored as text strings, and you need to calculate the average price. What should you do?",
    options: {
      A: "Sort price strings alphabetically and take the median.",
      B: "Calculate the average directly on text values.",
      C: "Replace prices with descriptive categories.",
      D: "Convert the product price strings to numeric data types before calculating the average."
    },
    correct: "D",
    note: "Math operations such as averages require true numeric data types rather than text strings."
  },
  {
    id: "D2-41", domainId: 2,
    question: "You want to combine three semesters of student scores into a new dataset while keeping each original semester dataset intact. Which approach should you use?",
    options: {
      A: "Inline append that removes the original datasets.",
      B: "SQL join keeping only students present in all three semesters.",
      C: "Intermediate append so originals remain intact and a new combined dataset is created.",
      D: "Filter each semester to only the highest scores and copy them."
    },
    correct: "C",
    note: "An intermediate append creates a new combined table while keeping original source tables intact."
  },
  {
    id: "D2-42", domainId: 2,
    question: "In Excel Power Query, which sequence removes extra leading/trailing spaces and converts ProductName to title case?",
    options: {
      A: "Transform > Format > Trim, then Transform > Format > Capitalize Each Word",
      B: "Transform > Format > Clean, then Transform > Format > Uppercase",
      C: "Transform > Format > Lowercase, then Transform > Replace Values",
      D: "Transform > Split Column > By Delimiter, then Merge Columns"
    },
    correct: "A",
    note: "Trim removes leading/trailing spaces, and Capitalize Each Word converts text to title case."
  },
  {
    id: "D2-43", domainId: 2,
    question: "Which permission type limits data access based on an employee's job title under least privilege?",
    options: {
      A: "Compliance",
      B: "Conversion",
      C: "Rule-based",
      D: "Role-based"
    },
    correct: "D",
    note: "Role-based access control (RBAC) grants least-privilege permissions tied to job roles."
  },
  {
    id: "D2-44", domainId: 2,
    question: "A company uses values from one customer dataset to fill missing values in another dataset from the same city. What is this called?",
    options: {
      A: "Imputation",
      B: "Normalization",
      C: "Concatenation",
      D: "Blending"
    },
    correct: "A",
    note: "Imputation replaces missing data points with estimated or substituted values."
  },
  {
    id: "D2-45", domainId: 2,
    question: "Which of the following is an example of database normalization?",
    options: {
      A: "Using calculated derived variables to replace missing values",
      B: "Storing related information applicable to multiple tables in its own table and associating entries using a foreign key",
      C: "Reducing overall dataset size using sampling",
      D: "Combining multiple unrelated text columns into one concatenated field"
    },
    correct: "B",
    note: "Normalization splits related entities into separate tables linked by keys to eliminate redundancy."
  }
);