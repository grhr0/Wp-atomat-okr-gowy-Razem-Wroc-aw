import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CheckoutHeader } from '../components/CheckoutHeader';

const imgContentCopy = "http://localhost:3845/assets/66702ac7ce253ec8967202ec8aafb94cb217e965.svg";
const imgMbankLogo = "http://localhost:3845/assets/c4cc602bae6f141c1af403953062368d67df7e80.png"; // Reused mBank logo
const imgTouchApp = "http://localhost:3845/assets/31b6bf2f90e4df4a80b12321eca269c4398adac4.svg"; // Hand icon

export const TransferDetailsPage: React.FC = () => {
    const navigate = useNavigate();
    const [copiedField, setCopiedField] = useState<string | null>(null);

    const transferData = {
        accountNumber: '41 1240 1037 1111 0010 6408 8296',
        title: 'Darowizna na okręg wrocławski Partii Razem 482745',
        recipient: 'Partia Razem',
        address: 'ul. Nowy Świat 27/1',
        zipCity: '00-029 Warszawa'
    };

    const handleCopy = (text: string, field: string) => {
        navigator.clipboard.writeText(text);
        setCopiedField(field);
        setTimeout(() => setCopiedField(null), 2000);
    };

    return (
        <div className="min-h-screen bg-[#F8F9FA] font-sans text-text">
            <CheckoutHeader />

            <main className="max-w-[700px] mx-auto px-4 py-12 flex flex-col gap-8">

                {/* Step 1: Login */}
                <div className="bg-white p-8 rounded-sm shadow-[0_4px_20px_-10px_rgba(0,0,0,0.05)] border border-gray-100">
                    <p className="text-base text-gray-900 font-medium">
                        1. Zaloguj się do serwisu: <a href="https://online.mbank.pl/" target="_blank" rel="noopener noreferrer" className="text-primary font-bold underline">https://online.mbank.pl/</a>
                    </p>
                </div>

                {/* Step 2: Navigate */}
                <div className="bg-white p-8 rounded-sm shadow-[0_4px_20px_-10px_rgba(0,0,0,0.05)] border border-gray-100">
                    <p className="text-base text-gray-900 font-medium mb-6">2. W menu głównym otwórz zakładkę "PŁATNOŚCI"</p>
                    {/* Visual representation of menu - simplified for now */}
                    <div className="flex items-center gap-4 bg-gray-50 p-4 rounded-sm border border-gray-100 relative overflow-hidden">
                        <img src={imgMbankLogo} alt="mBank" className="h-6" />
                        <div className="flex gap-4 text-[10px] uppercase font-bold text-gray-400">
                            <span>Pulpit</span>
                            <span className="text-gray-900 relative">
                                Płatności
                                <img src={imgTouchApp} className="absolute top-2 left-1/2 -translate-x-1/2 w-6 h-6 text-primary filter hue-rotate-[290deg]" alt="pointer" />
                            </span>
                            <span>Produkty</span>
                            <span>Finanse</span>
                        </div>
                    </div>
                </div>

                {/* Step 2b: Recurring */}
                <div className="bg-white p-8 rounded-sm shadow-[0_4px_20px_-10px_rgba(0,0,0,0.05)] border border-gray-100">
                    <p className="text-base text-gray-900 font-medium mb-6">3. W sekcji "PŁATNOŚĆ CYKLICZNA" wybierz "ZLECENIE STAŁE"</p>
                    <div className="bg-gray-50 p-6 rounded-sm border border-gray-100 max-w-sm mx-auto">
                        <p className="text-xs font-bold text-gray-500 uppercase mb-2">Płatność cykliczna</p>
                        <div className="space-y-2">
                            <div className="flex items-center justify-between text-sm font-bold text-gray-900 relative">
                                <span>Zlecenie stałe</span>
                                <img src={imgTouchApp} className="absolute -right-2 top-2 w-6 h-6 text-primary filter hue-rotate-[290deg]" alt="pointer" />
                            </div>
                            <div className="text-sm text-gray-400">Seria przelewów</div>
                            <div className="text-sm text-gray-400">Doładowanie stałe</div>
                        </div>
                    </div>
                </div>


                {/* Step 3: Transfer Data inputs style */}
                <div className="bg-white p-8 rounded-sm shadow-[0_4px_20px_-10px_rgba(0,0,0,0.05)] border border-gray-100">
                    <p className="text-base text-gray-900 font-medium mb-6">4. Wprowadź dane do zlecenia stałego</p>

                    <div className="space-y-6">
                        {[
                            { label: 'Numer rachunku bankowego', value: transferData.accountNumber, field: 'account' },
                            { label: 'Tytuł przelewu', value: transferData.title, field: 'title' },
                            { label: 'Nazwa odbiorcy', value: transferData.recipient, field: 'recipient' },
                            { label: 'Ulica', value: transferData.address, field: 'address' },
                            { label: 'Kod pocztowy i miejscowość', value: transferData.zipCity, field: 'zip' },
                        ].map((item) => (
                            <div key={item.field} className="relative">
                                <label className="block text-xs font-medium text-gray-500 mb-1.5 ml-1">{item.label}</label>
                                <div className="relative group">
                                    <input
                                        readOnly
                                        value={item.value}
                                        className="w-full border border-gray-300 rounded-sm p-3 pr-12 text-sm font-bold text-gray-900 bg-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary truncate"
                                    />
                                    <button
                                        onClick={() => handleCopy(item.value, item.field)}
                                        className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 hover:bg-gray-100 rounded-md transition-colors"
                                        title="Kopiuj"
                                    >
                                        {copiedField === item.field ? (
                                            <span className="text-primary text-[10px] font-bold">Skopiowano</span>
                                        ) : (
                                            <img src={imgContentCopy} alt="copy" className="w-5 h-5 opacity-60 hover:opacity-100 transition-opacity" />
                                        )}
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Step 4: Continue */}
                <div className="bg-white p-8 rounded-sm shadow-[0_4px_20px_-10px_rgba(0,0,0,0.05)] border border-gray-100">
                    <p className="text-base text-gray-900 font-medium mb-8">5. Wybierz przycisk "Dalej"</p>

                    {/* Pseudo-UI for bank interface */}
                    <div className="border-t border-gray-200 pt-6 max-w-sm mx-auto opacity-75">
                        <div className="flex justify-between items-center mb-4">
                            <div className="h-8 border border-gray-200 rounded w-full flex items-center px-3 text-gray-400 text-xs">Wykonaj przed dniem wolnym</div>
                        </div>
                        <div className="flex items-center gap-2 mb-6">
                            <div className="w-4 h-4 bg-blue-500 rounded text-white flex items-center justify-center text-[10px]">✓</div>
                            <span className="text-xs text-gray-500">Ponawiaj próbę wykonania przez 3 dni</span>
                        </div>
                        <div className="flex gap-4">
                            <button className="bg-[#E84E4E] text-white px-6 py-1.5 rounded text-xs font-bold relative">
                                DALEJ
                                <img src={imgTouchApp} className="absolute -right-3 top-2 w-6 h-6 text-primary filter hue-rotate-[290deg]" alt="pointer" />
                            </button>
                            <button className="border border-gray-300 text-gray-500 px-6 py-1.5 rounded text-xs font-bold">ANULUJ</button>
                        </div>
                    </div>
                </div>


                {/* Step 5: Confirmation */}
                <div className="bg-white p-8 rounded-sm shadow-[0_4px_20px_-10px_rgba(0,0,0,0.05)] border border-gray-100">
                    <p className="text-base text-gray-900 font-medium">6. Potwierdź płatność Twoją metodą płatności (np. aplikacją mobilną)</p>
                </div>

                {/* Final Button */}
                <div className="bg-white p-8 rounded-sm shadow-[0_4px_20px_-10px_rgba(0,0,0,0.05)] border border-gray-100 flex flex-col items-center text-center">
                    <p className="text-base text-gray-900 font-medium mb-6">7. Potwierdź nam wykonanie zlecenia stałego. Dziękujemy 🤝</p>
                    <button
                        onClick={() => navigate('/dziekujemy')}
                        className="w-full bg-primary text-white font-bold py-4 px-12 uppercase hover:bg-[#5a0336] transition-all tracking-[0.1em] text-sm shadow-md rounded-sm"
                    >
                        Gotowe
                    </button>
                </div>

            </main>
        </div>
    );
};
