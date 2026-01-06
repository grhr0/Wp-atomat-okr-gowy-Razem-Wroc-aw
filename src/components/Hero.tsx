import React from 'react';

export const Hero: React.FC = () => {
    return (
        <div className="mb-16">
            <h1 className="text-[40px] md:text-[56px] font-black text-primary uppercase mb-8 leading-[0.9] tracking-tight">
                Wesprzyj okręg wrocławski partii razem
            </h1>

            <div className="relative mb-8 bg-gray-100 rounded-sm overflow-hidden aspect-[16/9] shadow-sm">
                <img
                    src="http://localhost:3845/assets/1067caef6b2f8e9c5c6909729c1e162c2a52f99c.png"
                    alt="Razem Wrocław"
                    className="w-full h-full object-cover block"
                />
            </div>

            <h2 className="text-[28px] font-bold mb-6 text-black tracking-tight">Dlaczego potrzebujemy Twojego wsparcia?</h2>
            <div className="text-gray-900 space-y-5 mb-10 leading-relaxed text-lg font-medium">
                <p>
                    Partia Razem w Okręgu Wrocławskim działa na rzecz równości, demokracji, praw pracowniczych,
                    ochrony klimatu i godnych warunków pracy. Nasza działalność to nie tylko postulaty polityczne –
                    to codzienna praca u podstaw.
                </p>
                <p>
                    Razem prowadzimy kampanie edukacyjne, wspieramy strajki pracownicze,
                    organizujemy debaty o problemach transportu publicznego, ale również spotkania integracyjne w trudnych sprawach
                    – np. pomoc lokatorom, walka z nielegalnymi eksmisjami, wspieranie osób bez dostępu do godnych warunków mieszkaniowych.
                </p>
                <p>
                    Wierzymy, że realna zmiana zaczyna się lokalnie – od rozmowy, od pomocy sąsiedzkiej, od wspólnego działania.
                </p>
            </div>

            <h2 className="text-[28px] font-bold mb-6 text-black tracking-tight">Cele zbiórki</h2>
            <p className="mb-6 text-gray-900 text-lg font-medium">
                Nasze działania są różnorodne i wielobranżowe – tak jak problemy, które chcemy rozwiązywać.
                Środki z zbiórek przeznaczymy bezpośrednio na konkretne potrzeby mieszkańców i mieszkanek Wrocławia.
            </p>
            <ul className="list-none space-y-6 text-gray-900">
                {[
                    { title: 'Postulaty i spotkania informacyjne', text: 'chcemy zorganizować serię bezpłatnych wydarzeń, debat i warsztatów dla wszystkich mieszkanek i mieszkańców Wrocławia oraz okolicznych gmin...' },
                    { title: 'Materiały edukacyjne', text: 'zaprojektujemy i wydrukujemy broszury, ulotki, plakaty o prawach pracowniczych, lokatorskich...' },
                    { title: 'Działania interwencyjne', text: 'musimy mieć system sprawnego kontaktu i szybkiego reagowania na krzywdę - finansujemy pomoc prawną...' },
                    { title: 'Widoczność i komunikacja', text: 'żaden z naszych postulatów nie przebije się bez sprawnej komunikacji. Inwestujemy w media społecznościowe...' }
                ].map((item, i) => (
                    <li key={i} className="pl-6 border-l-[6px] border-[#E5BEEC]">
                        <strong className="text-black block text-lg mb-1">{item.title}</strong>
                        <span className="leading-relaxed text-gray-700">{item.text}</span>
                    </li>
                ))}
            </ul>
        </div>
    );
};
