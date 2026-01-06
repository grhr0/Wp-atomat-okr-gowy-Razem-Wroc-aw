import React, { useEffect } from 'react';
import confetti from 'canvas-confetti';
import { CheckoutHeader } from '../components/CheckoutHeader';

const imgSuccesAnimation = "http://localhost:3845/assets/fbf36a02af47a89ea97fc92556eee5e2b8085d0a.png";
// const imgShareIcon = "http://localhost:3845/assets/9be59a06e064068bca31e31d218eb56724fc317b.svg"; 
// const imgArrowBack = "http://localhost:3845/assets/717becfb12bd51432e7122e379768f511817e74b.svg";

export const DonationSuccessPage: React.FC = () => {
    useEffect(() => {
        const duration = 3000;
        const end = Date.now() + duration;

        const frame = () => {
            confetti({
                particleCount: 2,
                angle: 60,
                spread: 55,
                origin: { x: 0 },
                colors: ['#720546', '#E91E63', '#9C27B0']
            });
            confetti({
                particleCount: 2,
                angle: 120,
                spread: 55,
                origin: { x: 1 },
                colors: ['#720546', '#E91E63', '#9C27B0']
            });

            if (Date.now() < end) {
                requestAnimationFrame(frame);
            }
        };

        frame();
    }, []);

    return (
        <div className="min-h-screen bg-[#F8F9FA] font-sans text-text">
            <CheckoutHeader />

            <main className="max-w-[1440px] mx-auto px-4 md:px-8 xl:px-12 py-12">
                <div className="flex flex-col lg:flex-row gap-16">
                    {/* Left Column - Main Content */}
                    <div className="flex-1 max-w-[880px]">
                        <div className="mb-8">
                            <a href="/" className="inline-flex items-center gap-2 text-sm font-bold text-gray-500 hover:text-primary transition-colors uppercase tracking-wide">
                                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                                </svg>
                                Wróć do strony głównej
                            </a>
                        </div>

                        <div className="bg-white p-8 md:p-12 mb-8 shadow-[0_4px_20px_-10px_rgba(0,0,0,0.05)] border border-gray-100 rounded-sm overflow-hidden relative">
                            <div className="flex flex-col items-center text-center">
                                <div className="max-w-[600px] w-full mb-8">
                                    {/* Animation plays over the interface */}
                                </div>

                                <h1 className="text-[32px] md:text-[40px] leading-tight font-black text-gray-900 mb-6 tracking-tight">
                                    Dziękujemy za Twoje wsparcie!
                                </h1>

                                <p className="text-lg text-gray-600 leading-relaxed max-w-[700px] mb-12">
                                    Twoja wpłata pomaga nam budować solidarne miasto i wspierać tych, którzy tego najbardziej potrzebują. Dzięki Tobie możemy działać skuteczniej.
                                </p>

                                <div className="w-full max-w-[680px] bg-gray-50 border border-gray-200 rounded-sm p-8 flex flex-col md:flex-row items-center justify-between gap-6">
                                    <div className="text-left">
                                        <p className="text-lg font-bold text-gray-900 mb-1">Zbiórka została udostępniona</p>
                                        <p className="text-3xl font-black text-primary">123 razy</p>
                                    </div>

                                    <button className="flex items-center gap-3 bg-white border-2 border-primary/10 hover:border-primary text-primary font-bold py-3 px-8 rounded-sm transition-all hover:bg-primary/5 uppercase tracking-wide text-sm shadow-sm hover:shadow-md">
                                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                                            <path d="M18 16.08c-.76 0-1.44.3-1.96.77L8.91 12.7c.05-.23.09-.46.09-.7s-.04-.47-.09-.7l7.05-4.11c.54.5 1.25.81 2.04.81 1.66 0 3-1.34 3-3s-1.34-3-3-3-3 1.34-3 3c0 .24.04.47.09.7L8.04 9.81C7.5 9.31 6.79 9 6 9c-1.66 0-3 1.34-3 3s1.34 3 3 3c.79 0 1.5-.31 2.04-.81l7.12 4.16c-.05.21-.08.43-.08.65 0 1.61 1.31 2.92 2.92 2.92 1.61 0 2.92-1.31 2.92-2.92s-1.31-2.92-2.92-2.92z" />
                                        </svg>
                                        Udostępnij
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right Column - Summary Sticky */}
                    <div className="lg:w-[373px] hidden lg:block">
                        <div className="sticky top-[120px]">
                            <div className="bg-white p-9 pb-12 relative overflow-hidden min-h-[440px] rounded-sm shadow-[0_4px_30px_rgba(0,0,0,0.08)] border border-gray-100">
                                <div className="relative z-10 flex flex-col h-full">
                                    <div className="mb-0">
                                        <div className="h-[190px] w-full bg-gray-100 mb-8 overflow-hidden rounded-sm relative">
                                            <div className="w-full h-full bg-gradient-to-br from-gray-50 to-gray-200 opacity-50"></div>
                                        </div>
                                    </div>

                                    <div className="mt-auto">
                                        <h4 className="font-['Figtree'] text-[24px] font-medium mb-6 leading-[1.1] text-black">Wesprzyj okręg wrocławski Partii Razem</h4>
                                        <div className="flex items-baseline gap-2 mb-3">
                                            <span className="text-[32px] font-medium text-[#720546] tracking-tight">2 573 zł</span>
                                            <span className="text-[18px] text-black font-normal">z 10 000 zł</span>
                                        </div>
                                        <div className="w-full h-[8px] bg-gray-100 rounded-full overflow-hidden border border-gray-200 relative">
                                            <div className="absolute left-0 top-0 h-full bg-[#720546] w-[73px] rounded-full"></div>
                                        </div>
                                        <p className="text-left text-[14px] mt-2 text-[#8E8E8E] font-medium ml-[60px]">10%</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
};
