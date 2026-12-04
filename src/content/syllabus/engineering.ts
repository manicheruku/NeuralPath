import { definePath } from './helpers'

export const apps = definePath(10, {
  slug: 'apps',
  title: 'AI Application Engineering',
  summary: 'Wrap models in dependable software: APIs, streaming interfaces, state, queues and cost control.',
  level: 'Applied',
  prerequisites: ['Python for AI', 'AI Agents and Tool Calling'],
  objectives: [
    'Expose model features through a typed HTTP API',
    'Stream responses to a web front end',
    'Persist conversations and user data safely',
    'Control latency, cost and abuse',
  ],
  modules: [
    ['Backend Foundations', ['HTTP and REST essentials', 'FastAPI basics', 'Validation with Pydantic', 'Async Python', 'Background jobs and queues']],
    ['Building LLM Features', ['Chat endpoints and streaming', 'Prompt templates and versioning', 'Structured output and retries', 'Using local open models with Ollama']],
    ['State and Storage', ['Relational data with PostgreSQL', 'Conversation storage', 'File uploads and object storage', 'Caching']],
    ['Front-end Integration', ['Server-sent events', 'Chat UI patterns', 'Handling partial and failed responses']],
    ['Security and Cost', ['Authentication and authorisation', 'Rate limiting and abuse prevention', 'Secrets management', 'Token budgets and cost tracking']],
  ],
})

export const mlops = definePath(11, {
  slug: 'mlops',
  title: 'AI Evaluation, Deployment and MLOps',
  summary: 'Measure quality, ship containers, monitor behaviour in production and keep improving.',
  level: 'Advanced',
  prerequisites: ['AI Application Engineering'],
  objectives: [
    'Design evaluation sets and automated graders you can trust',
    'Package and deploy services with Docker and CI',
    'Monitor quality, drift, latency and spend',
    'Run safe experiments and rollbacks',
  ],
  modules: [
    ['Evaluation', ['Offline versus online evaluation', 'Building golden datasets', 'LLM-as-judge and its biases', 'Regression testing prompts', 'Human review loops']],
    ['Packaging and Deployment', ['Docker for ML services', 'Configuration and environments', 'CI/CD with GitHub Actions', 'Serving models efficiently', 'Free-tier hosting options']],
    ['Experiment and Model Management', ['Experiment tracking with MLflow', 'Model registries and versioning', 'Reproducible pipelines']],
    ['Monitoring', ['Logging and tracing LLM calls', 'Data and concept drift', 'Quality and cost dashboards', 'Incident response']],
    ['Responsible AI', ['Bias and fairness checks', 'Privacy and PII handling', 'Red-teaming', 'Documentation: model and system cards']],
  ],
})

export const advanced = definePath(12, {
  slug: 'advanced',
  title: 'Advanced AI Engineering',
  summary: 'Go deeper: adapt models, make inference efficient, design large systems and read research with confidence.',
  level: 'Advanced',
  prerequisites: ['Deep Learning', 'Generative AI and LLM Fundamentals', 'AI Evaluation, Deployment and MLOps'],
  objectives: [
    'Fine-tune open models with LoRA and QLoRA',
    'Reason about inference throughput, memory and quantisation',
    'Design multi-component AI systems under real constraints',
    'Read and reproduce a research paper',
  ],
  modules: [
    ['Model Adaptation', ['Dataset curation for fine-tuning', 'LoRA and QLoRA in practice', 'Distillation', 'Evaluating a fine-tuned model']],
    ['Efficient Inference', ['Memory and compute budgeting', 'Batching and KV-cache management', 'Quantisation methods compared', 'Speculative decoding', 'Serving with vLLM']],
    ['Systems Design for AI', ['Reference architectures', 'Latency, throughput and cost trade-offs', 'Multi-tenant and enterprise concerns', 'Reliability patterns']],
    ['Frontier Topics', ['Reasoning models and test-time compute', 'Mixture-of-experts', 'Long-context techniques', 'Multimodal systems', 'Reinforcement learning from feedback']],
    ['Research Skills', ['Reading a paper efficiently', 'Reproducing results', 'Ablations and honest comparison', 'Writing up what you learned']],
  ],
})
