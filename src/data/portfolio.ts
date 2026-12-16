export type ProjectKind = "Power BI" | "Excel" | "SQL" | "Report";

export interface ProjectItem {
  id: string;
  title: string;
  kind: ProjectKind;
  desc: string;
  tags: string[];
  metric: string;
  period: string;
  client: string;
  problem: string;
  approach: string;
  impact: string[];
  snippetLabel: string;
  snippetCode: string;
  image?: string;
  imageLabel?: string;
  video?: string;
  videoLabel?: string;
}

export interface ExperienceItem {
  role: string;
  org: string;
  period: string;
  location: string;
  points: string[];
}

export interface CertificationItem {
  title: string;
  issuer: string;
  year: string;
  credentialId: string;
  recipient?: string;
  image?: string;
  link?: string;
  skills: string[];
  learnings: string[];
}

export interface EducationItem {
  degree: string;
  school: string;
  year: string;
  score: string;
  focus: string;
  marksheetImage?: string;
}

export type SkillIconKey =
  | "excel"
  | "mis"
  | "powerbi"
  | "powerquery"
  | "powerpivot"
  | "modeling"
  | "sql"
  | "cleaning"
  | "ai"
  | "python"
  | "pandas";

export interface SkillExpertiseGroup {
  title: string;
  details: string;
}

export interface SkillDetailItem {
  id: string;
  name: string;
  shortLabel: string;
  category: string;
  subtitle: string;
  level: number;
  iconKey: SkillIconKey;
  brief: string;
  capabilities: string[];
  tools: string[];
  expertiseGroups?: SkillExpertiseGroup[];
}

export const profile: {
  name: string;
  role: string;
  secondaryRole: string;
  summary: string;
  email: string;
  phone: string;
  linkedin: string;
  github?: string;
  credly?: string;
  cv?: string;
  location: string;
} = {
  name: "Vishal Kumar",
  role: "Data Analyst",
  secondaryRole: "& AI Trainer",
  summary:
    "Results-driven Data Analytics professional with 3+ years of experience in MIS reporting, data management, impact assessment, and stakeholder communication within the NGO and foundation sector. Proficient in MS Excel, Power BI, PostgreSQL, and AI-assisted analytics workflows.",
  email: "Vishalkumarjarwal99@gmail.com",
  phone: "+91-9968200379",
  linkedin: "https://www.linkedin.com/in/vishal-kumar-43769328b",
  github: "https://github.com/vishalkumardataanalyts",
  credly: "https://www.credly.com/users/vishal-kumar.09ce8f06",
  cv: "/assets/aistudio/Data_Analyst_with_Certification_Link.docx_67b43444.pdf",
  location: "Delhi – 110007, India",
};

export const stats = [
  { label: "Years of Experience", value: 3, suffix: "+" },
  { label: "MIS & Impact Reports", value: 120, suffix: "+" },
  { label: "Verified Certifications", value: 11, suffix: "" },
  { label: "Data & Reporting Accuracy", value: 99, suffix: "%" },
];

export const skills = [
  "Microsoft Excel",
  "MIS & KPI Dashboards",
  "Power BI & DAX",
  "Power Query",
  "Power Pivot",
  "Data Modeling",
  "PostgreSQL",
  "Data Auditing",
  "AI Workflows",
  "Python",
  "Pandas & NumPy",
];

