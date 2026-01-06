import React from 'react';

export const Header: React.FC = () => {
    return (
        <header className="bg-primary text-white py-5 px-6 md:px-12 flex justify-between items-start w-full relative z-50">
            <div className="flex flex-col leading-[0.8]">
                <span className="font-bold text-[42px] tracking-tighter">razem</span>
                <span className="text-xl font-medium tracking-wide">wrocław</span>
            </div>
            <div className="text-[10px] font-bold tracking-[0.2em] uppercase opacity-70 mt-2">
                PARTNERZY.PL
            </div>
        </header>
    );
};
