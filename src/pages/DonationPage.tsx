import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CheckoutHeader } from '../components/CheckoutHeader';

const img1 = "http://localhost:3845/assets/77015ea4ae3088bae0b1c4630db7e508ae1ece6b.png";
const img2 = "http://localhost:3845/assets/7ac344c216551ff664f7ebb8aaa79eb71602722f.png"; // Santander
const img3 = "http://localhost:3845/assets/c4cc602bae6f141c1af403953062368d67df7e80.png"; // mBank
const img4 = "http://localhost:3845/assets/231caa79482607a78b43842469e498aa5378df24.png"; // ING
const img5 = "http://localhost:3845/assets/e4f8ac958a26ce97b58ab4a41dcab685ec6139c8.png"; // Millennium
const img6 = "http://localhost:3845/assets/d69f572a2098a0f1a614f6c141fdc752a4b6f522.png"; // Alior
const img7 = "http://localhost:3845/assets/148a911005ae70959027d2bb8d363b7773380243.png"; // BNP
const img8 = "http://localhost:3845/assets/797c9375c5df17420e129fb611a1a7ffb2fe2f84.png"; // Agnes (Credit Agricole)
const imgBp = "http://localhost:3845/assets/f643ea3b570189267708d3c39dd13442ce1a7c9b.png"; // PKO BP
const img10 = "http://localhost:3845/assets/3cb188f1f03bd94e98f45cd0ad2ee3e9a9f5e685.png"; // SGB
const img11 = "http://localhost:3845/assets/982587f203070c7cd17518d2856014975b4c2dea.png"; // Velo
const img12 = "http://localhost:3845/assets/3fd92d3315f3e641eb34149b8ef96558f164abd8.png"; // Pocztowy
const img13 = "http://localhost:3845/assets/7a2034343a6c3a5cada3ca731c884d853982f34e.png"; // BOŚ

const banks = [
    { name: 'Bank Polski', logo: imgBp },
    { name: 'Bank Pekao', logo: img1 },
    { name: 'Santander', logo: img2 },
    { name: 'mBank', logo: img3 },
    { name: 'ING', logo: img4 },
    { name: 'Millennium', logo: img5 },
    { name: 'Alior Bank', logo: img6 },
    { name: 'BNP Paribas', logo: img7 },
    { name: 'Credit Agricole', logo: img8 },
    { name: 'SGB', logo: img10 },
    { name: 'Velo Bank', logo: img11 },
    { name: 'Pocztowy', logo: img12 },
    { name: 'BOŚ', logo: img13 },
    { name: 'Nest Bank', logo: null }, // Missing logo
    { name: 'Citi Handlowy', logo: null }, // Missing logo
    { name: 'Plus Bank', logo: null }, // Missing logo
    { name: 'Raiffeisen', logo: null }, // Missing logo
    { name: 'Inny Bank', logo: null }
];

