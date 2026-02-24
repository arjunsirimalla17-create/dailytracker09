import React from 'react';
import { NavLink as RouterLink } from 'react-router-dom';
import { Layout, CheckSquare, BarChart3, Moon, Sun, Bell } from 'lucide-react';

const Navbar = ({ toggleTheme, theme }) => {
    return (
        <nav className="glass" style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            height: '64px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '0 2rem',
            zIndex: 1000,
        }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <div style={{
                    backgroundColor: 'var(--primary)',
                    padding: '0.5rem',
                    borderRadius: '0.5rem',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                }}>
                    <CheckSquare size={24} color="white" />
                </div>
                <h1 style={{ fontSize: '1.25rem', fontWeight: 700, letterSpacing: '-0.025em' }}>
                    Track<span style={{ color: 'var(--primary)' }}>Mate</span>
                </h1>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
                <div style={{ display: 'flex', gap: '1rem', marginRight: '1.5rem' }}>
                    <NavLink to="/" icon={<Layout size={20} />} label="Dashboard" />
                    <NavLink to="/reports" icon={<BarChart3 size={20} />} label="Reports" />
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', borderLeft: '1px solid var(--border)', paddingLeft: '1.5rem' }}>
                    <IconButton icon={<Bell size={20} />} />
                    <IconButton
                        onClick={toggleTheme}
                        icon={theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
                    />
                    <div style={{
                        width: '36px',
                        height: '36px',
                        borderRadius: '50%',
                        overflow: 'hidden',
                        border: '2px solid var(--primary)',
                        cursor: 'pointer'
                    }}>
                        <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" alt="User Avatar" />
                    </div>
                </div>
            </div>
        </nav>
    );
};

const NavLink = ({ to, icon, label }) => (
    <RouterLink
        to={to}
        style={({ isActive }) => ({
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            color: isActive ? 'var(--primary)' : 'var(--muted)',
            fontWeight: isActive ? 600 : 500,
            fontSize: '0.9rem',
            transition: 'color 0.2s ease',
            padding: '0.5rem 0.75rem',
            borderRadius: 'var(--radius)',
            backgroundColor: isActive ? 'rgba(99, 102, 241, 0.1)' : 'transparent'
        })}
    >
        {icon}
        <span>{label}</span>
    </RouterLink>
);

const IconButton = ({ icon, onClick }) => (
    <button
        onClick={onClick}
        style={{
            background: 'none',
            color: 'var(--foreground)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '0.5rem',
            borderRadius: '0.5rem',
            transition: 'background 0.2s ease'
        }}
        onMouseEnter={(e) => e.currentTarget.style.background = 'var(--border)'}
        onMouseLeave={(e) => e.currentTarget.style.background = 'none'}
    >
        {icon}
    </button>
);

export default Navbar;
