import HeaderSevenSeas from '../components/sevenseas/HeaderSevenSeas';
import HeroSevenSeas from '../components/sevenseas/HeroSevenSeas';
import TimelineSevenSeas from '../components/sevenseas/TimelineSevenSeas';
import InvestmentSevenSeas from '../components/sevenseas/InvestmentSevenSeas';

export default function SevenSeasProposal() {
    return (
        <div className="min-h-screen">
            <HeaderSevenSeas />
            <main>
                <HeroSevenSeas />
                <TimelineSevenSeas />
                <InvestmentSevenSeas />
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
