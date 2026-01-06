import { Header } from '../components/Header';
import { Hero } from '../components/Hero';
import { DonationForm } from '../components/DonationForm';
import { TargetedCollections } from '../components/TargetedCollections';
import { ContactForm } from '../components/ContactForm';
import { Footer } from '../components/Footer';

export const Home = () => {
    return (
        <div className="min-h-screen flex flex-col font-sans text-text bg-white">
            <Header />

            <main className="flex-grow container mx-auto px-4 md:px-8 xl:px-12 py-12 max-w-[1440px]">
                <div className="flex flex-col lg:flex-row gap-12 lg:gap-24">
                    <div className="lg:w-7/12 xl:w-2/3">
                        <Hero />
                    </div>
                    <div className="lg:w-5/12 xl:w-1/3">
                        <DonationForm />
                    </div>
                </div>

                <div className="mt-24">
                    <TargetedCollections />
                </div>

                <div className="mt-24">
                    <ContactForm />
                </div>
            </main>

            <Footer />
        </div>
    );
};