export const skillBars: SkillDetailItem[] = [
  {
    id: "excel",
    name: "Microsoft Excel",
    shortLabel: "Excel",
    category: "Spreadsheets & Automation",
    subtitle: "Advanced Formulas, Macros, Excel 365 & Nested Functions",
    level: 96,
    iconKey: "excel",
    brief:
      "End-to-end spreadsheet engineering for high-accuracy MIS workbooks, dynamic Excel 365 reporting templates, and automated macro workflows.",
    capabilities: [
      "Build dynamic formulas using XLOOKUP, INDEX-MATCH, SUMIFS, LET, FILTER, and nested logic",
      "Automate repetitive multi-sheet formatting and reporting tasks using Excel Macros",
      "Design interactive Pivot Tables, slicers, conditional formatting, and validation checks",
    ],
    tools: ["XLOOKUP", "Excel 365", "Macros / VBA", "Nested Functions", "Pivot Tables"],
    expertiseGroups: [
      {
        title: "Advanced Conditional Formatting",
        details:
          "Complete Row & Column Highlighting, Formula-Based Highlighting, Multiple Custom Rules, Duplicate & Unique Value Highlighting, Data Bars, Color Scales, Icon Sets and Dynamic Highlighting.",
      },
      {
        title: "Advanced Number & Date Formatting",
        details:
          "Custom Number Formats, K/M/B (Thousands, Millions & Billions), Currency Formatting, Advanced Date & Time Formatting and Custom Data Display.",
      },
      {
        title: "Advanced Sheet Protection & Data Security",
        details:
          "Full Sheet Locking, Cell Locking, Blank Area Locking, Data Entry Restrictions, Formula Hiding, Workbook Protection, Range Protection and Password-Based Sheet Security.",
      },
      {
        title: "Advanced Filtering & Sorting",
        details:
          "AutoFilter, Custom Filter, Color Filter, Number Filter, Date Filter, Advanced Filter, Multi-Level Sorting, Custom Sorting, Sort Left to Right and Sort Top to Bottom.",
      },
      {
        title: "Advanced Table Formatting",
        details:
          "Professional Table Design, Custom Table Styles, Dynamic Tables, Structured References, Calculated Columns, Total Rows and Advanced Table Management.",
      },
      {
        title: "Paste Special Techniques",
        details:
          "Paste Values, Formulas, Formatting, Transpose, Skip Blanks, Mathematical Operations, Paste Link and Formula-Based Transpose.",
      },
      {
        title: "Advanced Pivot Table",
        details:
          "Single-Sheet & Multiple-Sheet Pivot Tables, Data Consolidation, Classic Pivot Layout, Pivot Filters, Slicers, Timelines, Calculated Fields, Calculated Items, Grouping, Value Analysis and Advanced Pivot Reporting.",
      },
      {
        title: "Advanced Excel Formulas & Functions",
        details:
          "Date & Time Functions, Text Functions, Logical Functions, Financial Functions, Lookup Functions, Mathematical Functions, Statistical Functions, Nested Functions and Dynamic Array Functions.",
      },
      {
        title: "Business & Financial Calculations",
        details:
          "Sales Analysis, Profit & Loss, Revenue, Inventory Management, Stock Calculations, Salary Calculations, Commission, GST, Budgeting, Expenditure and Financial Calculations.",
      },
      {
        title: "Advanced Data Management",
        details:
          "Advanced Filter, Advanced Sorting, Data Validation, Dynamic & Dependent Dropdowns, Odd/Even Restrictions, Text Length Restrictions, Duplicate Entry Restrictions, Text to Columns, Flash Fill, Data Consolidation and Grouping.",
      },
      {
        title: "What-If Analysis & Forecasting",
        details:
          "Goal Seek, One-Variable & Two-Variable Data Tables, Scenario Manager, Scenario Analysis, Target Achievement, Sensitivity Analysis and Future Forecasting.",
      },
      {
        title: "KPI & Advanced Dashboard Development",
        details:
          "Single-Sheet & Multi-Sheet Dashboards, Interactive KPI Cards, Dynamic Hyperlinks, Advanced Charts, Data Visualization, Minimum & Maximum Chart Highlighting, Slicers and Interactive Reporting.",
      },
      {
        title: "Professional Report & Tracker Development",
        details:
          "Automatic Budget Tracker, Attendance Tracker, Salary Sheet, Invoice Tracker, Expenditure Tracker, Inventory Tracker, Sales Report, Employee Management, Financial Reports and MIS Reporting.",
      },
      {
        title: "Power Query & Power Pivot",
        details:
          "Data Import, Data Cleaning, Data Transformation, Merge Queries, Append Queries, Data Modeling, Table Relationships and DAX Calculations.",
      },
      {
        title: "VBA & Macro Automation",
        details:
          "Macro Recording, VBA Programming, Automated Data Entry, Automatic Report Generation, Invoice Automation, Tracker Automation, Dashboard Refresh and One-Click Reporting.",
      },
      {
        title: "AI Integration with Excel",
        details:
          "ChatGPT & Claude Integration, AI-Based Formula Generation, Macro Creation, Automated Trackers, AI-Assisted Dashboard Development, Data Analysis and Automated Report Generation.",
      },
      {
        title: "Advanced Excel Productivity",
        details:
          "Formula Auditing, Name Manager, Dynamic Named Ranges, Error Handling, Workbook Management, Advanced Shortcuts, Print Setup and Professional Report Formatting.",
      },
    ],
  },
  {
    id: "mis-kpi",
    name: "MIS Reporting & KPI Dashboards",
    shortLabel: "MIS & KPI",
    category: "Operations & Impact Reporting",
    subtitle: "Automated Weekly/Monthly MIS, Scorecards & Impact Tracking",
    level: 95,
    iconKey: "mis",
    brief:
      "Structured MIS systems converting raw attendance, assessment, budget, and placement records into decision-ready leadership and donor reports.",
    capabilities: [
      "Deliver automated weekly and monthly MIS tracking across multiple training cohorts",
      "Design executive KPI scorecards comparing target vs. actual performance clearly",
      "Compile donor impact summaries, centre expense sheets, and placement reports",
    ],
    tools: ["Weekly MIS", "KPI Scorecards", "Impact Reports", "Cohort Tracking"],
    expertiseGroups: [
      {
        title: "Data Management",
        details:
          "Managing and organizing large amounts of business data systematically for accurate reporting and analysis.",
      },
      {
        title: "Data Cleaning",
        details:
          "Identifying and correcting missing, duplicate, incorrect, or inconsistent data to maintain data quality.",
      },
      {
        title: "Data Analysis",
        details:
          "Analyzing business data to identify patterns, performance gaps, and meaningful insights for decision-making.",
      },
      {
        title: "Data Validation",
        details:
          "Checking data accuracy, consistency, and completeness to ensure reliable reports.",
      },
      {
        title: "Data Consolidation",
        details:
          "Combining data from multiple sources into a single structured report for easy analysis.",
      },
      {
        title: "Advanced Reporting",
        details:
          "Preparing structured business reports that present important information clearly and effectively.",
      },
      {
        title: "Daily MIS Reporting",
        details:
          "Preparing daily performance reports to track business activities, progress, and operational performance.",
      },
      {
        title: "Weekly Reporting",
        details:
          "Summarizing weekly business performance, achievements, and important changes for management review.",
      },
      {
        title: "Monthly Reporting",
        details:
          "Preparing monthly performance summaries to evaluate business growth, productivity, and overall results.",
      },
      {
        title: "Dashboard Creation",
        details:
          "Creating visual dashboards to present important business metrics, KPIs, and performance summaries.",
      },
      {
        title: "KPI Monitoring",
        details:
          "Tracking Key Performance Indicators to measure business performance against predefined goals and targets.",
      },
      {
        title: "Performance Analysis",
        details:
          "Evaluating employee, team, or business performance to identify strengths and areas requiring improvement.",
      },
      {
        title: "Sales Analysis",
        details:
          "Analyzing sales data, revenue, customer performance, and sales achievements to understand business growth.",
      },
      {
        title: "Target vs Achievement Analysis",
        details:
          "Comparing actual performance with assigned targets to identify gaps and measure goal achievement.",
      },
      {
        title: "Trend Analysis",
        details:
          "Studying historical data to identify patterns, growth, declines, and changes in business performance.",
      },
      {
        title: "Variance Analysis",
        details:
          "Identifying differences between planned and actual results to understand performance gaps.",
      },
      {
        title: "Report Automation",
        details:
          "Automating repetitive reporting tasks to reduce manual effort, save time, and improve reporting efficiency.",
      },
      {
        title: "Data Interpretation",
        details:
          "Understanding numerical information and converting it into meaningful business insights for management.",
      },
      {
        title: "Business Performance Monitoring",
        details:
          "Monitoring key business activities and performance metrics to support operational improvements.",
      },
      {
        title: "Report Presentation",
        details:
          "Presenting reports in a clear, professional, and easy-to-understand format for management and stakeholders.",
      },
    ],
  },
  {
    id: "power-bi",
    name: "Power BI",
    shortLabel: "Power BI",
    category: "Business Intelligence & DAX",
    subtitle: "Multi-Source Dashboards, DAX Time Intelligence, Dynamic KPIs & Calculated Columns",
    level: 90,
    iconKey: "powerbi",
    brief:
      "Interactive multi-page Power BI dashboards powered by dynamic DAX measures, time intelligence functions, calculated columns, and live data sources.",
    capabilities: [
      "Write DAX Measures and Time Intelligence functions (YTD, MoM, YoY, CALCULATE, DIVIDE)",
      "Create Calculated Columns and dynamic KPI metrics tailored for executive drill-downs",
      "Connect Excel, CSV, and PostgreSQL sources into responsive multi-sheet BI reports",
    ],
    tools: [
      "DAX Measures",
      "Time Intelligence",
      "Calculated Columns",
      "Multi-Source BI",
      "Interactive Slicers",
    ],
    expertiseGroups: [
      {
        title: "Power Query – Data Extraction & Connectivity",
        details:
          "Data Extraction from Excel, CSV, Text Files, Multiple Files, Folders, Web Sources, SQL Server, PostgreSQL and JSON Files, including Folder-Based Data Consolidation and External Data Connections.",
      },
      {
        title: "Power Query – Data Cleaning & Transformation",
        details:
          "Advanced Data Cleaning, Removing Blanks, Duplicates and Errors, Data Type Detection, Data Formatting, Data Filtering, Data Replacement, Data Splitting, Data Extraction and Transformation Techniques.",
      },
      {
        title: "Power Query – Append & Merge Operations",
        details:
          "Append Queries, Append Multiple Files, Merge Queries, Multiple Table Merging, CSV-Based Appending, Formula-Based Appending, Appending With and Without Formulas, and Combining Multiple Data Sources.",
      },
      {
        title: "Power Query – Advanced Data Processing",
        details:
          "Custom Column Creation, Conditional Columns, Index Columns, Group By, Pivot & Unpivot, Replace Values, Extract Data, Transform Data and Advanced Column Operations.",
      },
      {
        title: "Power Query – Query Management & Automation",
        details:
          "Query Management, Query Dependencies, Reference Queries, Duplicate Queries, Parameter Management, Refresh Management, Connection Management and Dynamic Data Refreshing.",
      },
      {
        title: "Power Query – Data Modeling & Reporting",
        details:
          "Data Model Preparation, Connection Building, Time Intelligence Data Preparation, Exporting Tables to Pivot Tables, Dynamic Pivot Reports and Automated Reporting Solutions.",
      },
      {
        title: "DAX – Data Analysis Expressions",
        details:
          "Advanced DAX Functions Including Mathematical, Text, Logical, Date & Time, Financial, Statistical, Aggregation, Iterator, Filter and Relationship Functions.",
      },
      {
        title: "DAX – Advanced Calculations & Time Intelligence",
        details:
          "CALCULATE, Nested CALCULATE, FILTER, ALL, ALLEXCEPT, ALLSELECTED, REMOVEFILTERS, KEEPFILTERS, VALUES, SELECTEDVALUE, DATEADD, DATESYTD, TOTALYTD, TOTALMTD, TOTALQTD, SAMEPERIODLASTYEAR, MTD, QTD, YTD and Previous Period Analysis.",
      },
      {
        title: "DAX – Measures & Calculated Columns",
        details:
          "Calculated Columns, Implicit Measures, Explicit Measures, Measure Creation, Measure Tables, Nested Measures, Dynamic Measures, Context-Based Calculations and Advanced Business Calculations.",
      },
      {
        title: "Power BI – Advanced Slicers & Filtering",
        details:
          "List Slicers, Button Slicers, Range Slicers, Advanced Slicer Formatting, Image Slicers, Dropdown Slicers, Tile Slicers, Slicer Pane, Toggle Buttons, Sync Slicers and Cross-Page Filtering.",
      },
      {
        title: "Power BI – Tables, Matrix & Conditional Formatting",
        details:
          "Table Visuals, Matrix Visuals, Advanced Table Formatting, Conditional Formatting in Tables and Matrix, Highlight Cell Rules, Data Bars, Color Scales, Icon-Based Formatting and Dynamic Cell Highlighting.",
      },
      {
        title: "Power BI – Advanced Charts & Data Visualization",
        details:
          "Column Charts, Clustered Column Charts, Stacked Column Charts, Bar Charts, Clustered Bar Charts, Stacked Bar Charts, Pie Charts, Donut Charts, Line Charts, Area Charts, Combo Charts, Waterfall Charts, Funnel Charts, Scatter Charts, Treemap, Ribbon Charts, Gauge Charts, KPI Cards, Maps and Advanced Custom Visualizations.",
      },
      {
        title: "Power BI – Drill Through & Tooltip",
        details:
          "Drill Through Options, Multi-Page Drill Through, Button-Based Drill Through, Default Drill Through, Custom Tooltips, Report Page Tooltips, Advanced Tooltip Charts and Interactive Tooltip Pages.",
      },
      {
        title: "Power BI – Buttons, Bookmarks & Navigation",
        details:
          "Bookmark Creation, Bookmark Navigation, Back Buttons, Navigation Buttons, Drill Through Buttons, Page Navigator, Page Navigation, Toggle Buttons, Multiple Button Actions and Interactive Report Navigation.",
      },
      {
        title: "Power BI – Advanced Dashboard Development",
        details:
          "Single-Page Dashboards, Multi-Page Dashboards, Multi-Chart Swapping, Dynamic Chart Switching, Advanced Slicer Pane, Toggle-Based Dashboards, Interactive KPI Dashboards, Dynamic Reporting and Professional Dashboard Design.",
      },
      {
        title: "Power BI – Data Modeling & Relationships",
        details:
          "Primary Key, Foreign Key, One-to-One Relationships, One-to-Many Relationships, Many-to-Many Relationships, Star Schema, Snowflake Schema, Auto-Detect Relationships, Relationship Management and Advanced Data Modeling.",
      },
      {
        title: "Power BI – Advanced Reporting, AI & Services",
        details:
          "AI-Assisted DAX Measure Development, AI-Based Formula Generation, Advanced Measure Building, Modeling Tab Functions, Canvas Settings, Measure Table Creation, Narrative Visuals, Paginated Reports, Sync Slicers, Power BI Service, Report Publishing, Dashboard Sharing, Workspace Management and Scheduled Data Refresh.",
      },
    ],
  },
  {
    id: "power-query",
    name: "Power Query",
    shortLabel: "Power Query",
    category: "ETL & Data Preparation",
    subtitle: "Automated ETL Pipelines, Multi-File Merging & M-Code Transformations",
    level: 94,
    iconKey: "powerquery",
    brief:
      "Repeatable, one-click ETL workflows that ingest messy folders, workbooks, and tables and transform them into analysis-ready datasets.",
    capabilities: [
      "Append and combine multiple Excel or CSV files automatically from a single folder",
      "Clean, unpivot, split, and merge tables using structured Power Query & M-code steps",
      "Configure resilient error handling and scheduled refresh pipelines for Excel & Power BI",
    ],
    tools: ["M Language", "Append / Merge", "Folder Ingestion", "Unpivot", "Error Handling"],
  },
  {
    id: "power-pivot",
    name: "Power Pivot",
    shortLabel: "Power Pivot",
    category: "In-Memory Analytics",
    subtitle: "High-Volume Data Compression, Table Relationships & Multi-Table Pivots",
    level: 92,
    iconKey: "powerpivot",
    brief:
      "Analyzing large multi-sheet and high-row datasets directly inside Excel's Data Model with fast relationships and reusable measures.",
    capabilities: [
      "Handle large datasets smoothly inside Excel without slow VLOOKUP workbook bloat",
      "Link multiple transaction and lookup tables inside the Excel Data Model",
      "Build unified KPI PivotTables driven by structured DAX measures in Excel",
    ],
    tools: ["Excel Data Model", "Multi-Table Pivots", "DAX in Excel", "Data Compression"],
    expertiseGroups: [
      {
        title: "Data Import & Connectivity",
        details:
          "Importing Data from Excel Tables, Multiple Worksheets, CSV Files, SQL Server, External Databases and Multiple Data Sources into the Data Model.",
      },
      {
        title: "Data Modeling",
        details:
          "Creating Data Models, Fact Tables, Dimension Tables, Data Model Management, Table Connections and Building Relationships Between Multiple Tables.",
      },
      {
        title: "Advanced Relationships",
        details:
          "Primary Key, Foreign Key, One-to-One, One-to-Many, Many-to-Many Relationships, Active & Inactive Relationships and Automatic Relationship Detection.",
      },
      {
        title: "Advanced Data Modeling",
        details:
          "Star Schema, Snowflake Schema, Data Model Optimization, Multiple Table Relationships, Lookup Tables and Relational Data Management.",
      },
      {
        title: "DAX Functions",
        details:
          "Mathematical, Text, Logical, Date & Time, Statistical, Financial, Aggregation, Iterator and Advanced Filter Functions.",
      },
      {
        title: "Advanced DAX Calculations",
        details:
          "CALCULATE, FILTER, ALL, ALLEXCEPT, ALLSELECTED, RELATED, RELATEDTABLE, SUMX, COUNTX, AVERAGEX, DISTINCTCOUNT and Nested DAX Functions.",
      },
      {
        title: "Time Intelligence Functions",
        details:
          "TOTALYTD, TOTALQTD, TOTALMTD, DATESYTD, DATESMTD, DATEADD, SAMEPERIODLASTYEAR, PREVIOUSMONTH, PREVIOUSYEAR, Running Total and Year-over-Year Analysis.",
      },
      {
        title: "Measures & Calculated Columns",
        details:
          "Calculated Columns, Implicit Measures, Explicit Measures, Measure Creation, Measure Tables, Dynamic Measures and Context-Based Calculations.",
      },
      {
        title: "Advanced Calculated Tables",
        details:
          "Creating Calculated Tables, Summary Tables, Calendar Tables, Date Tables, Lookup Tables and DAX-Based Table Calculations.",
      },
      {
        title: "Filter Context & Row Context",
        details:
          "Understanding Row Context, Filter Context, Context Transition, Evaluation Context, Relationship-Based Filtering and Advanced DAX Evaluation.",
      },
      {
        title: "Advanced Pivot Tables",
        details:
          "Creating Pivot Tables from Data Models, Multiple Table Analysis, Multiple Sheet Data Consolidation, Classic Pivot Layout, Advanced Grouping and Custom Calculations.",
      },
      {
        title: "Advanced Pivot Reporting",
        details:
          "Calculated Measures, Percentage of Total, Running Totals, Ranking, Year-to-Date Analysis, Month-to-Date Analysis and Dynamic Business Reporting.",
      },
      {
        title: "KPI & Performance Analysis",
        details:
          "Creating KPIs, Target vs Achievement, Status Indicators, Revenue KPIs, Profitability Analysis, Growth Percentage and Business Performance Metrics.",
      },
      {
        title: "Data Refresh & Management",
        details:
          "Managing Data Connections, Refreshing Data Models, Managing Linked Tables, External Data Refresh, Model Maintenance and Data Source Management.",
      },
      {
        title: "Advanced Business Intelligence",
        details:
          "Multi-Table Data Analysis, Large Dataset Handling, Relationship-Based Reporting, Financial Analysis, Sales Analysis, Inventory Analysis, Budget Analysis and Advanced MIS Reporting.",
      },
    ],
  },
  {
    id: "data-modeling",
    name: "Data Modeling",
    shortLabel: "Modeling",
    category: "Schema & Architecture",
    subtitle: "Star Schema Design, Cardinality Mapping & Lookup Architecture",
    level: 90,
    iconKey: "modeling",
    brief:
      "Designing clean relational schemas that keep Power BI, Power Pivot, and SQL dashboards fast, accurate, and easy to scale.",
    capabilities: [
      "Structure clean Fact and Dimension tables following Star Schema best practices",
      "Configure proper one-to-many cardinality and single-direction filter propagation",
      "Build dedicated Calendar/Date dimension tables for accurate period comparisons",
    ],
    tools: ["Star Schema", "Fact & Dim Tables", "Cardinality", "Date Tables"],
    expertiseGroups: [
      {
        title: "Data Model Creation",
        details:
          "Creating Data Models from Multiple Excel Tables, Worksheets, Workbooks and External Data Sources, Combining Multiple Tables into a Single Data Model.",
      },
      {
        title: "Table Relationships",
        details:
          "Creating One-to-One, One-to-Many and Many-to-Many Relationships, Active & Inactive Relationships, Automatic Relationship Detection and Relationship Management.",
      },
      {
        title: "Primary Key & Foreign Key",
        details:
          "Creating Unique Identifiers, Managing Primary Keys and Foreign Keys, Handling Duplicate Keys and Connecting Multiple Tables Through Common Fields.",
      },
      {
        title: "Database Schema Design",
        details:
          "Star Schema, Snowflake Schema, Fact Tables, Dimension Tables, Lookup Tables, Bridge Tables and Relational Database Structure.",
      },
      {
        title: "Advanced Relationship Management",
        details:
          "Cross-Filtering, Bidirectional Filtering, Multiple Date Relationships, Role-Playing Dimensions, Inactive Relationships and Resolving Ambiguous Relationships.",
      },
      {
        title: "Data Model Management",
        details:
          "Adding and Removing Tables, Managing Table Connections, Renaming Tables and Columns, Hiding Unnecessary Columns, Managing Data Types and Creating Hierarchies.",
      },
      {
        title: "Data Model Optimization",
        details:
          "Removing Unnecessary Columns, Managing High-Cardinality Columns, Optimizing Data Types, Reducing Model Size, Improving Performance and Efficient Data Storage.",
      },
      {
        title: "Calendar & Date Modeling",
        details:
          "Creating Calendar Tables, Date Tables, Fiscal Year Calendars, Financial Quarters, Month & Year Hierarchies, Mark as Date Table and Multiple Date Relationships.",
      },
      {
        title: "Advanced DAX-Based Modeling",
        details:
          "Calculated Columns, Calculated Tables, Explicit Measures, Implicit Measures, RELATED, RELATEDTABLE, LOOKUPVALUE, USERELATIONSHIP and Relationship-Based Calculations.",
      },
      {
        title: "Data Model-Based Analysis",
        details:
          "Multi-Table Data Analysis, Cross-Table Calculations, Dynamic Measures, KPI Calculations, Sales Analysis, Financial Analysis, Inventory Analysis and Business Performance Reporting.",
      },
      {
        title: "Data Model-Based Pivot Reporting",
        details:
          "Creating Pivot Tables from Data Models, Multiple Table-Based Pivot Reports, Consolidated Reporting, Dynamic Business Analysis and Advanced Data Summarization.",
      },
    ],
  },
  {
    id: "postgresql",
    name: "PostgreSQL",
    shortLabel: "PostgreSQL",
    category: "Relational Databases & SQL",
    subtitle: "Complex Joins, Window Functions, Aggregations & Live BI Connectivity",
    level: 88,
    iconKey: "sql",
    brief:
      "Querying, maintaining, and connecting relational PostgreSQL databases directly to Power BI for real-time assessment and cohort analytics.",
    capabilities: [
      "Write analytical SQL using SELECT, GROUP BY, ORDER BY, HAVING, and multi-table JOINs",
      "Apply Window Functions (RANK, PARTITION BY) for cohort ranking and trend scoring",
      "Maintain tables with ALTER, UPDATE, DELETE and connect live schemas to Power BI",
    ],
    tools: ["JOINs", "Window Functions", "GROUP BY", "Schema DDL/DML", "Power BI Sync"],
    expertiseGroups: [
      {
        title: "Database Creation & Management",
        details:
          "Creating Databases Using SQL Commands and Inbuilt Methods, Database Management, Database Renaming, Database Selection and Managing Multiple Databases.",
      },
      {
        title: "Data Import & Export",
        details:
          "Importing CSV Files Using Inbuilt Import Methods and SQL Commands, Importing Text Files, Exporting Query Results, CSV Data Import Using COPY Command and Managing External Data Files.",
      },
      {
        title: "Table Creation & Management",
        details:
          "Creating Tables Using CREATE TABLE Command and Inbuilt Methods, Defining Columns, Assigning Data Types, Creating Single & Multiple Tables and Managing Table Structures.",
      },
      {
        title: "Constraints Management",
        details:
          "Applying PRIMARY KEY, FOREIGN KEY, UNIQUE, NOT NULL, CHECK, DEFAULT and EXCLUSION Constraints, Adding Single & Multiple Constraints and Managing Constraint Restrictions.",
      },
      {
        title: "Data Insertion (INSERT Command)",
        details:
          "Inserting Single & Multiple Records, Direct Data Insertion, INSERT INTO SELECT, Inserting Data Using Multiple Queries, Inserting Data with Default Values and Returning Inserted Records.",
      },
      {
        title: "Data Retrieval (SELECT Command)",
        details:
          "SELECT All Columns, Selecting Specific Columns, Adding Calculated Columns, Column Aliases, DISTINCT, WHERE, ORDER BY, GROUP BY, HAVING, LIMIT, OFFSET, TOP-N Analysis, BETWEEN, IN, LIKE, ILIKE, IS NULL and IS NOT NULL.",
      },
      {
        title: "Advanced SELECT Operations",
        details:
          "Aggregate Functions, String Functions, Date & Time Functions, Mathematical Functions, Logical Conditions, CASE WHEN Statements, Subqueries, Multiple SELECT Queries, Common Table Expressions (CTEs) and UNION, UNION ALL, INTERSECT & EXCEPT.",
      },
      {
        title: "Joins & Multiple Table Operations",
        details:
          "INNER JOIN, LEFT JOIN, RIGHT JOIN, FULL OUTER JOIN, CROSS JOIN, SELF JOIN, LEFT ANTI JOIN, RIGHT ANTI JOIN, Multiple Table Joins and Joining Tables Using Multiple Conditions.",
      },
      {
        title: "ALTER TABLE Command",
        details:
          "Adding Single & Multiple Columns, Modifying Column Data Types, Renaming Columns, Adding Single & Multiple Constraints, Dropping Columns, Dropping Constraints, Setting Default Values, Removing Default Values, Renaming Tables and Managing Multiple Table Structures.",
      },
      {
        title: "UPDATE Command",
        details:
          "Updating Single & Multiple Columns Using SET, Updating Records with WHERE Conditions, Conditional Updates, Updating Data Using CASE WHEN, Updating Records Through Subqueries, UPDATE with FROM, Formula-Based Updates and RETURNING Updated Records.",
      },
      {
        title: "DELETE & TRUNCATE Commands",
        details:
          "Deleting Selected Records Using WHERE Conditions, Deleting Multiple Records, Conditional Deletion, DELETE Using Subqueries, TRUNCATE Table and Managing Table Data.",
      },
      {
        title: "Conditional Statements & Logical Operations",
        details:
          "IF-ELSE Using PL/pgSQL, CASE WHEN Statements, Nested Conditions, AND, OR, NOT, IN, BETWEEN, LIKE, ILIKE and Conditional Data Processing.",
      },
      {
        title: "SQL Functions & Calculations",
        details:
          "COUNT, SUM, AVG, MIN, MAX, ROUND, LENGTH, UPPER, LOWER, CONCAT, SUBSTRING, REPLACE, COALESCE, NULLIF, CAST, EXTRACT and Date & Time Calculations.",
      },
      {
        title: "Sorting, Grouping & Data Analysis",
        details:
          "Multi-Column ORDER BY, GROUP BY Multiple Columns, HAVING Conditions, Aggregate-Based Filtering, Top 5 & Top 10 Records, Ranking and Summary-Based Data Analysis.",
      },
      {
        title: "Query Execution & Management",
        details:
          "Executing Single & Multiple SQL Queries, Running Multiple Commands, Query Filtering, Query Formatting, Error Handling Basics, Transaction Management Using COMMIT and ROLLBACK, and Managing SQL Scripts.",
      },
    ],
  },
  {
    id: "data-cleaning",
    name: "Data Cleaning, Auditing & Validation",
    shortLabel: "Auditing",
    category: "Data Quality & Integrity",
    subtitle: "Discrepancy Audits, Deduplication & Portal Integrity Checks",
    level: 85,
    iconKey: "cleaning",
    brief:
      "Rigorous data hygiene and discrepancy resolution across partner centres to ensure 99% reporting accuracy before stakeholder sign-off.",
    capabilities: [
      "Audit large assessment and certification logs across 10+ tie-up partner centres",
      "Remove duplicates, standardize formats, and flag missing or mismatched records early",
      "Maintain zero-delay validation workflows for weekly expenses and portal uploads",
    ],
    tools: ["Discrepancy Audits", "Deduplication", "Validation Rules", "Data Hygiene"],
  },
  {
    id: "ai-workflows",
    name: "AI Workflows & Automation",
    shortLabel: "AI Tools",
    category: "Applied GenAI Productivity",
    subtitle: "ChatGPT, Claude, Gemini & Copilot 365 Analytics Productivity",
    level: 90,
    iconKey: "ai",
    brief:
      "Embedding GenAI assistants into daily Excel, SQL, and communication workflows to accelerate formula building, cleaning, and reporting.",
    capabilities: [
      "Accelerate complex Excel formulas, SQL query debugging, and data summaries with AI",
      "Draft structured stakeholder emails, placement briefs, and impact case studies faster",
      "Train multi-batch learners on practical AI-assisted analytics productivity",
    ],
    tools: ["ChatGPT", "Claude AI", "Gemini", "Copilot 365", "Prompt Workflows"],
  },
  {
    id: "python",
    name: "Python",
    shortLabel: "Python",
    category: "Programming & Scripting",
    subtitle: "Core Scripting, Functions, Loops & File Workflow Automation",
    level: 50,
    iconKey: "python",
    brief:
      "Foundational Python scripting to automate repetitive CSV/Excel file operations, validation routines, and structured analytical tasks.",
    capabilities: [
      "Apply core data structures (lists, dictionaries, sets), loops, and reusable functions",
      "Automate repetitive tabular file checks and basic data transformation workflows",
      "Demonstrate practical Python logic in Data Analytics training sessions",
    ],
    tools: ["Core Syntax", "Functions & Loops", "File Automation", "CSV/Excel Scripts"],
  },
  {
    id: "pandas",
    name: "Pandas & NumPy",
    shortLabel: "Pandas",
    category: "DataFrames & Numerical Analysis",
    subtitle: "Tabular DataFrames, Filtering, Grouping & Summary Profiling",
    level: 55,
    iconKey: "pandas",
    brief:
      "Using Pandas DataFrames and NumPy arrays for structured dataset inspection, cleaning, multi-table merges, and summary aggregations.",
    capabilities: [
      "Load, filter, sort, and inspect multi-column CSV and Excel datasets via DataFrames",
      "Run GroupBy aggregations, pivot summaries, and merge/concat joins cleanly",
      "Handle missing values, data types, and fast numerical calculations with NumPy",
    ],
    tools: ["DataFrames", "GroupBy", "Merge & Concat", "NumPy Arrays", "Null Handling"],
  },
];

