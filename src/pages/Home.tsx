import Header from '../components/Header';
import Hero from '../components/Hero';
import HybridScope from '../components/HybridScope';
import Timeline from '../components/Timeline';
import Investment from '../components/Investment';

export default function Home() {
    return (
        <div className="min-h-screen">
            <Header />
            <main>
                <Hero />
                <HybridScope />
                <Timeline />
                <Investment />
            </main>

            {/* Footer */}
            <footer className="py-8 px-6 border-t border-white/10">
                <div className="container mx-auto text-center">
                    <p className="text-white/50 text-sm">
                        © 2024 Be Connect. Todos os direitos reservados.
                    </p>
                </div>
            </footer>
        </div>
    );
}
