import React from 'react';

export const Footer: React.FC = () => {
    return (
        <footer className="bg-[#F8F9FA] text-xs py-20 px-6 md:px-12 border-t border-gray-200">
            <div className="max-w-[1440px] mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
                <div className="lg:col-span-1">
                    <h3 className="font-bold mb-1 text-[42px] leading-[0.8] tracking-tighter text-primary">razem</h3>
                    <span className="text-[22px] font-medium tracking-wide block">wrocław</span>
                </div>
                <div>
                    <h4 className="font-bold mb-6 uppercase tracking-[0.15em] text-gray-400 text-[10px]">Dane Okręgu</h4>
                    <div className="space-y-1 text-gray-600">
                        <p className="font-bold text-gray-900">Okręg Wrocławski Partii Razem</p>
                        <p>ul. Wolności 7/201</p>
                        <p>50-071 Wrocław</p>
                        <p>NIP: 897 184 23 98</p>
                    </div>
                </div>
                <div>
                    <h4 className="font-bold mb-6 uppercase tracking-[0.15em] text-gray-400 text-[10px]">Zespół</h4>
                    <div className="mb-4">
                        <p className="font-bold text-gray-900">Rzeczniczka Prasowa</p>
                        <p className="text-gray-600">Anna Kowalska</p>
                    </div>
                    <div>
                        <p className="font-bold text-gray-900">Zarząd Okręgu</p>
                        <p className="text-gray-600">zwr@partiarazem.pl</p>
                    </div>
                </div>
                <div>
                    <h4 className="font-bold mb-6 uppercase tracking-[0.15em] text-gray-400 text-[10px]">Kontakt</h4>
                    <p className="font-bold text-gray-900 mb-1">E-mail</p>
                    <a href="mailto:wroclaw@partiarazem.pl" className="text-primary hover:underline font-medium text-lg">wroclaw@partiarazem.pl</a>

                    <h4 className="font-bold mt-6 mb-6 uppercase tracking-[0.15em] text-gray-400 text-[10px]">Media</h4>
                    <div className="flex gap-3">
                        {['fb', 'tw', 'ig', 'yt'].map(platform => (
                            <a key={platform} href="#" className="w-8 h-8 flex items-center justify-center bg-gray-200 rounded-full hover:bg-primary hover:text-white transition-colors">
                                {/* Placeholder icon */}
                                <span className="uppercase text-[10px] font-bold">{platform}</span>
                            </a>
                        ))}
                    </div>
                </div>
            </div>
            <div className="max-w-[1440px] mx-auto mt-20 pt-8 border-t border-gray-200 text-gray-400 text-[10px] flex flex-wrap gap-8 uppercase tracking-[0.1em] font-bold">
                <a href="#" className="hover:text-primary">Polityka prywatności</a>
                <a href="#" className="hover:text-primary">Deklaracja dostępności</a>
                <span className="ml-auto opacity-50">&copy; 2026 Razem Wrocław</span>
            </div>
        </footer>
    );
};