export const DonationPage: React.FC = () => {
    const [amount, setAmount] = useState('150');
    const [customAmount, setCustomAmount] = useState('');
    const [donationType, setDonationType] = useState<'monthly' | 'one-time'>('monthly');
    const navigate = useNavigate();

    const handleDonate = () => {
        navigate('/przelew');
    };

    const handleAmountSelect = (value: string) => {
        setAmount(value);
        setCustomAmount('');
    };

    const handleCustomAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setCustomAmount(e.target.value);
        setAmount('');
    };

    return (
        <div className="min-h-screen bg-[#F8F9FA] font-sans text-text">
            <CheckoutHeader />

            <main className="max-w-[1440px] mx-auto px-4 md:px-8 xl:px-12 py-12">
                <div className="flex flex-col lg:flex-row gap-16">
                    {/* Left Column - Main Content */}
                    <div className="flex-1 max-w-[880px]">
                        <h1 className="text-[44px] leading-none font-black text-primary uppercase mb-3 tracking-tighter">
                            WPŁATA NA OKRĘG WROCŁAWSKI
                        </h1>
                        <div className="flex items-center gap-2.5 mb-12">
                            <div className="bg-[#476E1F]/10 p-1 rounded-full">
                                <svg className="w-4 h-4 text-[#476E1F]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                                </svg>
                            </div>
                            <span className="text-[13px] text-gray-600 font-medium">
                                Oficjalna zbiórka <span className="font-bold text-primary">Okręgu Wrocławskiego</span> Partii Razem wpisanej do <span className="font-bold text-primary">Rejestru Partii Politycznych</span>
                            </span>
                        </div>

                        {/* Section 1: Amount */}
                        <div className="bg-white p-8 md:p-10 mb-8 shadow-[0_4px_20px_-10px_rgba(0,0,0,0.05)] border border-gray-100 rounded-sm">
                            <h2 className="text-2xl font-bold mb-8 text-gray-900 tracking-tight">Wybierz ile chcesz wpłacić</h2>
                            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-5 gap-3">
                                {['1000', '500', '300', '200', '150', '100', '70', '55', '35', '25'].map((val) => (
                                    <button
                                        key={val}
                                        onClick={() => handleAmountSelect(val)}
                                        className={`relative h-[72px] text-xl font-bold transition-all border-2 rounded-sm
                                            ${amount === val
                                                ? 'border-primary text-primary bg-primary/5'
                                                : 'border-gray-200 text-gray-600 hover:border-primary/50 hover:bg-gray-50'}`}
                                    >
                                        {val} zł
                                        {val === '100' && (
                                            <span className="absolute -top-2.5 left-1/2 -translate-x-1/2 bg-primary text-white text-[9px] uppercase font-bold py-0.5 px-2 rounded-sm tracking-widest shadow-sm">Popularne</span>
                                        )}
                                    </button>
                                ))}
                                <div className={`relative h-[72px] col-span-2 sm:col-span-2 lg:col-span-2 border-2 rounded-sm transition-all focus-within:border-primary focus-within:ring-1 focus-within:ring-primary/20 ${customAmount ? 'border-primary bg-primary/5' : 'border-gray-200'}`}>
                                    <input
                                        type="text"
                                        value={customAmount}
                                        onChange={handleCustomAmountChange}
                                        className="w-full h-full text-center text-xl font-bold focus:outline-none bg-transparent placeholder:text-gray-400 text-primary"
                                        placeholder="inna kwota"
                                    />
                                    {customAmount && <span className="absolute right-6 top-1/2 -translate-y-1/2 font-bold text-primary">zł</span>}
                                </div>
                            </div>
                        </div>

                        {/* Section 2: Type */}
                        <div className="bg-white p-8 md:p-10 mb-8 shadow-[0_4px_20px_-10px_rgba(0,0,0,0.05)] border border-gray-100 rounded-sm">
                            <h2 className="text-2xl font-bold mb-8 text-gray-900 tracking-tight">Rodzaj wpłaty</h2>
                            <div className="flex flex-col sm:flex-row gap-4 mb-8">
                                <button
                                    onClick={() => setDonationType('monthly')}
                                    className={`flex-1 py-5 text-center font-bold text-lg border-2 rounded-sm transition-all ${donationType === 'monthly' ? 'border-primary text-primary bg-primary/5 shadow-sm' : 'border-gray-200 text-gray-500 hover:border-gray-300'}`}
                                >
                                    Zlecenie stałe
                                </button>
                                <button
                                    onClick={() => setDonationType('one-time')}
                                    className={`flex-1 py-5 text-center font-bold text-lg border-2 rounded-sm transition-all ${donationType === 'one-time' ? 'border-primary text-primary bg-primary/5 shadow-sm' : 'border-gray-200 text-gray-500 hover:border-gray-300'}`}
                                >
                                    Przelew jednorazowy
                                </button>
                            </div>
                            <div className="flex items-start gap-4 p-5 bg-[#476E1F]/5 rounded-sm border border-[#476E1F]/10">
                                <div className="bg-[#476E1F] p-1.5 rounded-full mt-0.5 text-white">
                                    <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                                    </svg>
                                </div>
                                <p className="text-[13px] leading-relaxed text-gray-700">
                                    <span className="font-bold text-[#476E1F] block mb-1">Dlaczego zlecenie stałe?</span>
                                    <span className="font-bold text-gray-900">Stałe, comiesięczne wpłaty – nawet drobne</span> – pozwalają nam planować długofalowe działania. Dzięki regularnym wpływom możemy szybciej reagować na kryzysy lokatorskie i wspierać osoby wykluczone. Twoje wsparcie buduje solidarne miasto.
                                </p>
                            </div>
                        </div>

                        {/* Section 3: Banks */}
                        <div className="bg-white p-8 md:p-10 mb-8 shadow-[0_4px_20px_-10px_rgba(0,0,0,0.05)] border border-gray-100 rounded-sm">
                            <h2 className="text-2xl font-bold mb-8 text-gray-900 tracking-tight">Wybierz swój bank</h2>
                            <div className="grid grid-cols-2 min-[480px]:grid-cols-3 sm:grid-cols-4 lg:grid-cols-6 gap-3">
                                {banks.map(bank => (
                                    <button key={bank.name} className="h-14 border border-gray-200 rounded-sm hover:border-primary hover:bg-primary/5 transition-all flex items-center justify-center px-2 group bg-white overflow-hidden relative">
                                        {bank.logo ? (
                                            <img src={bank.logo} alt={bank.name} className="h-full w-full object-contain p-2 grayscale group-hover:grayscale-0 transition-all opacity-80 group-hover:opacity-100" />
                                        ) : (
                                            <span className="text-[11px] font-bold text-gray-500 uppercase text-center group-hover:text-primary transition-colors">{bank.name}</span>
                                        )}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Section 4: Personal Info */}
                        <div className="bg-white p-8 md:p-10 mb-8 shadow-[0_4px_20px_-10px_rgba(0,0,0,0.05)] border border-gray-100 rounded-sm">
                            <h2 className="text-2xl font-bold mb-8 text-gray-900 tracking-tight">Dane wpłacającego</h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                <div className="relative group">
                                    <label className="absolute -top-2.5 left-3 bg-white px-1 text-[11px] font-bold text-gray-500 uppercase tracking-wide group-focus-within:text-primary transition-colors">E-mail</label>
                                    <input type="email" className="w-full border border-gray-300 rounded-sm p-4 text-base font-medium focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all placeholder:text-gray-300" placeholder="twoj@email.com" defaultValue="kontakt@jakubnowak.eu" />
                                </div>
                                <div className="relative group">
                                    <label className="absolute -top-2.5 left-3 bg-white px-1 text-[11px] font-bold text-gray-500 uppercase tracking-wide group-focus-within:text-primary transition-colors">Numer telefonu</label>
                                    <input type="tel" className="w-full border border-gray-300 rounded-sm p-4 text-base font-medium focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all placeholder:text-gray-300" placeholder="+48 000 000 000" defaultValue="+48 505 918 833" />
                                </div>
                            </div>
                        </div>

                        {/* Section 5: Consents */}
                        <div className="bg-white p-8 md:p-10 mb-8 shadow-[0_4px_20px_-10px_rgba(0,0,0,0.05)] border border-gray-100 rounded-sm">
                            <h2 className="text-2xl font-bold mb-8 text-gray-900 tracking-tight">Zgody formalne</h2>
                            <div className="space-y-5">
                                <label className="flex items-center gap-3 cursor-pointer group">
                                    <input type="checkbox" className="w-5 h-5 accent-primary border-gray-300 rounded cursor-pointer group-hover:shadow-sm" />
                                    <span className="text-xs font-bold text-gray-900 uppercase tracking-wide group-hover:text-primary transition-colors">Zaznacz wszystko</span>
                                </label>

                                <div className="flex items-start gap-3">
                                    <div className="w-5 h-5 flex-shrink-0 mt-0.5 bg-primary rounded flex items-center justify-center">
                                        <svg className="w-3.5 h-3.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>
                                    </div>
                                    <label className="text-xs text-gray-900">
                                        <span className="font-bold">Akceptuję regulamin i wyrażam zgodę na przetwarzanie moich danych osobowych</span> <span className="text-red-500">*</span>
                                        <br /><a href="#" className="underline text-primary">Regulamin darowizn na cele statutowe Okręgu Wrocławskiego Partii Razem</a>
                                    </label>
                                </div>

                                <div className="flex items-start gap-3">
                                    <div className="w-5 h-5 flex-shrink-0 mt-0.5 bg-primary rounded flex items-center justify-center">
                                        <svg className="w-3.5 h-3.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>
                                    </div>
                                    <label className="text-xs text-gray-900">
                                        <span className="font-bold">Administratorem danych osobowych jest Partia Razem</span> z siedzibą ul. Nowy Świat 27/1, 00-029 Warszawa. Dane podane w formularzu będą przetwarzane w celu spełnienia obowiązku prowadzenia dokumentacji księgowej zgodnie z zasadami określonymi w naszej <a href="#" className="underline text-primary font-bold">Polityce prywatności.</a> <span className="text-red-500">*</span>
                                    </label>
                                </div>

                                {['Wpłaty mogą być dokonywane wyłącznie przez osoby fizyczne mające stałe miejsce zamieszkania w Polsce i posiadające polskie obywatelstwo.', 'Łączna suma wpłat na cele statutowe nie może przekroczyć 69 990 zł na osobę w ciągu roku kalendarzowego.', 'Informuj mnie o działaniach Okręgu Wrocławskiego Partii Razem'].map((text, idx) => (
                                    <div key={idx} className="flex items-start gap-3">
                                        <input type="checkbox" className="w-5 h-5 flex-shrink-0 mt-0.5 accent-primary border-gray-300 rounded cursor-pointer" />
                                        <label className="text-xs text-slategray cursor-pointer leading-relaxed">
                                            <span className="font-bold text-gray-900">{text.split(' ').slice(0, 5).join(' ')}</span> {text.split(' ').slice(5).join(' ')} {idx !== 2 && <span className="text-red-500">*</span>}
                                            {idx === 0 && <span className="block text-gray-500 mt-1 font-normal">Wpłaty można realizować jedynie przelewem bankowym z konta osobistego (nie firmowego).</span>}
                                            {idx === 2 && <span className="block text-gray-500 mt-1 font-normal">Wyrażam zgodę na przetwarzanie adresu email w celu otrzymywania wiadomości od Okręgu Wrocławskiego Partii Razem, informacji o jego działaniach oraz kampaniach. Zgoda może być wycofana w każdej chwili.</span>}
                                        </label>
                                    </div>
                                ))}

                                <button
                                    onClick={handleDonate}
                                    className="w-full bg-primary text-white font-bold py-5 px-12 uppercase hover:bg-[#5a0336] transition-all tracking-[0.15em] text-sm shadow-[0_4px_14px_0_rgba(114,5,70,0.3)] rounded-sm mt-8 mb-12 hover:shadow-none hover:translate-y-0.5">
                                    Wpłacam
                                </button>
                            </div>
                        </div>

                    </div>


                    {/* Right Column - Summary Sticky */}
                    <div className="lg:w-[373px] hidden lg:block">
                        <div className="sticky top-[120px]">
                            <div className="bg-white p-9 pb-12 relative overflow-hidden min-h-[440px] rounded-sm shadow-[0_4px_30px_rgba(0,0,0,0.08)] border border-gray-100">
                                {/* Background Image placeholder if needed, usually abstract shapes */}
                                <div className="relative z-10 flex flex-col h-full">
                                    <div className="mb-0">
                                        <div className="h-[190px] w-full bg-gray-100 mb-8 overflow-hidden rounded-sm relative">
                                            {/* Abstract shape from Figma would go here. Using a subtle gradient placeholder for now to match 'Container 1' */}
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