export const projects: ProjectItem[] = [
  {
    id: "placement-rate-pbix",
    title: "Executive Sales Dashboard",
    kind: "Power BI",
    desc: "Executive Power BI sales dashboard summarizing revenue, profit margins, category mix, and regional performance trends for quick leadership decision-making.",
    tags: ["Power BI", "DAX", "Power Query", "Sales Analytics"],
    metric: "Executive sales & margin KPIs",
    period: "2026",
    client: "Executive Leadership & Sales",
    problem:
      "Leadership needed a single consolidated executive view of revenue, profitability, top-performing segments, and period-over-period sales growth.",
    approach:
      "Built a clean Power BI data model using Power Query transformations and dynamic DAX measures with interactive slicers for instant executive drill-downs.",
    impact: [
      "Unified revenue, profit, and order volume KPIs in an executive summary view",
      "Highlighted category, product, and regional sales performance side by side",
      "Enabled fast interactive filtering across time periods and business segments",
    ],
    snippetLabel: "DAX Measure",
    snippetCode: `Profit Margin % :=
DIVIDE(
  SUM(Sales[Profit]),
  SUM(Sales[Revenue]),
  0
)`,
  },
  {
    id: "automated-mis-suite",
    title: "Sales Dashboard",
    kind: "Excel",
    desc: "Interactive multi-chart Excel Sales Dashboard featuring dynamic category slicers (Electronics, Furniture, Home & Kitchen, Stationery), KPI cards, regional & channel trends, and theme switching.",
    tags: ["Advanced Excel", "Interactive Slicers", "KPI Cards", "Sales Analytics"],
    metric: "1,883K Total Sales & 635K Profit tracked",
    period: "2025",
    client: "Retail & Omnichannel Sales",
    problem:
      "Regional managers and sales leads needed instant visibility across product categories, sales channels, and profit margins without rebuilding pivot tables manually.",
    approach:
      "Built a fully interactive Excel Sales Dashboard with dynamic category slicers, KPI summary cards, quarterly funnel, channel trend line, radar monthly split, and city-wise performance charts.",
    impact: [
      "Electronics KPIs: 396K Total Sales, 257K Cost & 139K Profit across 213 units sold",
      "Top Performers: Delhi leads cities (97K) & Distributor leads channels (122K)",
      "Peak Periods: Qtr3 hits highest profit (61K) & North region leads at 131.2K",
    ],
    snippetLabel: "Excel 365 Dynamic Formula",
    snippetCode: `=LET(
  activeCategory, FILTER(Sales[Profit], Sales[Product_Category]=C4),
  IFERROR(SUM(activeCategory), 0)
)`,
    image: "/assets/aistudio/Sales_Dashboard_Report.png",
    imageLabel: "Sales Dashboard Report",
    video: "/assets/aistudio/Sales_Dashboard_Report.mp4",
    videoLabel: "Sales Dashboard Report",
  },
  {
    id: "postgresql-student-db",
    title: "Food Delivery Dashboard",
    kind: "Excel",
    desc: "Interactive multi-chart Excel Food Delivery Dashboard analyzing order volume, revenue trends, cuisine & restaurant performance, payment mix, and delivery KPIs.",
    tags: ["Advanced Excel", "Pivot Tables", "Interactive Slicers", "Food Delivery Analytics"],
    metric: "Orders, revenue & delivery KPIs",
    period: "2025",
    client: "Food Delivery & Operations",
    problem:
      "Operations and restaurant teams needed a consolidated view of order volume, revenue, delivery efficiency, and top cuisines without manually rebuilding pivot summaries.",
    approach:
      "Built an interactive Excel Food Delivery Dashboard backed by cleaned order data, structured Pivot Tables, dynamic charts, KPI summary cards, and interactive slicers.",
    impact: [
      "Unified order volume, total revenue, average order value, and delivery KPIs in one executive view",
      "Highlighted top-performing cuisines, restaurants, payment modes, and city-wise order trends",
      "Enabled fast interactive filtering across time periods, categories, and delivery status via slicers",
    ],
    snippetLabel: "Excel 365 Delivery KPI Formula",
    snippetCode: `=AVERAGEIFS(
  Orders[Order_Value],
  Orders[Delivery_Status], "Delivered"
)`,
    imageLabel: "Food Delivery Dashboard Report",
  },
];

