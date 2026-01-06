import React, { useState } from 'react';
import { Link } from 'react-router-dom';

export const DonationForm: React.FC = () => {
    const [amount, setAmount] = useState<string>('50');

    return (
        <div className="bg-white p-6 shadow-[0_4px_20px_rgba(0,0,0,0.1)] border border-gray-100 sticky top-8 rounded-sm">
            <div className="mb-8">
                <div className="flex justify-between items-baseline mb-3">
                    <span className="text-[28px] font-bold text-primary leading-none">2 573 zł</span>
                    <span className="text-xs text-gray-500 font-medium">z 10 000 zł</span>
                </div>
                <div className="w-full bg-[#F3F4F6] h-3 rounded-full mb-3 overflow-hidden">
                    <div className="bg-primary h-full rounded-full" style={{ width: '25%' }}></div>
                </div>
                <div className="text-xs font-bold text-gray-900">234 osób wsparło</div>
            </div>

            <div className="space-y-4">
                <div>
                    <label className="block text-[10px] font-bold mb-2 uppercase text-gray-500 tracking-wider">Dane kontaktowe</label>
                    <input type="email" placeholder="E-mail" className="w-full border border-gray-200 bg-white p-3 text-sm focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none transition-all mb-2 placeholder-gray-400 rounded-sm" />
                    <input type="tel" placeholder="Numer telefonu" className="w-full border border-gray-200 bg-white p-3 text-sm focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none transition-all placeholder-gray-400 rounded-sm" />
                </div>

                <div>
                    <label className="block text-[10px] font-bold mb-2 uppercase text-gray-500 tracking-wider">Wybierz kwotę wpłaty</label>
                    <div className="grid grid-cols-3 gap-2 mb-2">
                        {['20 zł', '50 zł', '100 zł'].map((val) => (
                            <button
                                key={val}
                                onClick={() => setAmount(val.replace(' zł', ''))}
                                className={`py-2 text-sm font-bold transition-all border rounded-sm ${amount === val.replace(' zł', '')
                                    ? 'bg-[#FDF2F8] border-primary text-primary shadow-sm'
                                    : 'bg-white border-gray-200 text-gray-700 hover:border-primary/50'
                                    }`}
                            >
                                {val}
                            </button>
                        ))}
                    </div>
                    <input
                        type="text"
                        placeholder="Inna kwota"
                        className="w-full border border-gray-200 bg-white p-3 text-sm focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none transition-all placeholder-gray-400 rounded-sm"
                    />
                </div>

                <div className="flex items-start gap-3 py-1">
                    <div className="relative flex items-center">
                        <input type="radio" checked className="w-4 h-4 accent-primary cursor-pointer" readOnly />
                    </div>
                    <p className="text-[10px] text-gray-500 leading-tight pt-0.5">
                        Wyrażam <a href="#" className="underline text-primary hover:text-primary/80">zgodę</a> na przetwarzanie moich danych osobowych.
                    </p>
                </div>

                <Link to="/wplac" className="block w-full bg-primary text-white font-bold py-4 hover:bg-[#5a0336] transition-colors uppercase tracking-widest text-[13px] shadow-lg shadow-primary/20 rounded-sm mt-2 text-center">
                    Wpłacam
                </Link>
            </div>
        </div>
    );
};
