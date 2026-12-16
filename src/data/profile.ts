export interface Experience {
  id: string
  company: string
  role: string
  period: string
  workType: string
  summary: string
  bullets: string[]
  stack: string[]
}

export interface SkillGroup {
  title: string
  detail: string
  items: string[]
}

export const profile = {
  name: 'Richard Michael Oniel',
  initials: 'RO',
  title: 'Senior Software Engineer · Applied AI & ML',
  location: 'Conway, Arkansas, United States',
  email: 'richardmichaeloniel@gmail.com',
  experienceYears: '9+',
  headline: { before: 'Building', emphasis: 'reliable', after: 'AI systems' },
  intro: 'I design and build production-grade AI applications, evaluation workflows and distributed machine learning systems — connecting research to dependable software.',
  about: 'My background spans backend engineering, large-scale data processing, applied machine learning and generative AI. I work across the model lifecycle: building data and retrieval pipelines, integrating models into secure services, evaluating model behavior, and keeping systems reliable in production.',
  education: {
    degree: 'Bachelor of Science in Computer Science',
    institution: 'University of Central Arkansas',
    location: 'Conway, Arkansas',
    period: '2013 – 2017',
  },
  // Populate only after verifying these URLs and permission to share them.
  links: { github: '', linkedin: '', resume: '' },
}

export const experience: Experience[] = [
  {
    id: 'contractor',
    company: 'Independent Contractor',
    role: 'AI Training & Evaluation Specialist',
    period: 'May 2026 – Present',
    workType: 'Remote · Contract',
    summary: 'Evaluating LLM behavior on challenging software engineering tasks and creating structured, execution-backed feedback for alignment and training.',
    bullets: [
      'Evaluate model outputs for technical accuracy, reasoning, security, performance and maintainability across coding and system design tasks.',
      'Design challenging prompts, reference implementations, evaluation rubrics, edge cases and execution-based validation tests.',
      'Perform comparative response ranking, human feedback annotation and error analysis to support RLHF and supervised fine-tuning datasets.',
      'Document hallucinations, instruction-following failures and recurring model issues to improve evaluation consistency.',
    ],
    stack: ['Python', 'LLM evaluation', 'RLHF', 'SFT', 'Automated testing'],
  },
  {
    id: 'abacus',
    company: 'Abacus.AI',
    role: 'Senior Software Engineer, Applied AI',
    period: 'Jan 2023 – Apr 2026',
    workType: 'Full-time',
    summary: 'Developed AI-powered backend services, retrieval pipelines and agent workflows for enterprise generative AI applications.',
    bullets: [
      'Built scalable Python, FastAPI and PyTorch services for enterprise machine learning and generative AI workflows.',
      'Implemented RAG pipelines with document ingestion, chunking, semantic embeddings, vector search and contextual reranking.',
      'Implemented tool-calling agents, structured outputs, context management and configurable model integration components.',
      'Developed evaluation, asynchronous inference, caching and observability workflows; integrated enterprise systems with authentication and tenant isolation.',
    ],
    stack: ['Python', 'FastAPI', 'PyTorch', 'RAG', 'AI agents', 'Docker'],
  },
  {
    id: 'liveramp',
    company: 'LiveRamp',
    role: 'Machine Learning Engineer',
    period: 'Jul 2020 – Dec 2022',
    workType: 'Full-time',
    summary: 'Developed privacy-aware machine learning workflows for entity matching, identity resolution and large-scale data processing.',
    bullets: [
      'Developed probabilistic matching, classification and similarity models for entity resolution and data enrichment.',
      'Implemented distributed feature engineering and batch inference with Python, Spark and SQL.',
      'Built reproducible experimentation workflows and assessed models using precision, recall, F1, ROC-AUC and error analysis.',
      'Monitored data quality, model drift and inference anomalies while supporting secure access and testing.',
    ],
    stack: ['Python', 'Spark', 'SQL', 'Scikit-learn', 'XGBoost', 'MLflow'],
  },
  {
    id: 'meta',
    company: 'Meta',
    role: 'Software Engineer, Data & Machine Learning',
    period: 'Jan 2018 – Jun 2020',
    workType: 'Full-time',
    summary: 'Built distributed data and backend components supporting model training, content personalization and product analytics.',
    bullets: [
      'Developed backend services and feature pipelines using Python, C++, SQL, Spark and Hive.',
      'Implemented data ingestion, feature aggregation and dataset validation for machine learning workflows.',
      'Developed and evaluated supervised learning models and reusable experimentation components.',
      'Supported prediction services, offline evaluation, A/B testing, monitoring, code review and production incident investigations.',
    ],
    stack: ['Python', 'C++', 'Spark', 'Hive', 'PyTorch', 'SQL'],
  },
  {
    id: 'metova',
    company: 'Metova',
    role: 'Junior Software Developer',
    period: 'Jun 2017 – Dec 2017',
    workType: 'Part-time',
    summary: 'Built full-stack web application features and API integrations with a focus on reliable delivery and maintainable code.',
    bullets: [
      'Developed front-end features in JavaScript, HTML, CSS and React.',
      'Implemented RESTful Node.js and Express backend components and relational database operations.',
      'Integrated APIs, handled validation and errors, and supported troubleshooting.',
      'Participated in automated testing, Git workflows, code reviews and Agile delivery.',
    ],
    stack: ['React', 'JavaScript', 'Node.js', 'Express', 'PostgreSQL'],
  },
]

export const skills: SkillGroup[] = [
  { title: 'Generative AI', detail: 'Grounded, extensible AI applications', items: ['LLMs', 'RAG', 'AI agents', 'LangChain', 'Tool calling', 'Embeddings', 'Semantic search', 'Prompt engineering'] },
  { title: 'Training & evaluation', detail: 'Measurable model behavior', items: ['RLHF', 'SFT', 'Rubric design', 'Response ranking', 'Model alignment', 'Code evaluation', 'Adversarial testing'] },
  { title: 'Machine learning', detail: 'Modeling from data to inference', items: ['PyTorch', 'TensorFlow', 'Scikit-learn', 'XGBoost', 'Hugging Face', 'NLP', 'Recommendations', 'Entity resolution'] },
  { title: 'Backend engineering', detail: 'Reliable software and interfaces', items: ['Python', 'C++', 'Java', 'JavaScript', 'TypeScript', 'FastAPI', 'Flask', 'Node.js', 'REST APIs', 'Microservices', 'Distributed systems', 'Data structures & algorithms'] },
  { title: 'Data engineering', detail: 'Distributed, repeatable pipelines', items: ['Apache Spark', 'PySpark', 'Hive', 'Presto', 'Airflow', 'Pandas', 'NumPy', 'SQL', 'PostgreSQL', 'MySQL', 'Redis', 'Vector databases'] },
  { title: 'Platform & MLOps', detail: 'Production operations and delivery', items: ['AWS', 'GCP', 'Docker', 'Kubernetes', 'Linux', 'MLflow', 'CI/CD', 'Model serving', 'Model monitoring', 'Git', 'Testing'] },
]