export const experience: ExperienceItem[] = [
  {
    role: "Data Analyst and AI Trainer",
    org: "ETASHA Society",
    period: "July 2026 — Present",
    location: "Gurugram",
    points: [
      "Deliver structured training in Advanced Excel (all major functions), Power Query, and Power Pivot, covering MIS reporting, dashboard creation, and AI-assisted workflows.",
      "Train learners in Power BI report development, multi-sheet dashboards, data cleaning, data modelling, error handling, and integration of multiple data sources.",
      "Teach SQL using PostgreSQL (ALTER, DELETE, SELECT, GROUP BY, ORDER BY, and window functions) and demonstrate live database connectivity with Power BI dashboards.",
      "Introduce Python and Pandas for structured data analysis, transformation, and automated data handling.",
      "Manage the end-to-end enrollment process, including student document verification, collection, batch formation, and coordination across multiple batches.",
      "Conduct soft skills development sessions, interview preparation, and ATS-friendly resume building to strengthen student employability.",
      "Lead placement coordination with partner companies: liaise with HR recruiters via email and calls, align on hiring requirements, and visit company sites for placement drives.",
      "Support routine NGO program operations while maintaining weekly student tracking reports, monthly centre budgets, placement sheets, and attendance records.",
    ],
  },
  {
    role: "Data Analytics Trainer",
    org: "Anudip Foundation (NGO – Digital Skilling & Livelihood)",
    period: "Sep 2023 — July 2026",
    location: "Delhi",
    points: [
      "Delivered hands-on training in Advanced Excel (formulas, pivot tables, data cleaning, Excel Macros automation, Power Query, and Power Pivot series).",
      "Trained learners to build multi-sheet, dynamic interactive dashboards in Excel and Power BI (data modelling, DAX basics, and multi-source reporting views).",
      "Integrated AI tools (ChatGPT, Claude AI, and productivity workflows) into Excel to accelerate data analysis, formula generation, and dashboard creation.",
      "Provided PostgreSQL training covering analytical queries, joins, data manipulation, and real-world relational database scenarios.",
      "Created and managed MIS reports and dashboards tracking student attendance, course progression, and placement outcomes across multiple cohorts.",
      "Analyzed training data to identify skill gaps and optimize curriculum delivery, driving measurable improvements in student placement rates.",
      "Conducted mock interviews, technical prep, career counselling, and coordinated with HR and centre operations teams to streamline employer alignment.",
      "Produced donor impact reports, success stories, case study documentation, newsletters, and leadership presentations across online and offline batches.",
      "Participated in student mobilization, built college connections, and tracked brand visibility campaigns at universities using structured data collection.",
    ],
  },
  {
    role: "Assessment Executive",
    org: "NIIT Foundation (NGO – Education & Skilling)",
    period: "Dec 2022 — Sep 2023",
    location: "Delhi",
    points: [
      "Prepared, cleaned, and organized large datasets for impact evaluation, ensuring accuracy, completeness, and consistency for downstream analysis.",
      "Developed detailed assessment reports with actionable insights shared with the impact assessment team and 10+ tie-up partner centres.",
      "Compiled and documented certification results while coordinating directly with partners to resolve data discrepancies with zero-delay reporting.",
      "Maintained structured weekly expense records and uploaded verified operational data to the organizational portal, upholding high data integrity standards.",
    ],
  },
];

