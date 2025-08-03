// Mock responses for AI models
export const getMockResponses = (prompt) => {
  const responses = [
    {
      model: 'ChatGPT',
      response: `Based on your prompt: "${prompt}"

The evolution of AI models has been remarkable, starting from simple rule-based systems to today's sophisticated large language models. Key milestones include:

• **Early AI (1950s-1980s)**: Rule-based expert systems and symbolic reasoning
• **Machine Learning Era (1990s-2000s)**: Statistical approaches and neural networks
• **Deep Learning Revolution (2010s)**: CNNs, RNNs, and breakthrough architectures
• **Transformer Age (2017-present)**: Attention mechanisms revolutionizing NLP
• **Large Language Models (2019-present)**: GPT series, BERT, and modern conversational AI

The progression shows increasing model sizes, better training techniques, and more sophisticated architectures enabling human-like conversation and reasoning capabilities.`,
      responseTime: 1250,
      tokens: 186
    },
    {
      model: 'Gemini',
      response: `Analyzing your query: "${prompt}"

AI model evolution represents one of technology's most fascinating journeys:

**Phase 1: Foundation (1950s-1990s)**
- Logic-based systems and expert knowledge representation
- Limited by handcrafted rules and narrow domains

**Phase 2: Statistical Learning (1990s-2010s)** 
- Introduction of probabilistic models and machine learning algorithms
- Support Vector Machines, decision trees, and early neural networks

**Phase 3: Deep Learning Breakthrough (2010s)**
- Convolutional and recurrent neural networks
- Image recognition and sequence modeling advances

**Phase 4: Transformer Revolution (2017-present)**
- Attention mechanisms and self-supervised learning
- Scalability leading to Large Language Models with emergent capabilities

Today's models demonstrate unprecedented versatility, from creative writing to complex reasoning, marking a shift from narrow AI to more general-purpose intelligence.`,
      responseTime: 1420,
      tokens: 198
    },
    {
      model: 'DeepSeek',
      response: `Processing your request: "${prompt}"

The AI model evolution timeline showcases exponential progress in computational intelligence:

**Historical Context:**
The journey began with Alan Turing's foundational work, evolving through distinct technological epochs.

**Key Evolutionary Stages:**

1. **Symbolic AI Era**: Knowledge graphs and logical inference systems
2. **Connectionist Period**: Neural network resurgence and backpropagation
3. **Big Data Integration**: Models leveraging massive datasets for pattern recognition
4. **Attention Mechanisms**: Transformer architecture enabling parallel processing
5. **Scale and Emergence**: Large-scale pretraining revealing unexpected capabilities

**Current Landscape:**
Modern AI models exhibit multimodal understanding, few-shot learning, and complex reasoning. The shift from task-specific to general-purpose systems represents a paradigmatic change in artificial intelligence development.

**Future Trajectory:**
Continued scaling, improved efficiency, and enhanced alignment with human values will define the next evolutionary phase.`,
      responseTime: 1680,
      tokens: 215
    }
  ];

  return responses;
};

// Additional mock data for different types of prompts
export const getModelCapabilities = () => ({
  'ChatGPT': {
    strengths: ['Conversational abilities', 'Code generation', 'Creative writing'],
    limitations: ['Knowledge cutoff', 'No real-time data', 'Potential hallucinations']
  },
  'Gemini': {
    strengths: ['Multimodal processing', 'Real-time information', 'Large context window'],
    limitations: ['Newer model with less testing', 'Occasional inconsistencies']
  },
  'DeepSeek': {
    strengths: ['Mathematical reasoning', 'Scientific accuracy', 'Detailed analysis'],
    limitations: ['Less creative output', 'Formal communication style']
  }
});