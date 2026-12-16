export type Category = 'Generative AI' | 'Evaluation' | 'Machine learning'

export interface CaseStudy {
  id: string
  category: Category
  title: string
  context: string
  description: string
  visual: 'rag' | 'eval' | 'match' | 'recommend'
  stack: string[]
  challenge: string
  approach: string[]
  tradeoffs: string[]
  measures: string[]
  steps: string[]
  resources: { label: string; url: string }[]
}

export const caseStudies: CaseStudy[] = [
  {
    id: 'grounded-ai',
    category: 'Generative AI',
    title: 'Enterprise knowledge & agent workflows',
    context: 'Applied AI · Experience theme',
    description: 'A reference design for retrieving trusted evidence and orchestrating model-driven actions across enterprise knowledge sources.',
    visual: 'rag',
    stack: ['Python', 'FastAPI', 'RAG', 'Vector search'],
    challenge: 'Language models need relevant, authorized context and reliable execution when working with enterprise data. Raw model responses are insufficient when answers must be grounded in evidence.',
    approach: [
      'Ingest and normalize documents, preserve source metadata, chunk content and generate embeddings.',
      'Enforce authorization and tenant filtering before retrieval; combine semantic retrieval with contextual reranking.',
      'Compose bounded context for a model adapter, generate structured output with citations, and validate any requested tool action against permissions and a schema.',
      'Track request latency, retrieval results and model behavior; add regression evaluations and bounded retries before release.',
    ],
    tradeoffs: ['Larger context can improve recall but adds cost and latency. Tune chunk sizes and retrieval depth against the evaluation set.', 'Tool autonomy increases usefulness but raises action risk. Use explicit validation and human approval for sensitive actions.'],
    measures: ['Retrieval recall@k', 'Grounded answer accuracy', 'p95 response latency', 'Tool execution success'],
    steps: ['Authorized sources', 'Retrieve & rerank', 'Model / tool router', 'Validate & respond'],
    resources: [
      { label: 'OpenAI · Evaluation best practices', url: 'https://developers.openai.com/api/docs/guides/evaluation-best-practices' },
      { label: 'Abacus.AI · Document retrievers', url: 'https://abacus.ai/help/developer-platform/vector-store/document-retriever' },
      { label: 'FastAPI · Deployment concepts', url: 'https://fastapi.tiangolo.com/deployment/concepts/' },
    ],
  },
  {
    id: 'eval-framework',
    category: 'Evaluation',
    title: 'LLM evaluation & quality engineering',
    context: 'Model alignment · Experience theme',
    description: 'A structured approach to finding reasoning failures, assessing code correctness and converting feedback into repeatable evaluation signals.',
    visual: 'eval',
    stack: ['Python', 'RLHF', 'SFT', 'Test harnesses'],
    challenge: 'A plausible response is not necessarily correct. AI-generated code and reasoning require consistent, reproducible checks across ordinary and adversarial inputs.',
    approach: [
      'Define capability-specific rubrics, gold/reference answers and a diverse versioned dataset.',
      'Use deterministic tests for executable tasks, separate from judgment-based criteria such as reasoning clarity and instruction adherence.',
      'Compare model responses using blind preference ranking and review ambiguous cases; document failure modes.',
      'Run the benchmark when prompts, models or retrieval configurations change and investigate regressions before promotion.',
    ],
    tradeoffs: ['Automated judging scales but can be biased. Calibrate against reviewed examples and preserve human review for disputes.', 'More tests improve coverage but lengthen CI. Use a fast smoke suite and scheduled full evaluations.'],
    measures: ['Test pass rate', 'Rubric agreement', 'Regression count', 'Error-category distribution'],
    steps: ['Versioned dataset', 'Candidate responses', 'Tests & rubric', 'Review & compare'],
    resources: [
      { label: 'OpenAI · Evaluation best practices', url: 'https://developers.openai.com/api/docs/guides/evaluation-best-practices' },
      { label: 'MLflow · GenAI evaluation quickstart', url: 'https://mlflow.org/docs/latest/genai/eval-monitor/quickstart/' },
    ],
  },
  {
    id: 'entity-resolution',
    category: 'Machine learning',
    title: 'Privacy-aware entity resolution',
    context: 'Identity & data ML · Experience theme',
    description: 'A scalable matching design for resolving fragmented records while balancing match coverage with false-positive risk.',
    visual: 'match',
    stack: ['Spark', 'SQL', 'XGBoost', 'Python'],
    challenge: 'Noisy, incomplete and inconsistent records make entity linkage expensive and unreliable without careful feature design, candidate selection and privacy boundaries.',
    approach: [
      'Normalize source fields and establish purpose-limited access to the authorized identifiers.',
      'Generate candidate pairs through blocking; create similarity and completeness features at distributed scale.',
      'Train and calibrate a classifier using labeled pairs, grouped splits and hard negative examples.',
      'Apply confidence thresholds, review ambiguous matches and monitor quality and feature distributions over time.',
    ],
    tradeoffs: ['A strict threshold improves precision but may lower recall. Set it against business cost and validation slices.', 'Blocking reduces compute but can miss pairs. Measure candidate recall before optimizing the matching model.'],
    measures: ['Precision and recall', 'F1 score', 'False-positive rate', 'Batch processing throughput'],
    steps: ['Normalize records', 'Candidate blocking', 'Score pairs', 'Threshold & review'],
    resources: [
      { label: 'LiveRamp · Identity resolution overview', url: 'https://docs.liveramp.com/identity/en/identity-resolution.html' },
      { label: 'Apache Spark · MLlib guide', url: 'https://spark.apache.org/docs/latest/ml-guide.html' },
    ],
  },
  {
    id: 'recommendation',
    category: 'Machine learning',
    title: 'Distributed ML & recommendation pipelines',
    context: 'Personalization · Experience theme',
    description: 'A repeatable model lifecycle for producing consistent features, training ranking models and monitoring prediction quality.',
    visual: 'recommend',
    stack: ['Spark', 'Hive', 'PyTorch', 'SQL'],
    challenge: 'Personalization models depend on fresh, consistent signals and rigorous evaluation. Offline experiments must translate into stable prediction workflows.',
    approach: [
      'Ingest interaction events and validate schema, timestamps and completeness.',
      'Aggregate point-in-time features with Spark and persist versioned training datasets.',
      'Train and evaluate a model on time-aware splits; compare relevance and ranking metrics against a baseline.',
      'Serve predictions with version-aware data access; monitor distribution drift, errors and latency. Evaluate online changes through controlled experiments.',
    ],
    tradeoffs: ['Fresh features can improve relevance at higher serving cost; choose freshness tiers based on measured value.', 'Offline improvements may not translate to online impact. Use controlled rollout and compare appropriate guardrail metrics.'],
    measures: ['Precision@k / recall@k', 'NDCG@k', 'Feature freshness', 'Serving error rate'],
    steps: ['Event streams', 'Feature pipeline', 'Train & validate', 'Serve & monitor'],
    resources: [
      { label: 'PyTorch · Tutorials', url: 'https://docs.pytorch.org/tutorials/' },
      { label: 'Meta Engineering · Scaling recommendations', url: 'https://engineering.fb.com/2023/08/09/ml-applications/scaling-instagram-explore-recommendations-system/' },
    ],
  },
]

export const categories: Array<'All' | Category> = ['All', 'Generative AI', 'Evaluation', 'Machine learning']
