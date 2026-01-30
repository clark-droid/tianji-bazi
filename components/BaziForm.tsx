
import React, { useState } from 'react';
import { UserInput, TimePeriod } from '../types';
import { Sparkles, Calendar, Clock, User, Check } from 'lucide-react';

interface Props {
  onSubmit: (input: UserInput) => void;
  loading: boolean;
}

const BaziForm: React.FC<Props> = ({ onSubmit, loading }) => {
  const [formData, setFormData] = useState<UserInput>({
    name: '',
    birthDate: '',
    birthTime: '12:00',
    timePeriod: 'morning',
    isSpecificTime: false,
    gender: 'male',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  const periods: { value: TimePeriod; label: string; desc: string }[] = [
    { value: 'dawn', label: '凌晨', desc: '00:00 - 05:00' },
    { value: 'morning', label: '早上', desc: '05:00 - 09:00' },
    { value: 'noon', label: '中午', desc: '09:00 - 14:00' },
    { value: 'afternoon', label: '下午', desc: '14:00 - 18:00' },
    { value: 'evening', label: '晚上', desc: '18:00 - 24:00' },
  ];

  return (
    <div className="bg-white/90 backdrop-blur-md p-8 md:p-10 rounded-3xl shadow-2xl border border-red-100 max-w-xl w-full">
      <div className="flex flex-col items-center mb-10">
        <div className="bg-[#8B0000] p-3 rounded-2xl mb-4 shadow-lg shadow-red-200">
           <Sparkles className="text-white" size={24} />
        </div>
        <h2 className="text-4xl font-cursive text-[#8B0000] mb-2 tracking-wider">天机八字精批</h2>
        <p className="text-gray-400 text-sm tracking-widest">传统命理与 AI 深度融合</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        <div>
          <label className="flex items-center text-sm font-bold text-gray-700 mb-3">
            <User size={16} className="mr-2 text-[#8B0000]" /> 您的尊号
          </label>
          <input
            type="text"
            className="w-full px-5 py-3 rounded-xl border border-gray-100 bg-gray-50/50 focus:ring-2 focus:ring-[#8B0000]/20 focus:bg-white transition-all outline-none"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            placeholder="测算者姓名（选填）"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="flex items-center text-sm font-bold text-gray-700 mb-3">
              <Calendar size={16} className="mr-2 text-[#8B0000]" /> 出生日期
            </label>
            <input
              required
              type="date"
              className="w-full px-5 py-3 rounded-xl border border-gray-100 bg-gray-50/50 focus:ring-2 focus:ring-[#8B0000]/20 outline-none"
              value={formData.birthDate}
              onChange={(e) => setFormData({ ...formData, birthDate: e.target.value })}
            />
          </div>
          <div>
            <div className="flex justify-between items-center mb-3">
              <label className="flex items-center text-sm font-bold text-gray-700">
                <Clock size={16} className="mr-2 text-[#8B0000]" /> 出生时辰
              </label>
              <button
                type="button"
                onClick={() => setFormData({ ...formData, isSpecificTime: !formData.isSpecificTime })}
                className="text-[10px] text-[#8B0000] hover:underline"
              >
                {formData.isSpecificTime ? '我不记得具体时间' : '我有具体时间'}
              </button>
            </div>
            
            {formData.isSpecificTime ? (
              <input
                required
                type="time"
                className="w-full px-5 py-3 rounded-xl border border-gray-100 bg-gray-50/50 focus:ring-2 focus:ring-[#8B0000]/20 outline-none"
                value={formData.birthTime}
                onChange={(e) => setFormData({ ...formData, birthTime: e.target.value })}
              />
            ) : (
              <select
                className="w-full px-5 py-3 rounded-xl border border-gray-100 bg-gray-50/50 focus:ring-2 focus:ring-[#8B0000]/20 outline-none appearance-none"
                value={formData.timePeriod}
                onChange={(e) => setFormData({ ...formData, timePeriod: e.target.value as TimePeriod })}
              >
                {periods.map(p => (
                  <option key={p.value} value={p.value}>{p.label} ({p.desc})</option>
                ))}
              </select>
            )}
          </div>
        </div>

        <div>
          <label className="text-sm font-bold text-gray-700 mb-4 block">生之命格</label>
          <div className="flex gap-4">
            {(['male', 'female'] as const).map((g) => (
              <button
                key={g}
                type="button"
                onClick={() => setFormData({ ...formData, gender: g })}
                className={`flex-1 py-4 rounded-2xl border-2 transition-all flex items-center justify-center gap-2 ${
                  formData.gender === g
                    ? 'bg-[#8B0000] text-white border-[#8B0000] shadow-lg shadow-red-100'
                    : 'bg-white text-gray-500 border-gray-100 hover:border-[#8B0000]/30'
                }`}
              >
                {formData.gender === g && <Check size={16} />}
                <span className="font-bold">{g === 'male' ? '乾造 (男)' : '坤造 (女)'}</span>
              </button>
            ))}
          </div>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-gradient-to-r from-[#8B0000] to-[#5a0000] text-white font-bold py-5 rounded-2xl shadow-xl hover:shadow-2xl hover:-translate-y-0.5 transform active:scale-95 transition-all flex items-center justify-center gap-3 disabled:opacity-50"
        >
          {loading ? (
            <div className="animate-spin rounded-full h-6 w-6 border-2 border-white/30 border-t-white" />
          ) : (
            <>
              <span className="tracking-[0.5em] ml-2">窥探天机</span>
            </>
          )}
        </button>
      </form>
    </div>
  );
};

export default BaziForm;
