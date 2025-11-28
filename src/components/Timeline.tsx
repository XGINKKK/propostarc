import { motion } from 'framer-motion';
import { Settings, Video, Zap, Rocket } from 'lucide-react';

interface Week {
    number: number;
    title: string;
    description: string;
    icon: React.ReactNode;
    tasks: string[];
}

const weeks: Week[] = [
    {
        number: 1,
        title: 'Setup & Identidade',
        description: 'Construção da presença digital',
        icon: <Settings className="w-6 h-6" />,
        tasks: [
            '1 Site Institucional',
            '3 Landing Pages',
            'Google Meu Negócio',
        ],
    },
    {
        number: 2,
        title: 'Produção & Conteúdo',
        description: 'Criação de ativos visuais',
        icon: <Video className="w-6 h-6" />,
        tasks: [
            'Captação de Vídeo',
            'Edição de Vídeo',
            'Criativo Estático',
        ],
    },
    {
        number: 3,
        title: 'Tráfego & Automação',
        description: 'Ativação da máquina de vendas',
        icon: <Zap className="w-6 h-6" />,
        tasks: [
            'Tráfego Meta Ads',
            'Tráfego Google Ads',
            'Automações',
        ],
    },
    {
        number: 4,
        title: 'Gestão & Otimização',
        description: 'Análise e escala de resultados',
        icon: <Rocket className="w-6 h-6" />,
        tasks: [
            'Gerenciamento de Perfil no Instagram',
            'Traqueamento',
            'Dashboard de Métricas',
        ],
    },
];

export default function Timeline() {
    return (
        <section className="py-12 md:py-24 px-6">
            <div className="container mx-auto max-w-6xl">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl md:text-5xl font-bold mb-4">
                        Roadmap: O Sprint de 30 Dias
                    </h2>
                    <p className="text-xl text-white/70 max-w-3xl mx-auto">
                        4 Semanas Intensivas para transformar sua operação
                    </p>
                </motion.div>

                <div className="relative">
                    {/* Vertical Line */}
                    <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-cyan-neon via-cyan-neon/50 to-cyan-neon -translate-x-1/2" />

                    {/* Week Cards */}
                    <div className="space-y-12">
                        {weeks.map((week, index) => (
                            <motion.div
                                key={week.number}
                                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.6, delay: index * 0.1 }}
                                className={`relative flex flex-col md:flex-row items-center justify-center ${index % 2 === 0 ? '' : 'md:flex-row-reverse'
                                    }`}
                            >
                                {/* Timeline Node */}
                                <div className="hidden md:block absolute left-1/2 w-4 h-4 -ml-2 rounded-full bg-cyan-neon glow-cyan z-10">
                                    <motion.div
                                        animate={{
                                            scale: [1, 1.5, 1],
                                            opacity: [1, 0, 1],
                                        }}
                                        transition={{
                                            duration: 2,
                                            repeat: Infinity,
                                            delay: index * 0.2,
                                        }}
                                        className="absolute inset-0 rounded-full bg-cyan-neon"
                                    />
                                </div>

                                {/* Card */}
                                <div className={`w-full max-w-md md:max-w-none md:w-5/12 ${index % 2 === 0 ? 'md:mr-auto md:pr-12' : 'md:ml-auto md:pl-12'}`}>
                                    <div className="glass-card p-6 glow-cyan-hover group hover:scale-105 transition-transform">
                                        {/* Week Number Badge */}
                                        <div className="inline-flex items-center gap-2 bg-cyan-neon/10 px-3 py-1 rounded-full mb-4">
                                            <span className="text-xs font-bold text-cyan-neon">
                                                SEMANA {week.number.toString().padStart(2, '0')}
                                            </span>
                                        </div>

                                        {/* Icon & Title */}
                                        <div className="flex items-start gap-4 mb-4">
                                            <div className="w-12 h-12 rounded-lg bg-cyan-neon/10 flex items-center justify-center text-cyan-neon group-hover:bg-cyan-neon/20 transition-colors">
                                                {week.icon}
                                            </div>
                                            <div>
                                                <h3 className="text-2xl font-bold mb-1 group-hover:text-cyan-neon transition-colors">
                                                    {week.title}
                                                </h3>
                                                <p className="text-sm text-white/60">{week.description}</p>
                                            </div>
                                        </div>

                                        {/* Tasks */}
                                        <ul className="space-y-2">
                                            {week.tasks.map((task, taskIndex) => (
                                                <li key={taskIndex} className="flex items-start gap-2 text-sm text-white/80">
                                                    <span className="text-cyan-neon mt-1">•</span>
                                                    <span>{task}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
