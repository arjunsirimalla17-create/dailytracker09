import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, X, Lightbulb, Zap, Coffee, Brain } from 'lucide-react';

const AISuggestions = () => {
    const [isVisible, setIsVisible] = useState(true);

    const suggestions = [
        {
            id: 1,
            icon: <Coffee size={18} color="#f59e0b" />,
            title: "Take a break!",
            text: "You've been working on Java for 2 hours. A 5-min walk improves focus.",
            color: "rgba(245, 158, 11, 0.1)"
        },
        {
            id: 2,
            icon: <Brain size={18} color="#6366f1" />,
            title: "Deep Work Session",
            text: "Best time for LeetCode: Your energy peaks in 30 mins.",
            color: "rgba(99, 102, 241, 0.1)"
        },
        {
            id: 3,
            icon: <Zap size={18} color="#22c55e" />,
            title: "Quick Win found",
            text: "Complete 'Drink Water' habit to maintain your 5-day streak!",
            color: "rgba(34, 197, 94, 0.1)"
        }
    ];

    if (!isVisible) return null;

    return (
        <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="card glass"
            style={{ border: '1px solid var(--primary)', position: 'relative', overflow: 'hidden' }}
        >
            <div style={{ position: 'absolute', top: 0, right: 0, width: '100px', height: '100px', background: 'radial-gradient(circle, var(--primary) 0%, transparent 70%)', opacity: 0.1, zIndex: 0 }}></div>

            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.5rem', position: 'relative', zIndex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <Sparkles size={20} color="var(--primary)" />
                    <h3 style={{ fontSize: '1.1rem', fontWeight: 700 }}>AI Suggestions</h3>
                </div>
                <button onClick={() => setIsVisible(false)} style={{ background: 'none', color: 'var(--muted)' }}>
                    <X size={18} />
                </button>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', position: 'relative', zIndex: 1 }}>
                {suggestions.map((s, i) => (
                    <motion.div
                        key={s.id}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.1 }}
                        style={{
                            padding: '1rem',
                            backgroundColor: s.color,
                            borderRadius: 'var(--radius)',
                            display: 'flex',
                            gap: '1rem',
                            border: '1px solid rgba(255,255,255,0.05)'
                        }}
                    >
                        <div style={{ marginTop: '0.2rem' }}>{s.icon}</div>
                        <div>
                            <div style={{ fontWeight: 700, fontSize: '0.9rem' }}>{s.title}</div>
                            <div style={{ fontSize: '0.8rem', color: 'var(--muted)', marginTop: '0.25rem', lineHeight: 1.4 }}>{s.text}</div>
                        </div>
                    </motion.div>
                ))}
            </div>
        </motion.div>
    );
};

export default AISuggestions;
