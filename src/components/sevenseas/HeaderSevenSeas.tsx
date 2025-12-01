import { motion } from 'framer-motion';
import { Link2 } from 'lucide-react';

export default function HeaderSevenSeas() {
    return (
        <motion.header
            initial={{ y: -100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="fixed top-0 left-0 right-0 z-50 glass-card border-b border-white/10"
        >
            <div className="container mx-auto px-6 py-4 flex items-center justify-between">
                {/* Logo */}
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-cyan-neon to-cyan-neon/50 flex items-center justify-center glow-cyan">
                        <Link2 className="w-6 h-6 text-petrol-900" />
                    </div>
                    <span className="text-2xl font-bold bg-gradient-to-r from-white to-cyan-neon bg-clip-text text-transparent">
                        Be Connect
                    </span>
                </div>

                {/* Confidential Badge */}
                <div className="glass-card px-4 py-2 border-cyan-neon/30">
                    <span className="text-sm font-medium text-cyan-neon">
                        Proposta Confidencial: Seven Seas Trading e Logística
                    </span>
                </div>
            </div>
        </motion.header>
    );
}
