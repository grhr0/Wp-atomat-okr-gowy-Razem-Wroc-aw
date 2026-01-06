import React from 'react';
import { Link } from 'react-router-dom';

export const CheckoutHeader: React.FC = () => {
    return (
        <div className="border-b border-gray-200 bg-white sticky top-0 z-50">
            <div className="max-w-[1440px] mx-auto px-4 md:px-8 xl:px-[120px] h-[108px] flex items-center justify-between">
                <div className="flex items-center gap-10">
                    <div className="flex flex-col leading-[0.8] scale-110 origin-left">
                        <span className="text-[28px] font-black tracking-tighter text-primary">razem</span>
                        <span className="text-[14px] font-medium tracking-wide ml-[2px]">wrocław</span>
                    </div>
                    <Link to="/" className="group flex items-center gap-3 text-[16px] font-bold text-gray-500 hover:text-primary transition-colors ml-8">
                        <div className="w-6 h-6 flex items-center justify-center -ml-1 group-hover:-translate-x-1 transition-transform">
                            <svg width="8" height="14" viewBox="0 0 6 10" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-2.5 h-auto">
                                <path d="M5 9L1 5L5 1" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                        </div>
                        Powrót
                    </Link>
                </div>

                <div className="flex items-center gap-2 text-[#476E1F]">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <rect x="5" y="11" width="14" height="10" rx="2" stroke="currentColor" strokeWidth="2" />
                        <path d="M8 11V7C8 4.79086 9.79086 3 12 3C14.2091 3 16 4.79086 16 7V11" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                        <path d="M12 15V17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                    </svg>
                    <span className="text-[14px] font-semibold tracking-tight">Bezpieczne połączenie</span>
                </div>
            </div>
        </div>
    );
};
