import { motion } from 'framer-motion';
import { Rocket, Check } from 'lucide-react';

export default function Investment() {
    const features = [
        { name: 'CAPTAÇÃO DE VÍDEO', price: 'R$ 2.500' },
        { name: 'EDIÇÃO DE VÍDEO', price: 'R$ 2.500' },
        { name: 'GERENCIAMENTO DE PERFIL NO INSTAGRAM', price: 'R$ 1.500' },
        { name: 'CRIATIVO ESTÁTICO', price: 'R$ 500' },
        { name: 'AUTOMAÇÕES', price: 'R$ 2.500' },
        { name: '3 LANDING PAGE', price: 'R$ 1.500' },
        { name: '1 SITE INSTITUCIONAL', price: 'R$ 2.500' },
        { name: 'TRÁFEGO META ADS', price: 'R$ 1.000' },
        { name: 'TRÁFEGO GOOGLE ADS', price: 'R$ 1.000' },
        { name: 'GOOGLE MEU NEGÓCIO', price: 'R$ 500' },
        { name: 'TRAQUEAMENTO', price: 'R$ 1.000' },
        { name: 'DASHBOARD DE MÉTRICAS', price: 'R$ 1.000' },
    ];

    return (
        <section className="py-32 px-6 relative">
            <div className="container mx-auto max-w-5xl">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight">
                        Investimento Estratégico
                    </h2>
                    <p className="text-xl text-white/60 max-w-2xl mx-auto font-light">
                        Entregamos o ecossistema completo: <span className="text-cyan-neon font-medium">Web, Tráfego Pago, Produção de Conteúdo e Inteligência de Dados.</span>
                    </p>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="glass-card-premium p-8 md:p-12 relative overflow-hidden"
                >
                    {/* Decorative Gradient */}
                    <div className="absolute top-0 right-0 w-96 h-96 bg-cyan-neon/5 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2 pointer-events-none" />

                    {/* Features Grid */}
                    <div className="grid md:grid-cols-2 gap-4 mb-12 relative z-10">
                        {features.map((feature, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.4, delay: 0.3 + index * 0.05 }}
                                className="flex items-center justify-between gap-4 p-4 rounded-xl hover:bg-white/5 transition-colors border border-transparent hover:border-white/5 group"
                            >
                                <div className="flex items-center gap-3">
                                    <div className="w-5 h-5 rounded-full bg-cyan-neon/10 flex items-center justify-center flex-shrink-0 group-hover:bg-cyan-neon/20 transition-colors">
                                        <Check className="w-3 h-3 text-cyan-neon" />
                                    </div>
                                    <span className="text-white/80 text-sm font-medium tracking-wide">{feature.name}</span>
                                </div>
                                <span className="text-cyan-neon/80 font-mono text-xs tracking-wider">{feature.price}</span>
                            </motion.div>
                        ))}
                    </div>

                    {/* Divider */}
                    <div className="h-px bg-gradient-to-r from-transparent via-white/10 to-transparent my-10" />

                    {/* Investment Value */}
                    <div className="text-center mb-12 relative z-10">
                        <p className="text-xs text-cyan-neon uppercase tracking-[0.2em] mb-12 font-semibold">Plano de Aceleração</p>

                        <div className="flex flex-col md:flex-row items-stretch justify-center gap-6 md:gap-8 max-w-4xl mx-auto">
                            {/* 6 Months Plan */}
                            <div className="flex-1 w-full p-[1px] rounded-2xl bg-gradient-to-b from-white/5 to-transparent relative group hover:from-white/10 transition-all duration-500">
                                <div className="bg-[#020617]/80 backdrop-blur-xl rounded-[15px] p-8 h-full flex flex-col items-center justify-center relative overflow-hidden">
                                    <p className="text-[10px] text-white/40 uppercase tracking-[0.2em] mb-6 font-medium">Semestral</p>

                                    <div className="flex items-baseline gap-1 mb-2">
                                        <span className="text-lg text-white/20 font-light">R$</span>
                                        <span className="text-4xl md:text-5xl font-light text-white/90 tracking-tight">
                                            18.000
                                        </span>
                                    </div>

                                    <p className="text-[10px] text-white/20 uppercase tracking-widest mb-8">
                                        Por Mês
                                    </p>

                                    <div className="w-full border-t border-white/5 pt-6 mt-auto flex flex-col items-center gap-2">
                                        <p className="text-[10px] text-white/30 uppercase tracking-wider">
                                            Compromisso de 6 Meses
                                        </p>
                                        {/* Spacer to match Annual card height perfectly */}
                                        <p className="text-sm font-medium text-transparent select-none">
                                            -
                                        </p>
                                    </div>
                                </div>
                            </div>

                            {/* Annual Plan - High Ticket Luxury */}
                            <div className="flex-1 w-full p-[1px] rounded-2xl bg-gradient-to-b from-cyan-neon/30 via-cyan-neon/5 to-transparent relative transform md:-translate-y-2">
                                <div className="bg-[#020617] rounded-[15px] p-8 h-full flex flex-col items-center justify-center relative overflow-hidden">
                                    {/* Subtle Top Label */}
                                    <div className="absolute top-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-cyan-neon/50 to-transparent" />
                                    <div className="absolute top-0 left-1/2 -translate-x-1/2 py-1 px-3 bg-cyan-neon/10 rounded-b-lg border-b border-x border-cyan-neon/20 backdrop-blur-md">
                                        <p className="text-[9px] text-cyan-neon uppercase tracking-[0.15em] font-medium">
                                            Recomendado
                                        </p>
                                    </div>

                                    <div className="relative z-10 flex flex-col items-center w-full mt-4">
                                        <p className="text-[10px] text-cyan-neon/80 uppercase tracking-[0.2em] mb-6 font-medium">Anual</p>

                                        <div className="flex items-baseline gap-1 mb-2">
                                            <span className="text-lg text-cyan-neon/40 font-light">R$</span>
                                            <span className="text-4xl md:text-5xl font-light text-white tracking-tight">
                                                14.000
                                            </span>
                                        </div>

                                        <p className="text-[10px] text-white/30 uppercase tracking-widest mb-8">
                                            Por Mês
                                        </p>

                                        <div className="w-full flex flex-col items-center gap-2 pt-6 border-t border-white/5">
                                            <p className="text-[10px] text-white/40 uppercase tracking-wider">
                                                Economia Anual
                                            </p>
                                            <p className="text-sm font-medium text-cyan-neon tracking-wide">
                                                R$ 48.000
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* CTA Button */}
                    <div className="relative z-10">
                        <motion.button
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            className="w-full bg-cyan-neon text-white font-bold text-lg py-5 px-8 rounded-xl flex items-center justify-center gap-3 hover:shadow-[0_0_40px_rgba(0,212,255,0.3)] transition-all duration-300"
                        >
                            <Rocket className="w-5 h-5" />
                            <span className="tracking-wide">INICIAR SPRINT DE 30 DIAS</span>
                        </motion.button>
                    </div>

                    {/* Trust Indicators */}
                    <div className="mt-8 flex items-center justify-center gap-8 text-xs text-white/40 uppercase tracking-wider relative z-10">
                        <div className="flex items-center gap-2">
                            <div className="w-1.5 h-1.5 rounded-full bg-cyan-neon/50" />
                            <span>Setup Imediato</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <div className="w-1.5 h-1.5 rounded-full bg-cyan-neon/50" />
                            <span>Equipe Multidisciplinar</span>
                        </div>
                    </div>
                </motion.div>

                {/* Footer Note */}
                <motion.p
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                    className="text-center text-white/30 text-xs mt-12 font-light tracking-wide"
                >
                    Esta proposta é confidencial e destinada exclusivamente ao Grupo RC.
                    <br />
                    Validade: 15 dias a partir da apresentação.
                </motion.p>
            </div>
        </section>
    );
}
