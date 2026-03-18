import React, { useState } from 'react';

export default function App() {
  const [amount, setAmount] = useState(1);
  const rate = 12800; // 1 USD = 12,800 UZS (misol uchun)

  return (
    <div className="min-h-screen bg-emerald-50 flex items-center justify-center p-6">
      <div className="bg-white p-8 rounded-3xl shadow-xl border-t-8 border-emerald-500 w-full max-w-sm">
        <h2 className="text-2xl font-black text-emerald-800 mb-6 text-center underline decoration-emerald-200">
          Valyuta Kursi 💸
        </h2>
        
        <div className="space-y-4">
          <div>
            <label className="block text-xs font-bold uppercase text-gray-400 mb-1">AQSH Dollari (USD)</label>
            <input 
              type="number" value={amount} onChange={(e) => setAmount(e.target.value)}
              className="w-full text-2xl font-bold p-3 bg-gray-50 border-2 border-gray-100 rounded-xl focus:border-emerald-400 outline-none transition"
            />
          </div>

          <div className="flex justify-center py-2 text-emerald-500">
            <span className="text-3xl animate-bounce">↓</span>
          </div>

          <div className="p-4 bg-emerald-500 rounded-2xl text-white shadow-lg shadow-emerald-200">
            <label className="block text-xs font-medium opacity-80 uppercase">O'zbek So'mi (UZS)</label>
            <div className="text-3xl font-black">
              {(amount * rate).toLocaleString()} <span className="text-lg font-normal">so'm</span>
            </div>
          </div>
        </div>

        <p className="mt-6 text-center text-gray-400 text-[10px]">
          Kurs: 1 USD = {rate.toLocaleString()} UZS
        </p>
      </div>
    </div>
  );
}