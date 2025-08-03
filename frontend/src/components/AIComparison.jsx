import React, { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Card, CardContent } from './ui/card';
import { Textarea } from './ui/textarea';
import { Send, Bot, Sparkles, Search } from 'lucide-react';
import { getMockResponses } from '../utils/mock';

const AIComparison = () => {
  const [prompt, setPrompt] = useState('');
  const [responses, setResponses] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!prompt.trim()) return;

    setIsLoading(true);
    
    // Simulate API delay
    setTimeout(() => {
      const mockResponses = getMockResponses(prompt);
      setResponses(mockResponses);
      setIsLoading(false);
    }, 2000);
  };

  const models = [
    {
      name: 'ChatGPT',
      icon: Bot,
      color: 'text-emerald-600',
      bgColor: 'bg-emerald-50',
      borderColor: 'border-emerald-200'
    },
    {
      name: 'Gemini', 
      icon: Sparkles,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50',
      borderColor: 'border-blue-200'
    },
    {
      name: 'DeepSeek',
      icon: Search,
      color: 'text-indigo-600', 
      bgColor: 'bg-indigo-50',
      borderColor: 'border-indigo-200'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-100">
      <div className="container mx-auto px-6 py-12 max-w-6xl">
        {/* Header Section */}
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-slate-800 mb-6 tracking-tight">
            Enter your prompt below
          </h1>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed">
            Compare AI model responses side by side and discover unique perspectives from different language models
          </p>
        </div>

        {/* Input Section */}
        <div className="max-w-4xl mx-auto mb-16">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="relative">
              <Textarea
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="Compare the evolution of AI models."
                className="min-h-[120px] text-lg p-6 border-2 border-slate-200 rounded-2xl bg-white/80 backdrop-blur-sm shadow-lg focus:border-blue-500 focus:ring-4 focus:ring-blue-100 transition-all duration-300 resize-none"
                disabled={isLoading}
              />
              <div className="absolute bottom-4 right-4">
                <Button
                  type="submit"
                  disabled={!prompt.trim() || isLoading}
                  className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-xl text-lg font-semibold shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
                >
                  {isLoading ? (
                    <div className="flex items-center gap-2">
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      Processing...
                    </div>
                  ) : (
                    <div className="flex items-center gap-2">
                      <Send size={20} />
                      Submit
                    </div>
                  )}
                </Button>
              </div>
            </div>
          </form>
        </div>

        {/* Results Section */}
        {responses.length > 0 && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {responses.map((response, index) => {
              const model = models[index];
              const IconComponent = model.icon;
              
              return (
                <Card key={model.name} className={`${model.borderColor} border-2 hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 bg-white/90 backdrop-blur-sm`}>
                  <CardContent className="p-8">
                    {/* Model Header */}
                    <div className="flex items-center gap-4 mb-6">
                      <div className={`${model.bgColor} ${model.color} p-3 rounded-xl`}>
                        <IconComponent size={28} />
                      </div>
                      <h3 className="text-2xl font-bold text-slate-800">{model.name}</h3>
                    </div>
                    
                    {/* Response Content */}
                    <div className="space-y-4">
                      <p className="text-sm font-medium text-slate-500 uppercase tracking-wider">
                        Response from {model.name} model
                      </p>
                      <div className="text-slate-700 leading-relaxed text-base">
                        {response.response}
                      </div>
                    </div>

                    {/* Response Metadata */}
                    <div className="mt-6 pt-4 border-t border-slate-200">
                      <div className="flex justify-between items-center text-sm text-slate-500">
                        <span>Response Time: {response.responseTime}ms</span>
                        <span>{response.tokens} tokens</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        )}

        {/* Empty State */}
        {responses.length === 0 && !isLoading && (
          <div className="text-center py-16">
            <div className="bg-slate-100 rounded-full w-24 h-24 mx-auto mb-6 flex items-center justify-center">
              <Bot size={40} className="text-slate-400" />
            </div>
            <h3 className="text-2xl font-semibold text-slate-600 mb-3">
              Ready to compare AI responses
            </h3>
            <p className="text-slate-500 max-w-md mx-auto">
              Enter your prompt above and see how different AI models respond to the same question
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default AIComparison;