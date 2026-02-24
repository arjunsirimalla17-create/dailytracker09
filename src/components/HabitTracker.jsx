import React from 'react';
import { Flame, CheckCircle2, Trophy } from 'lucide-react';
import { useTasks } from '../context/TaskContext';

const HabitTracker = () => {
    const { habits } = useTasks();

    return (
        <div className="card glass" style={{ height: 'fit-content' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
                <h3 style={{ fontSize: '1.1rem', fontWeight: 700 }}>Habit Tracker</h3>
                <Flame size={20} color="var(--secondary)" />
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {habits.map(habit => (
                    <div key={habit.id} style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        padding: '0.75rem',
                        backgroundColor: 'rgba(255, 255, 255, 0.05)',
                        borderRadius: 'var(--radius)',
                        border: '1px solid var(--border)'
                    }}>
                        <div>
                            <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>{habit.title}</div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: 'var(--secondary)', fontSize: '0.75rem', fontWeight: 700, marginTop: '0.25rem' }}>
                                <Flame size={14} fill="var(--secondary)" />
                                <span>{habit.streak} DAY STREAK</span>
                            </div>
                        </div>
                        <button style={{
                            background: 'none',
                            color: 'var(--muted)',
                            border: '2px solid var(--border)',
                            width: '32px',
                            height: '32px',
                            borderRadius: '50%',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            transition: 'all 0.2s ease'
                        }}
                            onMouseEnter={(e) => e.currentTarget.style.borderColor = 'var(--success)'}
                            onMouseLeave={(e) => e.currentTarget.style.borderColor = 'var(--border)'}
                        >
                            <CheckCircle2 size={18} />
                        </button>
                    </div>
                ))}
            </div>

            <div style={{
                marginTop: '1.5rem',
                padding: '1rem',
                backgroundColor: 'rgba(99, 102, 241, 0.1)',
                borderRadius: 'var(--radius)',
                display: 'flex',
                alignItems: 'center',
                gap: '0.75rem'
            }}>
                <div style={{
                    backgroundColor: 'var(--primary)',
                    padding: '0.5rem',
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                }}>
                    <Trophy size={16} color="white" />
                </div>
                <div>
                    <div style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--primary)' }}>BEST PRODUCTIVITY</div>
                    <div style={{ fontSize: '0.7rem', color: 'var(--muted)' }}>Last Tuesday • 12 Tasks</div>
                </div>
            </div>
        </div>
    );
};

export default HabitTracker;
