
import React, { useState } from 'react';
import BaziForm from './components/BaziForm';
import BaziResult from './components/BaziResult';
import { calculateBazi } from './utils/baziCalculator';
import { getBaziAnalysis } from './services/geminiService';
import { BaziData, AnalysisResult, UserInput } from './types';

const App: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [bazi, setBazi] = useState<BaziData | null>(null);
  const [analysis, setAnalysis] = useState<AnalysisResult | null>(null);

  const handleCalculate = async (input: UserInput) => {
    setLoading(true);
    try {
      const baziData = calculateBazi(input);
      setBazi(baziData);
      const analysisData = await getBaziAnalysis(baziData);
      setAnalysis(analysisData);
    } catch (error: any) {
      console.error('Bazi flow error:', error);
      alert(`测算失败：${error.message || '请检查输入信息或网络连接'}`);
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setBazi(null);
    setAnalysis(null);
  };

  return (
    <div className="min-h-screen bg-[#fdfaf6] selection:bg-[#8B0000] selection:text-white">
      <div className="fixed inset-0 pointer-events-none overflow-hidden opacity-5">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-[url('https://picsum.photos/1000/1000?random=1')] bg-contain bg-no-repeat rotate-12"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-[url('https://picsum.photos/1000/1000?random=2')] bg-contain bg-no-repeat -rotate-12"></div>
      </div>

      <header className="py-12 text-center relative z-10">
        <h1 className="text-6xl font-cursive text-[#8B0000] mb-3 drop-shadow-sm">天机八字</h1>
        <div className="flex items-center justify-center gap-4">
          <div className="h-[1px] w-16 bg-gradient-to-r from-transparent to-[#8B0000]"></div>
          <p className="text-[#8B0000]/70 tracking-[0.4em] font-medium text-sm">乾坤推演 · 妙领天机</p>
          <div className="h-[1px] w-16 bg-gradient-to-l from-transparent to-[#8B0000]"></div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 flex flex-col items-center relative z-10">
        {!analysis ? (
          <BaziForm onSubmit={handleCalculate} loading={loading} />
        ) : (
          bazi && <BaziResult bazi={bazi} analysis={analysis} onReset={handleReset} />
        )}
      </main>

      <footer className="py-12 text-center text-gray-400 text-sm relative z-10">
        <p>© {new Date().getFullYear()} 天机命理工作室</p>
        <p className="mt-2 font-light tracking-widest">—— 结缘此间，愿您运筹帷幄，万事顺遂 ——</p>
      </footer>
    </div>
  );
};

export default App;
