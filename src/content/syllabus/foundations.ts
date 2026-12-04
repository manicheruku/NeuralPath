import { definePath } from './helpers'

export const python = definePath(1, {
  slug: 'python',
  title: 'Python for AI',
  summary: 'Write clear, tested Python and use the scientific stack that every later path builds on.',
  level: 'Foundation',
  prerequisites: ['A computer and curiosity — no prior programming needed'],
  objectives: [
    'Write functions, classes and modules with idiomatic Python',
    'Manipulate data with lists, dicts, comprehensions and generators',
    'Use NumPy for vectorised numerical work',
    'Set up reproducible environments and write basic tests',
  ],
  modules: [
    ['Python Fundamentals', ['Setting up Python and virtual environments', 'Variables, types and the data model', 'Operators and expressions', 'Control flow', 'Functions and scope', 'Reading errors and debugging']],
    ['Data Structures', ['Lists and tuples', 'Dictionaries and sets', 'Comprehensions', 'Iterators and generators', 'Choosing the right structure']],
    ['Functions and Idiomatic Python', ['Arguments, *args and **kwargs', 'Lambdas, map, filter and sorting keys', 'Decorators', 'Context managers', 'Type hints']],
    ['Object-Oriented Python', ['Classes and objects', 'Dunder methods', 'Inheritance and composition', 'Dataclasses', 'Protocols and abstract classes']],
    ['Files, Modules and Tooling', ['Modules and packages', 'Files, paths and JSON', 'Exceptions', 'Logging', 'Testing with pytest', 'Git essentials']],
    ['NumPy Essentials', ['Arrays and dtypes', 'Indexing and slicing', 'Broadcasting', 'Vectorisation and performance', 'Random numbers and reproducibility']],
  ],
})

export const math = definePath(2, {
  slug: 'math',
  title: 'Mathematics for AI',
  summary: 'Build the linear algebra, calculus, probability and optimisation intuition that machine learning rests on.',
  level: 'Foundation',
  prerequisites: ['Python for AI — NumPy Essentials', 'High-school algebra'],
  objectives: [
    'Read and manipulate vectors, matrices and tensors',
    'Compute derivatives and gradients, including by the chain rule',
    'Reason with probability distributions and Bayes’ rule',
    'Explain how gradient-based optimisation works',
  ],
  modules: [
    ['Linear Algebra', ['Vectors and geometry', 'Dot products and similarity', 'Matrices as transformations', 'Matrix multiplication', 'Systems of equations', 'Eigenvalues and eigenvectors', 'Singular value decomposition', 'Tensors and shapes']],
    ['Calculus', ['Functions and rates of change', 'Derivatives', 'Partial derivatives and gradients', 'The chain rule', 'Jacobians and Hessians', 'Integrals in brief']],
    ['Probability', ['Events and conditional probability', 'Bayes’ rule', 'Random variables', 'Common distributions', 'Expectation and variance', 'The law of large numbers and CLT', 'Maximum likelihood']],
    ['Statistics', ['Descriptive statistics', 'Sampling and estimation', 'Confidence intervals', 'Hypothesis testing', 'Correlation versus causation']],
    ['Optimisation', ['Loss functions', 'Convexity', 'Gradient descent', 'Stochastic and mini-batch gradient descent', 'Momentum and Adam', 'Learning-rate schedules']],
    ['Information Theory', ['Entropy', 'Cross-entropy', 'KL divergence', 'Mutual information']],
  ],
})

