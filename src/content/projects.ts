import type { Project } from './schema'

export const projects: Project[] = [
  {
    slug: 'ml-prediction-app',
    number: 1,
    title: 'Machine Learning Prediction Application',
    useCase: 'Predict a real-world outcome from tabular data and serve it through a small app a non-technical user can operate.',
    pathSlug: 'ml',
    unlockAfterModule: 'model-evaluation-and-tuning',
    stack: ['pandas', 'scikit-learn', 'FastAPI'],
  },
  {
    slug: 'llm-chatbot',
    number: 2,
    title: 'LLM-powered AI Chatbot',
    useCase: 'A streaming chat assistant with conversation memory, running on an open model you host locally.',
    pathSlug: 'genai',
    unlockAfterModule: 'prompting',
    stack: ['Ollama', 'FastAPI', 'React'],
  },
  {
    slug: 'pdf-rag-assistant',
    number: 3,
    title: 'PDF-based RAG Assistant',
    useCase: 'Ask questions of your own PDFs and get cited, grounded answers — or an honest “I can’t find that”.',
    pathSlug: 'rag',
    unlockAfterModule: 'generation',
    stack: ['Chroma', 'sentence-transformers', 'Ollama'],
  },
  {
    slug: 'research-agent',
    number: 4,
    title: 'AI Research Agent using Tools',
    useCase: 'An agent that searches, reads sources, takes notes and produces a referenced brief, within a strict step budget.',
    pathSlug: 'agents',
    unlockAfterModule: 'reliability-and-safety',
    stack: ['Tool calling', 'Python', 'Tracing'],
  },
  {
    slug: 'enterprise-assistant',
    number: 5,
    title: 'Production-style Enterprise AI Assistant',
    useCase: 'Combine retrieval, tools, auth, evaluation and monitoring into one deployable, observable assistant.',
    pathSlug: 'mlops',
    unlockAfterModule: 'monitoring',
    stack: ['Docker', 'PostgreSQL', 'GitHub Actions'],
  },
]
