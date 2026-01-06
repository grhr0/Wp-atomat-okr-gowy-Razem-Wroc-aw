import React from 'react';

export const ContactForm: React.FC = () => {
    return (
        <div className="bg-white p-8 mb-16 border-t-[6px] border-primary shadow-[0_4px_30px_rgba(0,0,0,0.08)]">
            <h2 className="text-[32px] font-black text-primary uppercase mb-8 leading-none tracking-tight">Formularz kontaktowy</h2>
            <form className="grid grid-cols-1 gap-5 max-w-4xl">
                <div>
                    <label className="block text-[10px] font-bold mb-2 uppercase text-gray-500 tracking-wider">Temat wiadomości</label>
                    <div className="relative">
                        <select className="w-full border border-gray-300 bg-white p-4 pr-10 text-sm appearance-none focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none transition-all rounded-sm font-medium text-gray-700">
                            <option>Wybierz temat...</option>
                            <option>Chcę zostać wolontariuszem</option>
                            <option>Kontakt dla mediów</option>
                            <option>Sprawa interwencyjna</option>
                            <option>Inne</option>
                        </select>
                        <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none">
                            <svg className="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                        </div>
                    </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div>
                        <label className="block text-[10px] font-bold mb-2 uppercase text-gray-500 tracking-wider">Imię i nazwisko</label>
                        <input type="text" className="w-full border border-gray-300 bg-white p-4 text-sm focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none transition-all rounded-sm placeholder-gray-400 font-medium" placeholder="Jan Kowalski" />
                    </div>
                    <div>
                        <label className="block text-[10px] font-bold mb-2 uppercase text-gray-500 tracking-wider">Adres e-mail</label>
                        <input type="email" className="w-full border border-gray-300 bg-white p-4 text-sm focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none transition-all rounded-sm placeholder-gray-400 font-medium" placeholder="jan@example.com" />
                    </div>
                </div>
                <div>
                    <label className="block text-[10px] font-bold mb-2 uppercase text-gray-500 tracking-wider">Twój numer telefonu (opcjonalnie)</label>
                    <input type="tel" className="w-full border border-gray-300 bg-white p-4 text-sm focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none transition-all rounded-sm placeholder-gray-400 font-medium" placeholder="+48 ..." />
                </div>
                <div>
                    <label className="block text-[10px] font-bold mb-2 uppercase text-gray-500 tracking-wider">Treść wiadomości</label>
                    <textarea rows={6} className="w-full border border-gray-300 bg-white p-4 text-sm focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none transition-all rounded-sm placeholder-gray-400 font-medium" placeholder="W czym możemy Ci pomóc?"></textarea>
                </div>
                <div className="flex items-start gap-3 py-2">
                    <input type="checkbox" id="consent" className="mt-1 accent-primary w-5 h-5 cursor-pointer" />
                    <label htmlFor="consent" className="text-xs text-slategray leading-relaxed cursor-pointer select-none">
                        Wyrażam zgodę na przetwarzanie moich danych osobowych przez Partię Razem w celu obsługi mojego zgłoszenia.
                        <br /><a href="#" className="underline hover:text-primary transition-colors">Więcej informacji w polityce prywatności.</a>
                    </label>
                </div>
                <button className="bg-primary text-white font-bold py-4 px-12 uppercase hover:bg-[#5a0336] transition-all self-start tracking-[0.15em] text-[13px] shadow-lg shadow-primary/20 rounded-sm mt-4">
                    Wyślij wiadomość
                </button>
            </form>
        </div>
    );
};
