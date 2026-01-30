
import React from 'react';
import { BaziData, AnalysisResult } from '../types';
import { Scroll, Award, Heart, Shield, RefreshCw, Fingerprint, Quote, Sparkles, MessageCircle, Activity } from 'lucide-react';

interface Props {
  bazi: BaziData;
  analysis: AnalysisResult;
  onReset: () => void;
}

const WUXING_COLORS: Record<string, { bg: string; text: string; bar: string }> = {
  '金': { bg: 'bg-gray-100', text: 'text-gray-600', bar: 'bg-gradient-to-r from-gray-300 to-gray-400' },
  '木': { bg: 'bg-green-50', text: 'text-green-700', bar: 'bg-gradient-to-r from-green-400 to-green-600' },
  '水': { bg: 'bg-blue-50', text: 'text-blue-700', bar: 'bg-gradient-to-r from-blue-400 to-blue-600' },
  '火': { bg: 'bg-red-50', text: 'text-red-700', bar: 'bg-gradient-to-r from-red-400 to-red-600' },
  '土': { bg: 'bg-yellow-50', text: 'text-yellow-700', bar: 'bg-gradient-to-r from-yellow-400 to-yellow-600' },
};

const BaziResult: React.FC<Props> = ({ bazi, analysis, onReset }) => {
  return (
    <div className="max-w-4xl w-full mx-auto space-y-12 animate-in fade-in slide-in-from-bottom-10 duration-1000">
      {/* 顶部干支 */}
      <div className="grid grid-cols-4 gap-4 md:gap-8">
        {[
          { label: '时柱', val: bazi.hourPillar, wx: bazi.wuxing[3] },
          { label: '日柱', val: bazi.dayPillar, wx: bazi.wuxing[2] },
          { label: '月柱', val: bazi.monthPillar, wx: bazi.wuxing[1] },
          { label: '年柱', val: bazi.yearPillar, wx: bazi.wuxing[0] },
        ].map((item, idx) => (
          <div key={idx} className="bg-white p-6 rounded-[2rem] shadow-sm border border-red-50 text-center relative overflow-hidden group hover:border-[#8B0000]/30 transition-all duration-300">
            <div className="absolute -top-1 -right-1">
               <span className="text-[10px] bg-[#8B0000] text-white px-2 py-0.5 rounded-bl-xl font-bold">{item.wx}</span>
            </div>
            <span className="text-xs text-gray-400 mb-2 block tracking-[0.2em]">{item.label}</span>
            <span className="text-4xl font-bold font-cursive text-[#8B0000] tracking-widest">{item.val}</span>
          </div>
        ))}
      </div>

      {/* 命盘卡片 */}
      <div className="bg-gradient-to-br from-[#8B0000] via-[#5a0000] to-[#2a0000] text-white p-10 md:p-14 rounded-[3rem] shadow-2xl relative overflow-hidden">
        <div className="absolute right-[-40px] top-[-40px] opacity-[0.05] rotate-12 scale-150 pointer-events-none">
            <Fingerprint size={350} />
        </div>
        <div className="relative z-10 flex flex-col md:flex-row justify-between items-center gap-12">
          <div className="text-center md:text-left space-y-3">
            <div className="inline-flex items-center gap-2 bg-[#FFD700] text-[#8B0000] text-[11px] font-black px-4 py-1.5 rounded-full mb-3 shadow-lg shadow-black/20">
              <Sparkles size={12} />
              天命玄机 · 乾坤定数
            </div>
            <p className="text-4xl font-bold tracking-tight font-serif">{bazi.lunarDate}</p>
            <p className="text-sm opacity-60 tracking-[0.2em] font-light">公历：{bazi.solarDate}</p>
          </div>
          <div className="flex gap-8">
            <div className="bg-white/5 backdrop-blur-2xl px-10 py-7 rounded-[2.5rem] border border-white/10 text-center shadow-inner group hover:bg-white/10 transition-colors">
              <p className="text-[11px] text-[#FFD700] mb-3 uppercase tracking-[0.2em] opacity-80">日元精气</p>
              <p className="text-5xl font-bold font-cursive">{bazi.dayMaster}</p>
            </div>
            <div className="bg-white/5 backdrop-blur-2xl px-10 py-7 rounded-[2.5rem] border border-white/10 text-center shadow-inner group hover:bg-white/10 transition-colors">
              <p className="text-[11px] text-[#FFD700] mb-3 uppercase tracking-[0.2em] opacity-80">本命造化</p>
              <p className="text-5xl font-bold font-cursive">{bazi.gender === 'male' ? '乾' : '坤'}</p>
            </div>
          </div>
        </div>
      </div>

      {/* 五行占比 */}
      <div className="bg-white p-10 md:p-12 rounded-[3.5rem] shadow-sm border border-red-50">
        <div className="flex items-center gap-4 mb-10">
          <div className="p-4 rounded-2xl bg-red-50 shadow-sm text-[#8B0000]">
            <Activity size={24} />
          </div>
          <h3 className="text-2xl font-black text-gray-800 tracking-tight">五行能量分布</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
          {Object.entries(bazi.wuxingStats).map(([element, count]) => {
            const percentage = (count / 8) * 100;
            const colors = WUXING_COLORS[element];
            return (
              <div key={element} className={`${colors.bg} p-6 rounded-[2rem] border border-transparent hover:border-white/20 transition-all flex flex-col items-center text-center shadow-sm group`}>
                <span className={`text-2xl font-bold mb-1 ${colors.text}`}>{element}</span>
                <span className="text-xs text-gray-400 mb-4 tracking-tighter uppercase font-medium">{count} 字</span>
                <div className="w-full bg-white/50 h-24 rounded-full relative overflow-hidden flex flex-col justify-end">
                   <div 
                    className={`w-full ${colors.bar} transition-all duration-1000 ease-out`}
                    style={{ height: `${percentage}%` }}
                   ></div>
                </div>
                <span className={`mt-4 font-black text-lg ${colors.text}`}>{Math.round(percentage)}%</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* 分析模块 */}
      <div className="grid grid-cols-1 gap-12">
        <AnalysisCard
          icon={<Scroll className="text-orange-600" />}
          title="本命格局与性格验点"
          content={analysis.destiny}
          accent="border-orange-100"
          bg="bg-orange-50/50"
        />
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <AnalysisCard
            icon={<Award className="text-blue-600" />}
            title="事业契机与财富运筹"
            content={analysis.career}
            accent="border-blue-100"
            bg="bg-blue-50/50"
          />
          <AnalysisCard
            icon={<Heart className="text-red-500" />}
            title="情感归宿与姻缘真意"
            content={analysis.marriage}
            accent="border-red-100"
            bg="bg-red-50/50"
          />
        </div>

        <AnalysisCard
          icon={<Shield className="text-green-600" />}
          title="五行流转与化解方略"
          content={analysis.wuxingAnalysis}
          accent="border-green-100"
          bg="bg-green-50/50"
        />
      </div>

      <div className="flex flex-col items-center gap-8 pb-32">
        <button
          onClick={onReset}
          className="group relative flex items-center gap-4 px-16 py-6 bg-white text-[#8B0000] border border-red-100 rounded-full font-bold shadow-2xl hover:shadow-red-200 hover:bg-[#8B0000] hover:text-white transition-all duration-700 transform hover:-translate-y-1 active:scale-95 overflow-hidden"
        >
          <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-10 transition-opacity"></div>
          <RefreshCw size={22} className="group-hover:rotate-180 transition-transform duration-700" />
          <span className="text-xl tracking-[0.2em]">重启天机 · 再次推演</span>
        </button>
        <p className="text-xs text-gray-400 font-light italic tracking-[0.3em]">—— “君子知命而立，顺时而动，不忧不惧” ——</p>
      </div>
    </div>
  );
};

const AnalysisCard: React.FC<{ icon: React.ReactNode; title: string; content: string; accent: string; bg: string }> = ({ icon, title, content, accent, bg }) => {
  // 提取四字总结
  const titleMatch = content.match(/【(.*?)】/);
  const mainTitle = titleMatch ? titleMatch[1] : "";
  
  // 分割专业解析与浅白解析
  const parts = content.split(/【浅白解析】/);
  const proPart = parts[0].replace(/【.*?】/, "").trim();
  const simplePart = parts[1]?.trim() || "";

  return (
    <div className={`bg-white p-10 md:p-14 rounded-[3.5rem] shadow-sm border ${accent} flex flex-col h-full hover:shadow-2xl hover:shadow-gray-100 transition-all duration-500 relative group`}>
      {/* 头部标题区 */}
      <div className="flex items-center justify-between mb-12">
        <div className="flex items-center gap-6">
          <div className={`p-5 rounded-2xl ${bg} shadow-sm group-hover:scale-110 transition-transform duration-500`}>{icon}</div>
          <h3 className="text-2xl font-black text-gray-800 tracking-tight">{title}</h3>
        </div>
        {mainTitle && (
          <div className="px-5 py-2 bg-[#8B0000]/5 text-[#8B0000] rounded-full text-sm font-black border border-[#8B0000]/10 tracking-widest shadow-sm">
            {mainTitle}
          </div>
        )}
      </div>
      
      {/* 内容主体 */}
      <div className="flex-1 space-y-10">
        {/* 专业解析区 */}
        <div className="space-y-6">
          {proPart.split('\n').filter(l => l.trim()).map((line, i) => {
            const isPoint = line.match(/^\d\./) || line.includes('【');
            return (
              <div key={i} className={`flex gap-4 group/line ${isPoint ? "bg-[#fdfaf6] p-6 rounded-[2rem] border-l-4 border-[#8B0000] font-medium text-gray-900 shadow-sm" : "px-4 opacity-90 leading-relaxed font-serif text-gray-700"}`}>
                {isPoint ? (
                  <Sparkles size={18} className="text-[#8B0000]/40 shrink-0 mt-1.5" />
                ) : (
                  <Quote size={18} className="text-[#8B0000]/10 shrink-0 mt-1" />
                )}
                <p className="flex-1 whitespace-pre-wrap">{line}</p>
              </div>
            );
          })}
        </div>

        {/* 浅白解析区 - 视觉强调 */}
        {simplePart && (
          <div className="mt-8 pt-10 border-t border-dashed border-gray-100">
            <div className="bg-[#8B0000]/5 rounded-[2.5rem] p-8 md:p-10 relative overflow-hidden group/simple transition-colors hover:bg-[#8B0000]/10">
              <div className="absolute right-[-10px] bottom-[-10px] text-[#8B0000]/5 -rotate-12 group-hover/simple:scale-110 transition-transform">
                <MessageCircle size={120} />
              </div>
              <div className="relative z-10">
                <div className="flex items-center gap-2 mb-4 text-[#8B0000] font-bold text-sm tracking-widest uppercase">
                  <div className="w-6 h-[2px] bg-[#8B0000]/20"></div>
                  浅白解析 · 听句大白话
                </div>
                <p className="text-gray-800 leading-loose text-[1.05rem] font-medium whitespace-pre-wrap">
                  {simplePart}
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default BaziResult;