export const data = definePath(3, {
  slug: 'data',
  title: 'Data Science and Data Processing',
  summary: 'Load, clean, explore and visualise real data, and turn it into features a model can learn from.',
  level: 'Foundation',
  prerequisites: ['Python for AI', 'Mathematics for AI — Statistics'],
  objectives: [
    'Wrangle tabular data with pandas',
    'Run a structured exploratory data analysis',
    'Visualise distributions and relationships honestly',
    'Build leak-free train/validation/test splits and feature pipelines',
  ],
  modules: [
    ['Working with pandas', ['Series and DataFrames', 'Selecting and filtering', 'Grouping and aggregation', 'Joins and merges', 'Reshaping data', 'Time series basics']],
    ['Data Cleaning', ['Missing values', 'Duplicates and inconsistent values', 'Outliers', 'Data types and parsing', 'Text cleaning']],
    ['Exploratory Data Analysis', ['Asking questions of a dataset', 'Distributions', 'Relationships between variables', 'Spotting bias and leakage']],
    ['Visualisation', ['Matplotlib fundamentals', 'Seaborn for statistical plots', 'Choosing the right chart', 'Telling the truth with charts']],
    ['Feature Engineering', ['Scaling and normalisation', 'Encoding categorical variables', 'Feature creation and selection', 'Splitting data correctly', 'Pipelines with scikit-learn']],
    ['Data at Scale', ['SQL for data work', 'Parquet and efficient formats', 'APIs and scraping responsibly', 'Dataset versioning']],
  ],
})

export const ml = definePath(4, {
  slug: 'ml',
  title: 'Machine Learning',
  summary: 'Understand, train and honestly evaluate the classical models that still power most production ML.',
  level: 'Core',
  prerequisites: ['Mathematics for AI', 'Data Science and Data Processing'],
  objectives: [
    'Implement linear and logistic regression from scratch',
    'Choose and tune tree-based and kernel models',
    'Diagnose overfitting with validation and learning curves',
    'Select metrics that match the real-world cost of errors',
  ],
  modules: [
    ['Learning from Data', ['What machine learning is', 'Supervised, unsupervised and reinforcement learning', 'The bias–variance trade-off', 'Overfitting and generalisation', 'The ML project workflow']],
    ['Regression', ['Linear regression', 'The normal equation and gradient descent', 'Polynomial features', 'Regularisation: Ridge and Lasso', 'Regression metrics']],
    ['Classification', ['Logistic regression', 'Decision boundaries', 'k-nearest neighbours', 'Naive Bayes', 'Support vector machines', 'Classification metrics']],
    ['Trees and Ensembles', ['Decision trees', 'Random forests', 'Gradient boosting', 'XGBoost and LightGBM in practice']],
    ['Unsupervised Learning', ['k-means clustering', 'Hierarchical and density-based clustering', 'Principal component analysis', 't-SNE and UMAP', 'Anomaly detection']],
    ['Model Evaluation and Tuning', ['Cross-validation', 'Hyperparameter search', 'Handling class imbalance', 'Calibration', 'Error analysis', 'Interpretability with SHAP']],
  ],
})

export const dl = definePath(5, {
  slug: 'dl',
  title: 'Deep Learning',
  summary: 'Build and train neural networks in PyTorch, from a single neuron to convolutional and sequence models.',
  level: 'Core',
  prerequisites: ['Machine Learning', 'Mathematics for AI — The chain rule'],
  objectives: [
    'Derive and implement backpropagation',
    'Train networks in PyTorch with a clean training loop',
    'Apply regularisation, normalisation and good initialisation',
    'Explain CNNs, RNNs and why attention superseded recurrence',
  ],
  modules: [
    ['Neural Network Foundations', ['The perceptron and the neuron', 'Activation functions', 'Multilayer networks', 'Forward propagation', 'Loss functions for networks']],
    ['Backpropagation', ['The computational graph', 'Backpropagation step by step', 'Automatic differentiation', 'Vanishing and exploding gradients', 'Gradient checking']],
    ['Training in PyTorch', ['Tensors and autograd', 'Datasets and DataLoaders', 'The training loop', 'GPUs and mixed precision', 'Checkpointing and logging']],
    ['Making Training Work', ['Weight initialisation', 'Batch and layer normalisation', 'Dropout and weight decay', 'Optimisers in depth', 'Debugging a network that will not learn']],
    ['Convolutional Networks', ['Convolutions and feature maps', 'Pooling and receptive fields', 'Classic architectures', 'Residual connections', 'Transfer learning']],
    ['Sequence Models', ['Recurrent networks', 'LSTM and GRU', 'Sequence-to-sequence models', 'The motivation for attention']],
  ],
})
