import HeaderAOC from '../components/aoc/HeaderAOC';
import HeroAOC from '../components/aoc/HeroAOC';
import TimelineAOC from '../components/aoc/TimelineAOC';
import InvestmentAOC from '../components/aoc/InvestmentAOC';

export default function AOCProposal() {
    return (
        <div className="min-h-screen">
            <HeaderAOC />
            <main>
                <HeroAOC />
                <TimelineAOC />
                <InvestmentAOC />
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
