import React from 'react';

const Card = ({ title, image }: { title: React.ReactNode, image?: string }) => (
    <div className="bg-primary text-white relative overflow-hidden flex flex-col h-[280px] group cursor-pointer shadow-md hover:shadow-xl transition-shadow w-full">
        <div className="absolute inset-0 bg-primary z-10 opacity-90 transition-opacity group-hover:opacity-85 mix-blend-multiply"></div>
        {image && <img src={image} className="absolute inset-0 w-full h-full object-cover z-0 grayscale" alt="" />}
        <div className="relative z-20 p-7 flex flex-col justify-between h-full">
            <div className="font-black text-[26px] uppercase leading-none tracking-tight break-words">
                {title}
            </div>
            <div className="text-[11px] font-bold uppercase tracking-[0.15em] text-[#FFD1DC] group-hover:text-white transition-colors flex items-center gap-2">
                Rozwiń cel zbiórki <span className="text-lg leading-none">&rsaquo;</span>
            </div>
        </div>
    </div>
);

export const TargetedCollections: React.FC = () => {
    return (
        <section className="mb-16">
            <h2 className="text-3xl font-bold mb-8">Zbiórki celowe</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <Card
                    title={<>MÓWMY<br />O TYM<br />GŁOŚNO</>}
                    image="http://localhost:3845/assets/46ab5471e80b87ce3abc5d57a663ea6e205dc847.png"
                />
                <Card
                    title={<>NIE<br />WYRZUCAJCIE<br />NAS Z<br />DOMÓW</>}
                    image="http://localhost:3845/assets/52fddcbae271425943cf37f91c5006e73ebc3a70.png"
                />
                <Card
                    title={<>GŁOS<br />OSIEDLA<br />ZBIÓRKA</>}
                    image="http://localhost:3845/assets/47c63823904e95bc0472f33306cf843c1a7235cf.png"
                />
                <Card
                    title={<>PRAWO DO<br />MIESZKANIA,<br />NIE LUKSUSU</>}
                    image="http://localhost:3845/assets/9ad431e7bcd21ee078f4023fd25ed6027fba7dd6.png"
                />
            </div>
        </section>
    );
};
