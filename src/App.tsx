import React, { useState, useCallback } from 'react';
import { 
  Send, 
  Copy, 
  Check, 
  RefreshCw, 
  Sparkles, 
  Type, 
  Zap, 
  Heart, 
  AlertCircle,
  ChevronRight,
  Eraser
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { paraphraseEmail, Tone } from './services/geminiService';

const TONES: { id: Tone; label: string; icon: React.ReactNode; description: string }[] = [
  { 
    id: 'professional', 
    label: 'Professional', 
    icon: <Type className="w-4 h-4" />, 
    description: 'Formal and business-ready' 
  },
  { 
    id: 'concise', 
    label: 'Concise', 
    icon: <Zap className="w-4 h-4" />, 
    description: 'Short and to the point' 
  },
  { 
    id: 'friendly', 
    label: 'Friendly', 
    icon: <Heart className="w-4 h-4" />, 
    description: 'Warm and approachable' 
  },
  { 
    id: 'urgent', 
    label: 'Urgent', 
    icon: <AlertCircle className="w-4 h-4" />, 
    description: 'Important and time-sensitive' 
  },
  { 
    id: 'persuasive', 
    label: 'Persuasive', 
    icon: <Sparkles className="w-4 h-4" />, 
    description: 'Compelling and convincing' 
  },
];

export default function App() {
  const [inputText, setInputText] = useState('');
  const [outputText, setOutputText] = useState('');
  const [selectedTone, setSelectedTone] = useState<Tone>('professional');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isCopied, setIsCopied] = useState(false);

  const handleParaphrase = async () => {
    if (!inputText.trim()) return;
    
    setIsLoading(true);
    setError(null);
    try {
      const result = await paraphraseEmail(inputText, selectedTone);
      setOutputText(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unexpected error occurred');
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopy = useCallback(() => {
    if (!outputText) return;
    navigator.clipboard.writeText(outputText);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  }, [outputText]);

  const handleClear = () => {
    setInputText('');
    setOutputText('');
    setError(null);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center py-12 px-4 sm:px-6 lg:px-8">
      {/* Header */}
      <header className="w-full max-w-4xl mb-12 text-center">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 text-indigo-600 text-xs font-semibold uppercase tracking-wider mb-4"
        >
          <Sparkles className="w-3 h-3" />
          AI-Powered Writing Assistant
        </motion.div>
        <motion.h1 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-4xl font-bold text-slate-900 tracking-tight sm:text-5xl mb-4"
        >
          Email Paraphraser
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-lg text-slate-600 max-w-2xl mx-auto"
        >
          Transform your rough drafts into polished, professional messages in seconds. 
          Choose your tone and let AI do the heavy lifting.
        </motion.p>
      </header>

      <main className="w-full max-w-5xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Input & Controls */}
        <div className="lg:col-span-7 space-y-6">
          <section className="glass-card overflow-hidden">
            <div className="p-4 border-bottom border-slate-100 bg-slate-50/50 flex justify-between items-center">
              <h2 className="text-sm font-semibold text-slate-700 flex items-center gap-2">
                <ChevronRight className="w-4 h-4 text-indigo-500" />
                Original Text
              </h2>
              <button 
                onClick={handleClear}
                className="text-xs text-slate-400 hover:text-slate-600 flex items-center gap-1 transition-colors"
              >
                <Eraser className="w-3 h-3" />
                Clear
              </button>
            </div>
            <textarea
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="Paste your email draft here..."
              className="w-full h-64 p-6 focus:outline-none resize-none text-slate-700 placeholder-slate-300 leading-relaxed"
            />
          </section>

          <section className="space-y-4">
            <h3 className="text-sm font-semibold text-slate-700 px-1">Select Tone</h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {TONES.map((tone) => (
                <button
                  key={tone.id}
                  onClick={() => setSelectedTone(tone.id)}
                  className={`
                    flex flex-col items-start p-3 rounded-xl border text-left transition-all
                    ${selectedTone === tone.id 
                      ? 'bg-indigo-50 border-indigo-200 ring-1 ring-indigo-200' 
                      : 'bg-white border-slate-200 hover:border-slate-300 hover:bg-slate-50'}
                  `}
                >
                  <div className={`p-1.5 rounded-lg mb-2 ${selectedTone === tone.id ? 'bg-indigo-100 text-indigo-600' : 'bg-slate-100 text-slate-500'}`}>
                    {tone.icon}
                  </div>
                  <span className={`text-sm font-medium ${selectedTone === tone.id ? 'text-indigo-900' : 'text-slate-700'}`}>
                    {tone.label}
                  </span>
                  <span className="text-[10px] text-slate-400 leading-tight mt-0.5">
                    {tone.description}
                  </span>
                </button>
              ))}
            </div>
          </section>

          <button
            onClick={handleParaphrase}
            disabled={isLoading || !inputText.trim()}
            className={`
              w-full py-4 rounded-xl font-semibold text-white shadow-lg shadow-indigo-200 flex items-center justify-center gap-2 transition-all
              ${isLoading || !inputText.trim() 
                ? 'bg-slate-300 cursor-not-allowed' 
                : 'bg-indigo-600 hover:bg-indigo-700 active:scale-[0.98]'}
            `}
          >
            {isLoading ? (
              <RefreshCw className="w-5 h-5 animate-spin" />
            ) : (
              <Send className="w-5 h-5" />
            )}
            {isLoading ? 'Paraphrasing...' : 'Rephrase Email'}
          </button>
        </div>

        {/* Right Column: Output */}
        <div className="lg:col-span-5">
          <AnimatePresence mode="wait">
            {outputText || isLoading || error ? (
              <motion.div
                key="output"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="glass-card h-full min-h-[400px] flex flex-col"
              >
                <div className="p-4 border-bottom border-slate-100 bg-slate-50/50 flex justify-between items-center">
                  <h2 className="text-sm font-semibold text-slate-700 flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-amber-500" />
                    Paraphrased Result
                  </h2>
                  {outputText && !isLoading && (
                    <button
                      onClick={handleCopy}
                      className={`
                        flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all
                        ${isCopied ? 'bg-emerald-50 text-emerald-600' : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'}
                      `}
                    >
                      {isCopied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                      {isCopied ? 'Copied!' : 'Copy'}
                    </button>
                  )}
                </div>
                
                <div className="flex-1 p-8 relative">
                  {isLoading ? (
                    <div className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center">
                      <div className="w-12 h-12 border-4 border-indigo-100 border-t-indigo-600 rounded-full animate-spin mb-4" />
                      <p className="text-slate-500 text-sm italic">Crafting your perfect message...</p>
                    </div>
                  ) : error ? (
                    <div className="text-red-500 flex flex-col items-center gap-3 text-center py-12">
                      <AlertCircle className="w-10 h-10 opacity-50" />
                      <p className="text-sm font-medium">{error}</p>
                      <button 
                        onClick={handleParaphrase}
                        className="text-xs underline hover:text-red-700"
                      >
                        Try again
                      </button>
                    </div>
                  ) : (
                    <div className="prose prose-slate max-w-none">
                      <p className="text-slate-700 leading-relaxed whitespace-pre-wrap font-medium">
                        {outputText}
                      </p>
                    </div>
                  )}
                </div>

                <div className="p-4 bg-slate-50/30 border-t border-slate-100 text-[10px] text-slate-400 text-center italic">
                  AI-generated content may require human review for accuracy and context.
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="empty"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="border-2 border-dashed border-slate-200 rounded-2xl h-full min-h-[400px] flex flex-col items-center justify-center p-12 text-center"
              >
                <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mb-6">
                  <Type className="w-8 h-8 text-slate-300" />
                </div>
                <h3 className="text-slate-900 font-semibold mb-2">Ready to rephrase</h3>
                <p className="text-slate-500 text-sm">
                  Enter your text on the left and choose a tone to see the magic happen here.
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </main>

      {/* Footer */}
      <footer className="mt-20 text-slate-400 text-xs flex flex-col items-center gap-4">
        <div className="flex items-center gap-6">
          <span className="flex items-center gap-1.5 hover:text-slate-600 transition-colors cursor-default">
            <Zap className="w-3 h-3" /> Fast
          </span>
          <span className="flex items-center gap-1.5 hover:text-slate-600 transition-colors cursor-default">
            <Sparkles className="w-3 h-3" /> Smart
          </span>
          <span className="flex items-center gap-1.5 hover:text-slate-600 transition-colors cursor-default">
            <Check className="w-3 h-3" /> Professional
          </span>
        </div>
        <p>© 2026 Email Paraphraser. Powered by Gemini AI.</p>
      </footer>
    </div>
  );
}
