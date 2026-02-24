import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckSquare, Mail, Lock, User, Github, ArrowRight } from 'lucide-react';

const Login = ({ onLogin }) => {
    const [isLogin, setIsLogin] = useState(true);

    return (
        <div style={{
            minHeight: '100vh',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            background: 'radial-gradient(circle at top right, #1e1b4b, #0f172a)',
            padding: '2rem'
        }}>
            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="card glass"
                style={{ width: '100%', maxWidth: '440px', padding: '3rem', border: 'none' }}
            >
                <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
                    <div style={{
                        display: 'inline-flex',
                        backgroundColor: 'var(--primary)',
                        padding: '0.75rem',
                        borderRadius: '1rem',
                        marginBottom: '1rem'
                    }}>
                        <CheckSquare size={32} color="white" />
                    </div>
                    <h1 style={{ fontSize: '2rem', fontWeight: 800 }}>
                        Track<span style={{ color: 'var(--primary)' }}>Mate</span>
                    </h1>
                    <p style={{ color: 'var(--muted)', marginTop: '0.5rem' }}>
                        {isLogin ? 'Welcome back! Please login to your account.' : 'Join TrackMate and start tracking today!'}
                    </p>
                </div>

                <form onSubmit={(e) => { e.preventDefault(); onLogin(); }} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                    {!isLogin && (
                        <div style={{ position: 'relative' }}>
                            <User size={18} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--muted)' }} />
                            <input
                                type="text"
                                placeholder="Full Name"
                                required
                                style={inputStyle}
                            />
                        </div>
                    )}

                    <div style={{ position: 'relative' }}>
                        <Mail size={18} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--muted)' }} />
                        <input
                            type="email"
                            placeholder="Email Address"
                            required
                            style={inputStyle}
                        />
                    </div>

                    <div style={{ position: 'relative' }}>
                        <Lock size={18} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--muted)' }} />
                        <input
                            type="password"
                            placeholder="Password"
                            required
                            style={inputStyle}
                        />
                    </div>

                    {isLogin && (
                        <div style={{ textAlign: 'right' }}>
                            <a href="#" style={{ fontSize: '0.85rem', color: 'var(--primary)', fontWeight: 600 }}>Forgot password?</a>
                        </div>
                    )}

                    <button type="submit" style={{
                        backgroundColor: 'var(--primary)',
                        color: 'white',
                        padding: '1rem',
                        borderRadius: 'var(--radius)',
                        fontWeight: 700,
                        fontSize: '1rem',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '0.75rem',
                        marginTop: '0.5rem'
                    }}>
                        <span>{isLogin ? 'Login to Account' : 'Create Account'}</span>
                        <ArrowRight size={20} />
                    </button>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', margin: '1rem 0' }}>
                        <div style={{ flex: 1, height: '1px', backgroundColor: 'var(--border)' }}></div>
                        <span style={{ fontSize: '0.8rem', color: 'var(--muted)' }}>OR</span>
                        <div style={{ flex: 1, height: '1px', backgroundColor: 'var(--border)' }}></div>
                    </div>

                    <button type="button" style={{
                        backgroundColor: 'rgba(255,255,255,0.05)',
                        color: 'var(--foreground)',
                        padding: '0.85rem',
                        borderRadius: 'var(--radius)',
                        fontWeight: 600,
                        border: '1px solid var(--border)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '0.75rem'
                    }}>
                        <Github size={20} />
                        <span>Continue with GitHub</span>
                    </button>
                </form>

                <p style={{ textAlign: 'center', marginTop: '2.5rem', fontSize: '0.9rem', color: 'var(--muted)' }}>
                    {isLogin ? "Don't have an account?" : "Already have an account?"}
                    <button
                        onClick={() => setIsLogin(!isLogin)}
                        style={{ background: 'none', color: 'var(--primary)', fontWeight: 700, marginLeft: '0.5rem' }}
                    >
                        {isLogin ? 'Sign up' : 'Login'}
                    </button>
                </p>
            </motion.div>
        </div>
    );
};

const inputStyle = {
    width: '100%',
    padding: '0.85rem 1rem 0.85rem 2.5rem',
    borderRadius: 'var(--radius)',
    border: '1px solid var(--border)',
    backgroundColor: 'rgba(255,255,255,0.03)',
    color: 'white',
    outline: 'none',
    fontSize: '0.95rem',
    transition: 'border-color 0.2s ease'
};

export default Login;