export const certifications: CertificationItem[] = [
  {
    title: "IBM SkillsBuild Data Analytics Certificate",
    issuer: "IBM SkillsBuild",
    year: "Dec 09, 2026",
    credentialId: "54078a8e-62b8-4345-8bfc-ce529188bf30",
    recipient: "Vishal Kumar",
    image: "/assets/certificates/ibm_data_analyst.jpg",
    link: "https://drive.google.com/file/d/13a7EJIJWRAXv5_ZQDwQOhdo99Mtxw29p/view?usp=sharing",
    skills: ["Data Analytics", "Visualization", "Insights"],
    learnings: [
      "Mastered the end-to-end data analytics workflow from raw collection to executive insights.",
      "Applied data cleaning, exploratory profiling, and KPI framing on real datasets.",
      "Built clear visual narratives to guide operational and program decision-making.",
    ],
  },
  {
    title: "Data Analytics Essentials",
    issuer: "Cisco Networking Academy",
    year: "19 Nov 2026",
    credentialId: "9318d3d5-231d-4ce8-862b-df7d742ebeb7",
    recipient: "Vishal Kumar",
    image: "/assets/certificates/cisco_data_analytics.png",
    link: "https://drive.google.com/file/d/1bH3GMk28HrrY_-_v5nrhQK2m4weyCsTJ/view?usp=sharing",
    skills: ["Excel", "SQL", "Tableau & Storytelling"],
    learnings: [
      "Learned structured data gathering, transformation, and validation using Excel and SQL.",
      "Practiced relational querying and summarizing large multi-table operational records.",
      "Created descriptive charts and BI storytelling decks for stakeholder clarity.",
    ],
  },
  {
    title: "Power BI Mastery Micro Course (ISO 9001)",
    issuer: "Skill Course (Satish Dhawale)",
    year: "31 Mar 2026",
    credentialId: "SC-0FC1166F9C",
    recipient: "Vishal Kumar",
    image: "/assets/certificates/skillcourse_powerbi.png",
    link: "https://drive.google.com/file/d/1VggANaV3tG7_7W-eBMlUYf3racJXBDmi/view?usp=sharing",
    skills: ["Power BI", "DAX", "Dashboards"],
    learnings: [
      "Built multi-sheet Power BI data models and automated Power Query transformations.",
      "Wrote dynamic DAX measures for KPI tracking, ratios, and time-period comparisons.",
      "Designed interactive executive dashboards with slicers, drill-downs, and clean formatting.",
    ],
  },
  {
    title: "30-Days PostgreSQL Micro Course (ISO 9001)",
    issuer: "Skill Course (Learn More Pro)",
    year: "15 Apr 2026",
    credentialId: "SQ21T01",
    recipient: "Vishal Kumar",
    image: "/assets/certificates/skillcourse_postgresql.jpg",
    link: "https://drive.google.com/file/d/1HowXZ74LPW9VlTOfAHiJyHw14heDsgpf/view?usp=sharing",
    skills: ["PostgreSQL", "Queries", "Joins"],
    learnings: [
      "Executed SQL queries using SELECT, GROUP BY, ORDER BY, ALTER, DELETE, and JOINs.",
      "Applied window functions for cohort ranking, running totals, and trend checks.",
      "Connected PostgreSQL databases directly with Power BI for live reporting views.",
    ],
  },
  {
    title: "Data Visualisation & Power BI for Beginners",
    issuer: "Simplilearn & Microsoft SkillUP",
    year: "02 May 2026",
    credentialId: "10178667",
    recipient: "Vishal Kumar",
    image: "/assets/certificates/simplilearn_powerbi.jpg",
    link: "https://drive.google.com/file/d/1JW--8KfZYYOdnLs6tMZBzah7o_hMwj1H/view?usp=sharing",
    skills: ["Power BI", "Data Visualization"],
    learnings: [
      "Learned core Power BI Desktop ingestion, relationship mapping, and report publishing.",
      "Selected optimal visual encodings for trend, composition, and variance analysis.",
      "Translated multi-source operational tables into clear, decision-ready BI reports.",
    ],
  },
  {
    title: "30 Days AI Tools Accelerator (ISO 9001)",
    issuer: "Skill Course (Satish Dhawale)",
    year: "13 Nov 2026",
    credentialId: "SC-VJV4045Z8K",
    recipient: "Vishal Kumar",
    image: "/assets/certificates/skillcourse_genai.png",
    link: "https://drive.google.com/file/d/1Tk9eU6-LQASdoPxPAoc5Mc_B51NXijg5/view?usp=sharing",
    skills: ["GenAI Tools", "Workflow Automation"],
    learnings: [
      "Integrated ChatGPT, Claude, Gemini, and Copilot 365 into Excel and MIS workflows.",
      "Automated complex spreadsheet formula generation, data cleaning, and email drafting.",
      "Built repeatable AI prompt pipelines for faster reporting and content creation.",
    ],
  },
  {
    title: "AI - Data Engineering Analyst",
    issuer: "Skill India & NSDC (NASSCOM)",
    year: "27 Sep 2026",
    credentialId: "NSDC-NASSCOM-2026",
    recipient: "Vishal Kumar",
    image: "/assets/certificates/nsdc_ai_data_eng.jpg",
    link: "https://drive.google.com/file/d/1gUJ54nlqohHlIne0s0iRFagL18vMmbcj/view?usp=sharing",
    skills: ["AI Data Engineering", "NSDC Approved"],
    learnings: [
      "Learned structured data engineering principles for AI-ready analytical datasets.",
      "Practiced schema hygiene, validation checks, and pipeline readiness standards.",
      "Aligned reporting workflows with NASSCOM & NSDC industry data practices.",
    ],
  },
  {
    title: "Mastering Power BI: Data Analysis & Dashboard Creation",
    issuer: "Skill India & NSDC (PHN Technology)",
    year: "27 Sep 2026",
    credentialId: "NSDC-PHN-2026",
    recipient: "Vishal Kumar",
    image: "/assets/certificates/nsdc_mastering_powerbi.jpg",
    link: "https://drive.google.com/file/d/1VuEyUWlDO7lzpvmTvr_pgO7e4n37odgM/view?usp=sharing",
    skills: ["Power BI", "Dashboard Creation", "NSDC"],
    learnings: [
      "Structured multi-sheet datasets into clean, high-performance Power BI scorecards.",
      "Configured interactive filters, KPI cards, and cross-visual drill-through actions.",
      "Delivered clear performance tracking dashboards for skilling and business reviews.",
    ],
  },
  {
    title: "30 Days Python Micro Course & Advance Python",
    issuer: "Skill Course & Simplilearn",
    year: "19 May 2026",
    credentialId: "SC-PY-2026",
    recipient: "Vishal Kumar",
    image: "/assets/certificates/python_simplilearn.png",
    link: "https://drive.google.com/file/d/1z2TxFm5de9aR44JK-GLPVAXvnmBg2xLd/view?usp=sharing",
    skills: ["Python", "Pandas", "NumPy"],
    learnings: [
      "Built Python scripts using core data structures, functions, and automated loops.",
      "Used Pandas and NumPy for dataset cleaning, merging, grouping, and summary stats.",
      "Automated repetitive tabular file processing and validation workflows.",
    ],
  },
  {
    title: "Basic + Advance IT Course (6 Months)",
    issuer: "Aaradhaya NGO & Tata Power",
    year: "Certified",
    credentialId: "TATA-IT",
    recipient: "Vishal Kumar",
    skills: ["IT Fundamentals", "Office Productivity"],
    learnings: [
      "Completed 6 months of comprehensive IT & MS Office productivity training.",
    ],
  },
  {
    title: "Electrician Engineering (2-Year Diploma)",
    issuer: "Pusa ITI, Delhi",
    year: "Diploma",
    credentialId: "PUSA-ITI",
    recipient: "Vishal Kumar",
    skills: ["Technical Diploma"],
    learnings: [
      "Completed 2-year technical engineering diploma at Pusa ITI, Delhi.",
    ],
  },
];

