import { motion } from 'framer-motion';
import { Network } from 'lucide-react';

export default function HeroAOC() {
    return (
        <section className="min-h-screen flex items-center justify-center pt-32 pb-20 px-6 relative overflow-hidden">
            {/* Background Glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-cyan-neon/10 rounded-full blur-[120px] pointer-events-none" />

            <div className="container mx-auto max-w-7xl relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
                    className="text-center space-y-12"
                >
                    {/* Animated Connection Visual */}
                    <div className="relative w-40 h-40 mx-auto">
                        <motion.div
                            animate={{
                                scale: [1, 1.1, 1],
                                rotate: [0, 180, 360],
                                opacity: [0.5, 0.8, 0.5]
                            }}
                            transition={{
                                duration: 10,
                                repeat: Infinity,
                                ease: "linear",
                            }}
                            className="absolute inset-0 flex items-center justify-center"
                        >
                            <div className="w-full h-full border border-cyan-neon/20 rounded-full" />
                        </motion.div>

                        <motion.div
                            animate={{
                                rotate: [360, 180, 0],
                            }}
                            transition={{
                                duration: 15,
                                repeat: Infinity,
                                ease: "linear",
                            }}
                            className="absolute inset-4 flex items-center justify-center"
                        >
                            <div className="w-full h-full border border-cyan-neon/10 rounded-full border-dashed" />
                        </motion.div>

                        <motion.div
                            className="absolute inset-0 flex items-center justify-center"
                        >
                            <div className="w-20 h-20 rounded-full bg-cyan-neon/5 backdrop-blur-md border border-cyan-neon/20 flex items-center justify-center shadow-[0_0_30px_rgba(0,212,255,0.2)]">
                                <Network className="w-10 h-10 text-cyan-neon" strokeWidth={1.5} />
                            </div>
                        </motion.div>
                    </div>

                    {/* Headline */}
                    <div className="space-y-6">
                        <h1 className="text-6xl md:text-8xl font-bold leading-tight tracking-tight">
                            <span className="text-gradient-premium">
                                Ecossistema Integrado
                            </span>
                            <br />
                            <span className="text-white">
                                AOC Importadora
                            </span>
                        </h1>

                        <div className="h-px w-24 bg-gradient-to-r from-transparent via-cyan-neon/50 to-transparent mx-auto" />

                        <p className="text-2xl md:text-3xl text-white/80 font-light tracking-wide">
                            Liderança em Atacado & Importação
                        </p>
                    </div>

                    {/* Subheadline */}
                    <p className="text-lg md:text-xl text-white/50 max-w-3xl mx-auto leading-relaxed font-light">
                        Entregamos o ecossistema completo: <span className="text-cyan-neon font-medium">E-commerce, Tráfego Pago, Produção de Conteúdo e Inteligência de Dados.</span>
                    </p>

                    {/* Scroll Indicator */}
                    <motion.div
                        animate={{ y: [0, 10, 0], opacity: [0.5, 1, 0.5] }}
                        transition={{ duration: 2, repeat: Infinity }}
                        className="pt-16"
                    >
                        <div className="flex flex-col items-center gap-3">
                            <span className="text-[10px] uppercase tracking-[0.2em] text-cyan-neon/60">Scroll</span>
                            <div className="w-px h-12 bg-gradient-to-b from-cyan-neon/0 via-cyan-neon/50 to-cyan-neon/0" />
                        </div>
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
}
