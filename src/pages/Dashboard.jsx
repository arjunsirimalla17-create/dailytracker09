import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import TaskCard from '../components/TaskCard';
import HabitTracker from '../components/HabitTracker';
import AISuggestions from '../components/AISuggestions';
import { useTasks } from '../context/TaskContext';
import { Plus, ListFilter, Search, Mic } from 'lucide-react';

const Dashboard = () => {
    const { tasks, progress, addTask } = useTasks();
    const [newTaskTitle, setNewTaskTitle] = useState('');
    const [isListening, setIsListening] = useState(false);

    const handleAddTask = (e) => {
        e.preventDefault();
        if (!newTaskTitle.trim()) return;
        addTask({
            title: newTaskTitle,
            priority: 'Medium',
            category: 'General',
            deadline: new Date().toISOString().split('T')[0]
        });
        setNewTaskTitle('');
    };

    const toggleVoiceInput = () => {
        // Mocking voice input behavior
        setIsListening(true);
        setTimeout(() => {
            setNewTaskTitle('Study Java 8 Streams');
            setIsListening(false);
        }, 2000);
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            style={{ maxWidth: '1200px', margin: '0 auto' }}
        >
            <header style={{ marginBottom: '2.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
                <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', color: 'var(--muted)', marginBottom: '0.5rem', fontSize: '0.9rem' }}>
                        <span>Dashboard</span>
                        <span>/</span>
                        <span style={{ color: 'var(--primary)', fontWeight: 600 }}>Overview</span>
                    </div>
                    <h2 style={{ fontSize: '2.5rem', fontWeight: 800, letterSpacing: '-0.02em' }}>Work on Track 🚀</h2>
                    <p style={{ color: 'var(--muted)', marginTop: '0.5rem', fontSize: '1.1rem' }}>You've completed {progress}% of your tasks today.</p>
                </div>

                <div style={{ display: 'flex', gap: '0.75rem' }}>
                    <div style={{ position: 'relative' }}>
                        <Search size={18} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--muted)' }} />
                        <input
                            type="text"
                            placeholder="Search tasks..."
                            style={{
                                padding: '0.75rem 1rem 0.75rem 2.5rem',
                                borderRadius: 'var(--radius)',
                                border: '1px solid var(--border)',
                                backgroundColor: 'var(--card)',
                                color: 'var(--foreground)',
                                width: '240px',
                                outline: 'none'
                            }}
                        />
                    </div>
                    <button className="glass" style={{
                        padding: '0.75rem',
                        borderRadius: 'var(--radius)',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.5rem',
                        fontWeight: 600
                    }}>
                        <ListFilter size={18} />
                    </button>
                </div>
            </header>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 320px', gap: '2.5rem' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                    {/* Daily Progress Card */}
                    <motion.div
                        whileHover={{ scale: 1.01 }}
                        className="card glass"
                        style={{ border: 'none', background: 'linear-gradient(135deg, var(--primary), var(--accent))', color: 'white' }}
                    >
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <h3 style={{ fontSize: '1.25rem', fontWeight: 700 }}>Daily Productivity</h3>
                            <span style={{ fontSize: '1.5rem', fontWeight: 800 }}>{progress}%</span>
                        </div>
                        <div style={{ height: '10px', backgroundColor: 'rgba(255,255,255,0.2)', borderRadius: '5px', marginTop: '1.25rem', overflow: 'hidden' }}>
                            <motion.div
                                initial={{ width: 0 }}
                                animate={{ width: `${progress}%` }}
                                transition={{ duration: 0.8, ease: "easeOut" }}
                                style={{ height: '100%', backgroundColor: 'white', borderRadius: '5px' }}
                            />
                        </div>
                    </motion.div>

                    {/* Quick Add Task */}
                    <form onSubmit={handleAddTask} className="card glass" style={{ padding: '0.75rem', display: 'flex', gap: '0.75rem' }}>
                        <div style={{ flex: 1, position: 'relative' }}>
                            <input
                                type="text"
                                placeholder={isListening ? "Listening..." : "Quickly add a new task..."}
                                value={newTaskTitle}
                                onChange={(e) => setNewTaskTitle(e.target.value)}
                                style={{
                                    width: '100%',
                                    padding: '0.75rem 3rem 0.75rem 1.25rem',
                                    borderRadius: 'var(--radius)',
                                    border: 'none',
                                    backgroundColor: 'transparent',
                                    color: 'var(--foreground)',
                                    fontSize: '1rem',
                                    outline: 'none'
                                }}
                            />
                            <button
                                type="button"
                                onClick={toggleVoiceInput}
                                style={{
                                    position: 'absolute',
                                    right: '10px',
                                    top: '50%',
                                    transform: 'translateY(-50%)',
                                    background: 'none',
                                    color: isListening ? 'var(--secondary)' : 'var(--muted)',
                                    cursor: 'pointer'
                                }}
                            >
                                <div style={{
                                    animation: isListening ? 'pulse 1.5s infinite' : 'none'
                                }}>
                                    <Mic size={20} />
                                </div>
                            </button>
                        </div>
                        <button type="submit" style={{
                            backgroundColor: 'var(--primary)',
                            color: 'white',
                            padding: '0 1.25rem',
                            borderRadius: 'var(--radius)',
                            fontWeight: 600,
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.5rem'
                        }}>
                            <Plus size={20} />
                            <span>Add</span>
                        </button>
                    </form>

                    {/* Task List */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                            <h3 style={{ fontSize: '1.25rem', fontWeight: 700 }}>Today's Tasks</h3>
                        </div>
                        <AnimatePresence mode="popLayout">
                            {tasks.map(task => (
                                <motion.div
                                    key={task.id}
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: 20 }}
                                    layout
                                >
                                    <TaskCard task={task} />
                                </motion.div>
                            ))}
                        </AnimatePresence>
                        {tasks.length === 0 && (
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                style={{ textAlign: 'center', padding: '3rem', color: 'var(--muted)' }}
                            >
                                No tasks for today. Relax! ☕
                            </motion.div>
                        )}
                    </div>
                </div>

                {/* Sidebar Panel */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                    <HabitTracker />
                    <AISuggestions />

                    <div className="card glass">
                        <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '1rem' }}>Upcoming Deadline</h3>
                        <div style={{ padding: '1rem', border: '1px solid var(--border)', borderRadius: 'var(--radius)', backgroundColor: 'rgba(239, 68, 68, 0.05)' }}>
                            <div style={{ color: 'var(--error)', fontSize: '0.75rem', fontWeight: 700, marginBottom: '0.25rem' }}>DUE IN 2 HOURS</div>
                            <div style={{ fontWeight: 600 }}>Java Project Submission</div>
                            <div style={{ fontSize: '0.8rem', color: 'var(--muted)', marginTop: '0.25rem' }}>Feb 25, 2026 • 11:59 PM</div>
                        </div>
                    </div>
                </div>
            </div>

            <style>{`
        @keyframes pulse {
          0% { transform: translateY(-50%) scale(1); opacity: 0.7; }
          50% { transform: translateY(-50%) scale(1.2); opacity: 1; }
          100% { transform: translateY(-50%) scale(1); opacity: 0.7; }
        }
      `}</style>
        </motion.div>
    );
};

export default Dashboard;
