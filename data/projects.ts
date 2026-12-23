export interface ProjectData {
  slug: string;
  title: string;
  /** Short label shown above the title */
  context?: string;
  /** Headline number shown on the film frame (counts up when visible) */
  metric?: { value: number; decimals?: number; prefix?: string; suffix?: string; label: string };
  /** Frame artwork style and the colour it develops into */
  art?: 'cohort' | 'ensemble' | 'gauge' | 'pipeline' | 'schema' | 'trend' | 'route' | 'arrondissements';
  tint?: string;
  description: string;
  overview: string;
  problem: string;
  objective: string;
  input: string;
  stack: string[];
  techStack: string[];
  workflow: string[];
  results: string;
  highlights: string[];
  screenshots: { title: string; description: string }[];
  challenges: string;
  learnings: string[];
  impact: string;
  links: {
    label: string;
    href: string;
    variant?: 'default' | 'secondary' | 'ghost';
  }[];
}

export const projectsData: ProjectData[] = [
  {
    slug: 'paris-velib-operations-intelligence',
    metric: { value: 6.7, decimals: 1, suffix: 'M+', label: 'live station records collected' },
    art: 'route',
    tint: '#a3e635',
    title: 'Paris Vélib’ Operations Intelligence',
    context: 'Live data · Forecasting · Optimisation',
    description:
      'Which Vélib’ stations will run empty or full in the next 2 hours, and where should the trucks go first? A live pipeline, LightGBM forecasts and OR-Tools routing, deployed as a Streamlit app.',
    overview:
      'An end-to-end system built on live open data. It has collected the state of about 1,500 Vélib’ stations every 15 minutes since 5 November 2026, together with Paris weather. DuckDB SQL turns the snapshots into analysis tables, LightGBM forecasts bikes and the risk of running empty or full, and Google OR-Tools plans the rebalancing trucks. The results are served in a live Streamlit app.',
    problem:
      'At rush hour, residential stations run out of bikes while business-district stations fill up, so riders cannot take or return a bike. The operator has few trucks, so the order of visits matters.',
    objective:
      'Predict which stations will have a problem soon, then turn that forecast into a truck plan and measure how much it helps compared with simpler strategies.',
    input:
      'Vélib’ Métropole GBFS open data (station status every 15 minutes), Open-Meteo weather, and French public and school holidays. Vélib’ publishes station counts, not trips, so demand is inferred from changes in counts.',
    stack: ['Python', 'SQL', 'LightGBM', 'OR-Tools'],
    techStack: ['Python', 'pandas', 'DuckDB', 'SQL', 'Parquet', 'LightGBM', 'SHAP', 'OR-Tools', 'Streamlit', 'pydeck', 'GitHub Actions', 'Docker', 'Pytest'],
    workflow: [
      'Collect: a GitHub Actions job saves a validated snapshot of every station each 15 minutes and restarts itself',
      'Transform: DuckDB SQL models build hourly, reliability, area, weather and data-quality tables',
      'Forecast: LightGBM predicts bikes at +1h and +2h, and the probability of running empty or full within 2 hours',
      'Explain: SHAP shows what drives each forecast',
      'Optimise: OR-Tools plans truck routes with capacity, shift length and optional stops',
      'Serve: Streamlit app with a live risk map, station forecasts and the truck plan'
    ],
    results:
      'On a one-week time-based test, LightGBM predicts bikes 2 hours ahead with an average error of 2.1 bikes, 18% better than assuming nothing changes. In a backtest on 32 weekday slots, forecast-based truck routes prevented about 66% more empty or full station-hours than visiting the same at-risk stations in random order.',
    highlights: [
      '49 days of data at 97% average coverage (as of 23 December 2026)',
      'Empty-station alerts: 76% precision, against 50% for a simple “2 bikes or fewer” rule, with lower recall (58% against 77%)',
      'The worst 20 of about 1,500 stations cause 9.6% of all empty-station hours',
      'Weekday daytime activity is 8% lower when it rains',
      'Nightly rebuild, weekly retraining, automated tests and CI'
    ],
    impact:
      'Shows the full path from raw live data to an operational decision: not only which stations are at risk, but which ones a small truck fleet should visit first and what that is expected to prevent.',
    screenshots: [],
    challenges:
      'Collecting reliably every 15 minutes on free infrastructure, and staying honest about the optimiser. With only 3 trucks, a simple greedy rule did as well as OR-Tools (29% against 28% of problem-hours prevented), so the gain comes from ranking stops by forecast risk, not from the solver. The truck model is also simplified: straight-line distances and one assumed depot.',
    learnings: [
      'A strong simple baseline shows where the value really comes from',
      'Time-based splits are essential when the model will be used on the future',
      'Precision and recall need to be read together before trusting an alert',
      'A live pipeline needs data-quality checks as much as it needs a model'
    ],
    links: [
      { label: 'Live demo', href: 'https://velib-ops-thiru.streamlit.app/', variant: 'default' },
      { label: 'GitHub', href: 'https://github.com/thirurishi/paris-velib-operations-intelligence', variant: 'ghost' }
    ]
  },

  {
    slug: 'paris-real-estate-intelligence',
    metric: { value: 140425, label: 'apartment sales analysed' },
    art: 'arrondissements',
    tint: '#fb923c',
    title: 'Paris Real Estate Intelligence',
    context: 'Geospatial analytics · Price model',
    description:
      'What drives apartment prices in Paris? Five years of official sales data cleaned in SQL, mapped by arrondissement, modelled with XGBoost and SHAP, and presented in a Power BI dashboard.',
    overview:
      'An analysis of 140,425 apartment sales in Paris from 2021 to 2025, based on the French DVF open data. I cleaned the data step by step in DuckDB SQL, answered eight business questions, added distance to the metro and to the city centre, trained a price model explained with SHAP, and built a four-page Power BI dashboard on a star schema.',
    problem:
      'Raw DVF data is easy to misread: one sale can cover several rows (flat, cellar, parking) with the full price repeated on each. Without careful cleaning, any price per m² is wrong.',
    objective:
      'Explain what drives prices, show how each arrondissement has moved since 2021, and compare actual prices with what a model predicts.',
    input:
      'DVF géolocalisées (DGFiP / Etalab), Paris, 2021–2025: 207,365 sales reduced to 140,425 clean apartment sales. Arrondissement boundaries from opendata.paris.fr and stations from Île-de-France Mobilités.',
    stack: ['SQL', 'Python', 'XGBoost', 'Power BI'],
    techStack: ['DuckDB', 'SQL', 'Python', 'pandas', 'GeoPandas', 'scikit-learn', 'XGBoost', 'SHAP', 'Folium', 'Power BI', 'DAX'],
    workflow: [
      'Cleaning funnel in DuckDB SQL, one rule at a time, with the number of sales removed at each step',
      'Seven business questions in SQL using window functions, rolling medians and PIVOT',
      'Geospatial features: distance to the nearest station and to the centre, in Lambert-93',
      'Four models compared, trained on 2021–2024 and tested on 2025 sales',
      'SHAP to explain location, size and metro effects',
      'Power BI dashboard: star schema, DAX time intelligence and a custom arrondissement map'
    ],
    results:
      'The median price fell 11% from 2021 to 2024 (10,897 to 9,659 €/m²), then rose 1.2% in 2025. XGBoost predicts 2025 prices with an average error of 1,592 €/m², 15% lower than using the arrondissement median.',
    highlights: [
      'All 20 arrondissements are below 2021 levels, from −1.8% (4th) to −13.6% (19th)',
      'Sales volume recovered 16% in 2025, after a 2024 low 26% below 2022',
      'Location moves the predicted price by about 19% on average, distance to the metro by only 0.5%',
      'Price per m² is U-shaped: 35–50 m² flats are the cheapest per m²',
      '74% of 2025 sales predicted within 20% of the real price'
    ],
    impact:
      'Turns a complex public dataset into a clear view of the Paris market: where prices fell most, where they held, and which factors matter to a buyer or an analyst.',
    screenshots: [],
    challenges:
      'Handling repeated prices and sales with several flats without losing too much data, and accepting the limits of the source. DVF does not record floor, condition, view or energy rating, which caps the model at an R² of 0.44.',
    learnings: [
      'A visible cleaning funnel makes every later number easier to trust',
      'A random split would leak future sales into the model, so time-based testing matters',
      'A null result, such as almost no metro effect, is still a useful finding',
      'Publishing only aggregates and blurred coordinates respects the people behind the data'
    ],
    links: [
      { label: 'GitHub', href: 'https://github.com/thirurishi/paris-real-estate-intelligence', variant: 'ghost' }
    ]
  },

  {
    slug: 'repeat-purchase-recovery',
    metric: { value: 93358, label: 'customers analysed' },
    art: 'cohort',
    tint: '#f59e0b',
    title: 'Repeat Purchase Recovery: E-Commerce Retention Analysis',
    context: 'Product analytics case study',
    description:
      'Why do only 3% of customers come back? A retention analysis of 93K Olist customers using a six-layer SQL pipeline, cohort analysis and scenario modelling, ending in three prioritised, testable retention plays.',
    overview:
      'An end-to-end product analytics case study on the Olist Brazilian E-Commerce dataset (Sep 2016 – Aug 2018). I built a six-layer SQLite pipeline of 20 analytical views, from cleaned base tables to customer-level marts and dashboard views, and validated it with 63 read-only checks. On top of it I analysed repeat purchasing, return timing, cohort retention, lifetime value and churn signals, then modelled the potential impact of three retention initiatives.',
    problem:
      'Only about 3% of customers placed a second order. Around 90,500 customers bought once and never returned, so growth depended almost entirely on acquiring new customers.',
    objective:
      'Answer three questions: when are customers most likely to return, which behavioural and operational signals are associated with repeat purchasing, and where should retention effort go for the biggest reach and value.',
    input:
      'Olist public e-commerce dataset (Kaggle): 7 of 9 source CSVs, delivered orders only, customers identified by customer_unique_id rather than the order-scoped customer_id.',
    stack: ['SQL', 'Python', 'Power BI'],
    techStack: ['SQLite', 'SQL', 'Python', 'pandas', 'NumPy', 'Matplotlib', 'Jupyter', 'Power BI'],
    workflow: [
      'Layer 1–2: cleaned base views and order-level aggregations',
      'Layer 3–4: customer-order fact table and order sequencing to identify first and repeat purchases',
      'Layer 5: customer-level marts for repeat status, retention cohorts, CLV, behavioural segments and churn signals',
      'Layer 6: dashboard-ready views feeding a Power BI report',
      'Validation: 63 read-only checks (V1–V63) to verify every layer',
      'Scenario analysis: sensitivity model for three retention initiatives under explicit assumptions'
    ],
    results:
      'Lifetime repeat rate 3.0% (2,801 repeat buyers out of 93,358 customers). Median time to second order: 29 days, with about half of repeat buyers returning within 30 days. Single-item first orders (90% of customers) repeat at 2.15% vs 5.38% for 6+ item baskets. Holiday-acquired cohorts retain at 1.55% vs 2.42% for mid-2017 cohorts. Repeat buyers spend 58% more over 90 days (R$253 vs R$161).',
    highlights: [
      '20-view SQL pipeline across 6 layers, validated by 63 checks',
      '93,358 customers and 96,478 delivered orders analysed',
      'Identified the first 30 days as the key intervention window',
      'Three prioritised retention plays: cross-sell, holiday re-engagement, delivery-delay recovery',
      'Combined scenario: ~928 additional repeat buyers, about +33% on the current base'
    ],
    impact:
      'Turned a 3% repeat rate into three prioritised, testable retention initiatives. The combined medium scenario suggests ~928 extra repeat buyers (+33%), presented as a directional estimate with stated assumptions rather than a forecast.',
    screenshots: [],
    challenges:
      'Handling right-censoring (recent customers have had less time to return) and keeping findings honest: the data shows associations, not causes, so recommendations are framed as experiments to run, with an A/B test design as the next step.',
    learnings: [
      'Choosing the right customer identifier changes every downstream metric',
      'Layered SQL views make a large pipeline easy to validate and debug',
      'Scenario models are most useful when their assumptions are stated openly',
      'Retention work should end in a testable plan, not just a dashboard'
    ],
    links: [
      { label: 'GitHub', href: 'https://github.com/thirurishi/repeat-purchase-recovery', variant: 'ghost' }
    ]
  },

  {
    slug: 'fake-news',
    metric: { value: 3, suffix: ' models', label: 'deep learning ensemble + RAG' },
    art: 'ensemble',
    tint: '#38bdf8',
    title: 'AI Fake News Detection Platform',
    context: 'NLP · RAG platform',
    description:
      'Full-stack NLP platform that classifies news claims with an LSTM, GRU and TextCNN ensemble, then explains the verdict using live web evidence and a RAG pipeline (FAISS, LangChain, Groq LLM).',
    overview:
      'A fact-checking platform trained on the LIAR dataset. Three deep learning models (LSTM, GRU, TextCNN) each give a probability and verdict, combined into an ensemble prediction. The system then scrapes the web for related content, scores evidence relevance with a BERT classifier, retrieves similar claims from a FAISS vector index, and asks an LLM to write two justifications: one from the dataset context and one from web evidence. Everything is served through a FastAPI backend with JWT authentication, stored in PostgreSQL, and shown in a Streamlit app, all running with Docker Compose.',
    problem:
      'A model that just says "fake" or "true" gives fact-checkers no reason to trust it. The challenge was to make predictions both accurate and explainable.',
    objective:
      'Combine ensemble deep learning with retrieval and web evidence so that every prediction comes with a readable justification and supporting sources.',
    input:
      'LIAR dataset (train/valid/test) of labelled political statements with metadata; user-entered claims at prediction time; web pages retrieved live for evidence.',
    stack: ['Python', 'NLP', 'RAG', 'FastAPI'],
    techStack: ['TensorFlow', 'PyTorch', 'Transformers', 'BERT', 'LangChain', 'FAISS', 'Groq', 'FastAPI', 'PostgreSQL', 'Streamlit', 'Docker'],
    workflow: [
      'Text preprocessing with NLTK; LSTM, GRU and TextCNN trained on the LIAR dataset',
      'Ensemble: each model returns a probability and verdict, combined into a final prediction',
      'Web evidence: BeautifulSoup scraping, LLM summarisation, BERT relevance scoring',
      'RAG: FAISS index of LIAR claims retrieves similar examples as context',
      'LLM (LangChain + Groq) writes two justifications, from dataset context and from web evidence',
      'FastAPI backend with JWT auth; PostgreSQL stores users, predictions, evidence and feedback',
      'Streamlit UI with quick-check and full-input modes, history and user feedback; Docker Compose setup'
    ],
    results:
      'A working end-to-end platform: every prediction shows per-model probabilities, the ensemble verdict, web evidence summaries and two LLM justifications, all stored for traceability.',
    highlights: [
      'Three-model deep learning ensemble (LSTM, GRU, TextCNN)',
      'RAG pipeline with FAISS retrieval and LLM-generated justifications',
      'Live web evidence with BERT relevance scoring',
      'JWT authentication, prediction history and user feedback loop',
      'One-command deployment with Docker Compose'
    ],
    impact:
      'Shows how misinformation detection can be explainable: users see not just a verdict, but the evidence and reasoning behind it, which is what fact-checkers and moderation teams need to trust a model.',
    screenshots: [],
    challenges:
      'Linking several independent parts (three models, a scraper, a vector index, an LLM and a database) into one reliable request flow, and keeping the response useful when web evidence is thin or off-topic.',
    learnings: [
      'Explainability matters as much as accuracy when outputs affect trust',
      'RAG grounds LLM output in real data instead of free generation',
      'Storing every intermediate result makes a complex pipeline debuggable',
      'Clear interfaces between components keep a multi-service system maintainable'
    ],
    links: [
    ]
  },

  {
    slug: 'ai-resume-job-match-analyzer',
    metric: { value: 5, prefix: '<', suffix: 's', label: 'per resume analysis' },
    art: 'gauge',
    tint: '#34d399',
    title: 'AI Resume & Job Match Analyzer',
    context: 'Deployed app',
    description:
      'NLP app that scores how well a resume matches a job description, finds missing skills and generates recruiter-style feedback, a cover letter and a LinkedIn message. Deployed on Streamlit Cloud.',
    overview:
      'A complete application with a clean, tested codebase: PDF resume parsing, skill extraction, TF-IDF semantic matching and an explainable weighted ATS score. It generates improvement feedback, ATS-friendly resume bullets, a cover letter and a LinkedIn outreach message, exports a report, and keeps analysis history in SQLite. Everything runs locally with no external API calls, so resumes stay private.',
    problem:
      'Candidates often cannot tell why their resume fails ATS screening. Comparing a resume against a job description by hand is slow and does not show clearly which skills are missing.',
    objective:
      'Give candidates an instant, explainable match score with concrete next steps and ready-to-use application material.',
    input:
      'A text-based PDF resume and a pasted job description.',
    stack: ['Python', 'NLP', 'Streamlit'],
    techStack: ['Python', 'Streamlit', 'FastAPI', 'Scikit-learn', 'TF-IDF', 'PyMuPDF', 'SQLite', 'Pytest'],
    workflow: [
      'PDF parsing with PyMuPDF and text cleaning',
      'Skill extraction: matched and missing skills between resume and job description',
      'Semantic similarity with TF-IDF and cosine similarity',
      'ATS score = 50% skill match + 30% semantic similarity + 20% resume completeness',
      'Feedback, resume bullets, cover letter and LinkedIn message generation',
      'SQLite history with delete support; downloadable report',
      'Unit tests with Pytest; deployed on Streamlit Cloud'
    ],
    results:
      'Analysis in under 5 seconds per resume, with a transparent 0–100 score and clear bands (strong, good, moderate, low match).',
    highlights: [
      'Explainable weighted ATS scoring formula',
      'Skill gap detection with matched and missing skills',
      'Cover letter and LinkedIn message generation',
      'Modular codebase with parser, scoring and generator layers',
      'Unit-tested with Pytest and deployed on Streamlit Cloud'
    ],
    impact:
      'Helps candidates see exactly why their resume does or does not match a role, and what to change, in seconds and without sending personal data to an external service.',
    screenshots: [],
    challenges:
      'Designing a score that is simple enough to explain to users but still meaningful, by combining keyword matching, semantic similarity and section completeness with fixed, documented weights.',
    learnings: [
      'A score is only useful if users can see how it was calculated',
      'Text preprocessing quality drives matching accuracy',
      'A modular structure makes testing and adding features much easier',
      'Running locally is a real feature when users upload personal documents'
    ],
    links: [
      { label: 'Live demo', href: 'https://ai-resume-job-match-analyzer.streamlit.app/', variant: 'default' },
      { label: 'GitHub', href: 'https://github.com/thirurishi/ai-resume-job-match-analyzer', variant: 'ghost' }
    ]
  },

  {
    slug: 'employee-performance',
    metric: { value: 7, suffix: ' services', label: 'orchestrated with Docker Compose' },
    art: 'pipeline',
    tint: '#a78bfa',
    title: 'Employee Attrition Prediction: End-to-End ML System',
    context: 'MLOps system',
    description:
      'Containerised ML system that predicts employee attrition, with Airflow ingestion, Great Expectations data validation, a FastAPI prediction service, a Streamlit app and Grafana monitoring.',
    overview:
      'A system that covers the full ML lifecycle, not just a notebook. CSV files dropped into a folder are picked up by an Airflow DAG, validated with Great Expectations and routed to good or bad data. Valid data goes to PostgreSQL, a Random Forest model serves predictions through FastAPI, a Streamlit app supports single and batch predictions plus history, and Grafana tracks data quality and API metrics. The whole stack runs with Docker Compose.',
    problem:
      'HR teams often decide on retention by gut feeling, with no automated data pipeline or early warning for employees at risk of leaving.',
    objective:
      'Build an automated, monitored pipeline that ingests and validates employee data, serves attrition predictions through an API and makes them easy to use for non-technical users.',
    input:
      'Synthetic employee records with Age, Gender, Job Role, Monthly Income and Job Satisfaction, delivered as CSV files.',
    stack: ['Python', 'Airflow', 'FastAPI', 'Docker'],
    techStack: ['Scikit-learn', 'Apache Airflow', 'Great Expectations', 'FastAPI', 'Streamlit', 'PostgreSQL', 'Grafana', 'Redis', 'Docker Compose'],
    workflow: [
      'Ingestion: Airflow DAG scans the raw data folder every minute',
      'Validation: Great Expectations checks schema, ranges and categories, then routes files to good or bad data',
      'Storage: valid records and validation statistics saved to PostgreSQL',
      'Model: Random Forest classifier with label-encoded features',
      'Serving: FastAPI POST /predict (single and batch) and GET /past-predictions',
      'Frontend: Streamlit app for predictions, CSV upload and history',
      'Monitoring: Grafana dashboards and Microsoft Teams alerts for data quality issues'
    ],
    results:
      'Reported model performance: 85–92% accuracy, 88% precision, 83% recall, F1 0.85 on the synthetic dataset. Full stack starts with a single docker-compose command.',
    highlights: [
      'Automated ingestion and data quality gates with Airflow and Great Expectations',
      'Bad data separated and reported instead of silently entering the model',
      'FastAPI prediction service with single and batch modes',
      'Grafana monitoring and Teams alerting',
      'Seven services orchestrated with Docker Compose'
    ],
    impact:
      'Demonstrates production thinking: validation, monitoring and traceable predictions around the model. Every prediction is logged with its source so results can be audited.',
    screenshots: [],
    challenges:
      'Getting seven services (Airflow, FastAPI, Streamlit, PostgreSQL, Redis, Grafana and the Airflow database) to start in the right order and communicate reliably inside Docker Compose.',
    learnings: [
      'Deployment, validation and monitoring are where ML projects succeed or fail',
      'Data quality checks belong before the model, not after',
      'Containers force clear boundaries between services',
      'Monitoring makes a system trustworthy for non-technical users'
    ],
    links: [
    ]
  },

  {
    slug: 'retail-profitability-analytics',
    metric: { value: 12.56, decimals: 2, suffix: '%', label: 'profit margin, reconciled in SQL and DAX' },
    art: 'schema',
    tint: '#f472b6',
    title: 'Retail Profitability & Business Intelligence',
    context: 'BI case study',
    description:
      'Power BI solution built on a star-schema data model, DAX measures and four SQL analysis scripts, investigating which products, categories and discount levels drive or destroy profit.',
    overview:
      'A business intelligence project that goes from SQL analysis to a modelled Power BI report. I structured the data as a fact table with four dimensions, wrote six core DAX measures, and built two report pages: an executive overview and a profitability deep dive. SQL results were reconciled against Power BI measures, and data quality, assumptions and limitations are documented in the repository.',
    problem:
      'Strong revenue can hide loss-making products and discount levels. The business needed to see where profit is actually made and lost.',
    objective:
      'Identify the categories, products and discount bands with low or negative profit, and present them in a report that managers can filter and explore themselves.',
    input:
      'Retail order dataset: 10,194 sales rows, 5,111 orders and 38,654 units sold.',
    stack: ['SQL', 'Power BI', 'DAX'],
    techStack: ['SQLite', 'SQL', 'Power Query', 'Power BI', 'DAX', 'Data Modelling'],
    workflow: [
      'SQL analysis: overall KPIs, category profitability, product profitability, discount bands',
      'Power Query: data preparation and transformation',
      'Star schema: FactSales with DimProduct, DimCustomer, DimDate and DimRegion',
      'DAX: Total Revenue, Total Profit, Profit Margin %, Orders, Quantity, Average Order Value',
      'Report: Executive Overview and Profitability Deep Dive pages with slicers and conditional formatting',
      'Validation: SQL results reconciled with Power BI measures; data quality report written'
    ],
    results:
      'Revenue 2.33M, profit 292.3K, profit margin 12.56% across 5,111 orders. Negative-profit products highlighted with conditional formatting, and profitability compared across discount bands.',
    highlights: [
      'Star-schema data model with one fact and four dimension tables',
      'Six core DAX measures',
      'Four SQL scripts answering defined business questions',
      'SQL-to-Power BI reconciliation of all reported KPIs',
      'Documented data model, measures and data quality'
    ],
    impact:
      'Gives managers a self-service view of where profit is lost, down to individual products and discount levels, backed by numbers that reconcile between SQL and Power BI.',
    screenshots: [],
    challenges:
      'Making sure every KPI matched exactly between SQL and DAX, and handling source formatting and currency assumptions honestly in the documentation.',
    learnings: [
      'A good data model makes DAX simpler and reports faster',
      'Reconciling two tools catches errors that one tool alone would hide',
      'Documenting limitations builds trust in the numbers',
      'Discount patterns show associations, not proven causes'
    ],
    links: [
      { label: 'GitHub', href: 'https://github.com/thirurishi/retail-profitability-analytics', variant: 'ghost' }
    ]
  },

  {
    slug: 'sales-performance-dashboard',
    metric: { value: 2.29, decimals: 2, prefix: '$', suffix: 'M', label: 'revenue analysed across 9,994 orders' },
    art: 'trend',
    tint: '#fb7185',
    title: 'Global Sales Performance Analysis & Executive Dashboard',
    context: 'Analytics case study',
    description:
      'End-to-end retail analytics: Python cleaning and EDA, SQL KPI validation and a two-page Power BI executive dashboard covering ~$2.29M in revenue across 9,994 records.',
    overview:
      'This project follows a real business analytics workflow from raw data to executive reporting. I defined the business questions and KPIs first, cleaned and explored the data in Python, recalculated the KPIs in SQLite to validate the Python results, and built a two-page Power BI dashboard for decision-makers.',
    problem:
      'Stakeholders had no single view of revenue, profit, regional performance or how discounting relates to profitability.',
    objective:
      'Answer five business questions: overall revenue and profit, strongest regions, underperforming categories, the link between discounts and profit, and which customer segments drive revenue.',
    input:
      'Retail sales dataset with 9,994 records covering orders, customers, categories, regions, discounts and profit.',
    stack: ['Python', 'SQL', 'Power BI'],
    techStack: ['Python', 'pandas', 'NumPy', 'Matplotlib', 'Seaborn', 'SQLite', 'Power BI'],
    workflow: [
      'Business understanding: defined KPIs for revenue, profit, margin, order volume and AOV',
      'Data preparation in pandas: missing values, duplicates, types, dates and engineered features',
      'Exploratory analysis: trends, regions, categories, segments and discount vs profit',
      'SQL in SQLite: KPI calculation and cross-check against Python results',
      'Power BI: Executive Overview and Business Deep Dive pages with slicers'
    ],
    results:
      'Revenue ~$2.29M, profit ~$286K, margin ~12.47%. West is the strongest region, Furniture has strong sales but weak margins, higher discounts are associated with lower profit, and the Consumer segment brings the largest revenue share.',
    highlights: [
      'Two-page executive Power BI dashboard with interactive slicers',
      '9,994 records cleaned and analysed',
      'KPIs validated across Python and SQL',
      'Discount-versus-profit analysis flagged loss-making areas',
      'Clear recommendations for pricing, categories, regions and segments'
    ],
    impact:
      'Delivers an executive-ready view of performance and four concrete recommendations: review aggressive discounting, rework low-margin categories like Furniture, learn from the West region, and use segment data for targeting.',
    screenshots: [],
    challenges:
      'Keeping numbers consistent across Python, SQL and Power BI so the dashboard could be trusted without re-checking.',
    learnings: [
      'Define the business questions and KPIs before touching the data',
      'Validating in a second tool builds trust in the numbers',
      'Dashboard layout decides whether insights actually land',
      'Correlation in business data is a starting point for investigation, not proof'
    ],
    links: [
      { label: 'GitHub', href: 'https://github.com/thirurishi/global-sales-performance-analysis', variant: 'ghost' }
    ]
  }
];
