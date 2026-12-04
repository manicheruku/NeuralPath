import { definePath } from './helpers'

export const genai = definePath(6, {
  slug: 'genai',
  title: 'Generative AI and LLM Fundamentals',
  summary: 'Understand how transformers and large language models are built, trained, aligned and prompted.',
  level: 'Core',
  prerequisites: ['Deep Learning'],
  objectives: [
    'Explain tokenisation, attention and the transformer block',
    'Describe pre-training, fine-tuning and preference alignment',
    'Control generation with sampling parameters',
    'Prompt effectively and recognise model failure modes',
  ],
  modules: [
    ['Language Modelling', ['What a language model predicts', 'N-grams to neural models', 'Tokenisation and byte-pair encoding', 'Word embeddings', 'Perplexity']],
    ['Attention and Transformers', ['Self-attention', 'Queries, keys and values', 'Multi-head attention', 'Positional encoding', 'The transformer block', 'Encoder, decoder and encoder-decoder models']],
    ['Training Large Language Models', ['Pre-training objectives', 'Scaling laws', 'Datasets and data quality', 'Supervised fine-tuning', 'Preference tuning and RLHF', 'Parameter-efficient fine-tuning with LoRA']],
    ['Inference and Generation', ['Autoregressive decoding', 'Temperature, top-k and top-p', 'Context windows and KV cache', 'Quantisation', 'Running open models locally']],
    ['Prompting', ['Prompt anatomy', 'Few-shot prompting', 'Reasoning prompts', 'Structured outputs', 'Prompt injection basics']],
    ['Beyond Text', ['Diffusion models in brief', 'Multimodal models', 'Hallucination and its causes', 'Safety, bias and limits']],
  ],
})

export const vectors = definePath(7, {
  slug: 'vectors',
  title: 'Embeddings and Vector Databases',
  summary: 'Represent meaning as vectors and search it quickly, from exact search to approximate indexes.',
  level: 'Applied',
  prerequisites: ['Generative AI and LLM Fundamentals — Word embeddings', 'Mathematics for AI — Dot products and similarity'],
  objectives: [
    'Explain why semantically similar text lands close together',
    'Choose a similarity metric and embedding model',
    'Understand how approximate nearest-neighbour indexes trade recall for speed',
    'Operate a vector store with metadata filtering',
  ],
  modules: [
    ['Embeddings', ['What an embedding is', 'Text embedding models', 'Cosine similarity and dot product', 'Visualising embedding space', 'Fine-tuning and evaluating embeddings']],
    ['Similarity Search', ['Exact nearest-neighbour search', 'Approximate search and recall', 'HNSW graphs', 'IVF and product quantisation', 'Hybrid search with BM25']],
    ['Vector Databases', ['What a vector database adds', 'Chroma, FAISS and pgvector compared', 'Metadata filtering', 'Indexing, updates and deletes', 'Sizing and cost']],
  ],
})

export const rag = definePath(8, {
  slug: 'rag',
  title: 'Retrieval-Augmented Generation',
  summary: 'Ground model answers in your own documents, and measure whether retrieval actually helps.',
  level: 'Applied',
  prerequisites: ['Embeddings and Vector Databases', 'Generative AI and LLM Fundamentals — Prompting'],
  objectives: [
    'Build an ingestion pipeline: parse, chunk, embed, index',
    'Improve retrieval with hybrid search and reranking',
    'Write prompts that cite sources and refuse when context is missing',
    'Evaluate retrieval and answer quality separately',
  ],
  modules: [
    ['RAG Foundations', ['Why retrieval beats fine-tuning for knowledge', 'The RAG pipeline end to end', 'When RAG is the wrong tool']],
    ['Ingestion', ['Parsing PDFs and HTML', 'Chunking strategies', 'Metadata and provenance', 'Embedding and indexing at scale']],
    ['Retrieval Quality', ['Query rewriting', 'Hybrid retrieval', 'Reranking with cross-encoders', 'Multi-hop and parent-document retrieval', 'Graph-based retrieval in brief']],
    ['Generation', ['Context assembly and ordering', 'Grounded prompts and citations', 'Handling no-answer cases', 'Streaming answers']],
    ['Evaluating RAG', ['Retrieval metrics: recall and MRR', 'Faithfulness and answer relevance', 'Building a test set', 'Failure analysis']],
  ],
})

export const agents = definePath(9, {
  slug: 'agents',
  title: 'AI Agents and Tool Calling',
  summary: 'Let a model plan, call tools and act in loops, with guardrails you can reason about.',
  level: 'Applied',
  prerequisites: ['Generative AI and LLM Fundamentals', 'Python for AI — Type hints'],
  objectives: [
    'Implement tool calling with JSON-schema tool definitions',
    'Build a plan–act–observe loop with stop conditions',
    'Manage memory and context across steps',
    'Add guardrails, approvals and tracing',
  ],
  modules: [
    ['Tool Calling', ['Function calling explained', 'Designing tool schemas', 'Validating arguments and handling errors', 'Parallel and sequential tool calls']],
    ['Agent Loops', ['The ReAct pattern', 'Planning and decomposition', 'Reflection and self-correction', 'Stop conditions and budgets']],
    ['Memory and Context', ['Short-term versus long-term memory', 'Summarisation and context trimming', 'Retrieval as memory']],
    ['Agent Architectures', ['Single agent versus workflow', 'Routing and orchestration', 'Multi-agent patterns', 'Human-in-the-loop approval']],
    ['Reliability and Safety', ['Guardrails and permissions', 'Prompt injection through tools', 'Tracing and debugging agents', 'Evaluating agents']],
    ['Protocols and Frameworks', ['Model Context Protocol', 'Choosing a framework — or none']],
  ],
})