export const education: EducationItem[] = [
  {
    degree: "Post Graduation (MA)",
    school: "IGNOU, Delhi",
    year: "2024",
    score: "55%",
    focus: "Post Graduate Arts & Humanities",
  },
  {
    degree: "Graduation (BA)",
    school: "IGNOU, Delhi",
    year: "2021",
    score: "1st Div",
    focus: "Bachelor of Arts — 61.16% (First Division)",
    marksheetImage: "/assets/aistudio/Portfolio_Graduation_Marksheet_cccac630.jpg",
  },
  {
    degree: "Electrician Engineering (2-Year Diploma)",
    school: "Pusa ITI, Delhi",
    year: "Technical Diploma",
    score: "Certified",
    focus: "Vocational & Technical Engineering Training",
  },
  {
    degree: "Intermediate (Class 12)",
    school: "CBSE Board",
    year: "2017",
    score: "80%",
    focus: "Senior School Certificate Examination · Arts & Humanities",
    marksheetImage: "/assets/aistudio/Portfolio_12th_Marksheet_90fc0057.jpg",
  },
  {
    degree: "Matriculation (Class 10)",
    school: "CBSE Board",
    year: "2015",
    score: "75%",
    focus: "Secondary School Examination · 7.8 CGPA",
    marksheetImage: "/assets/aistudio/Portfolio_10th_Marksheet_53a73da4.jpg",
  },
];
