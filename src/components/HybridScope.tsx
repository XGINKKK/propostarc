import { motion } from 'framer-motion';
import {
    Shield,
    Truck,
    TrendingUp,
    type LucideIcon
} from 'lucide-react';

interface CompanyCard {
    name: string;
    sector: string;
    icon: LucideIcon;
    delay: number;
}

const companies: CompanyCard[] = [
    {
        name: 'ARP Cargo',
        sector: 'Logística',
        icon: Truck,
        delay: 0,
    },
    {
        name: 'RC Log',
        sector: 'Despacho Aduaneiro',
        icon: Shield,
        delay: 0.1,
    },
    {
        name: 'Good Trade',
        sector: 'Importadora',
        icon: TrendingUp,
        delay: 0.2,
    },
];

export default function HybridScope() {
    return (
        <section className="py-24 px-6 bg-gradient-to-b from-transparent via-petrol-900/50 to-transparent">
            <div className="container mx-auto max-w-7xl">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight">
                        O Escopo Híbrido
                    </h2>
                    <p className="text-xl text-white/60 max-w-3xl mx-auto font-light">
                        Entregamos o ecossistema completo: <span className="text-cyan-neon font-medium">Web, Tráfego Pago, Produção de Conteúdo e Inteligência de Dados.</span>
                    </p>
                </motion.div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {companies.map((company) => {
                        const Icon = company.icon;
                        return (
                            <motion.div
                                key={company.name}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: company.delay }}
                                className="glass-card-premium p-8 hover:border-cyan-neon/30 transition-all duration-300 group"
                            >
                                <div className="w-12 h-12 rounded-xl bg-cyan-neon/10 flex items-center justify-center mb-6 group-hover:bg-cyan-neon/20 transition-colors">
                                    <Icon className="w-6 h-6 text-cyan-neon" />
                                </div>

                                <h3 className="text-2xl font-bold mb-2 tracking-tight">{company.name}</h3>
                                <p className="text-white/40 text-sm uppercase tracking-wider">{company.sector}</p>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}

