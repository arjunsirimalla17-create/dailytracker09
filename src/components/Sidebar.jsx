import React from 'react';
import { Calendar, Clock, List, Zap, PlusCircle, Settings, Coffee, Code, Dumbbell, Heart } from 'lucide-react';

const Sidebar = () => {
    return (
        <aside style={{
            position: 'fixed',
            left: 0,
            top: '64px',
            bottom: 0,
            width: '260px',
            borderRight: '1px solid var(--border)',
            padding: '1.5rem',
            display: 'flex',
            flexDirection: 'column',
            gap: '2rem',
            overflowY: 'auto'
        }}>
            <section>
                <SidebarTitle label="Timeline" />
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                    <SidebarLink icon={<Calendar size={18} />} label="Today" active count={8} />
                    <SidebarLink icon={<Clock size={18} />} label="Upcoming" />
                    <SidebarLink icon={<List size={18} />} label="Categories" />
                    <SidebarLink icon={<Zap size={18} />} label="Habits" />
                </div>
            </section>

            <section>
                <SidebarTitle label="Categories" />
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                    <SidebarLink icon={<Code size={18} color="#6366f1" />} label="Java Practice" />
                    <SidebarLink icon={<Coffee size={18} color="#ec4899" />} label="LeetCode" />
                    <SidebarLink icon={<Dumbbell size={18} color="#22c55e" />} label="Exercise" />
                    <SidebarLink icon={<Heart size={18} color="#ef4444" />} label="Health" />
                </div>
            </section>

            <div style={{ marginTop: 'auto' }}>
                <button style={{
                    width: '100%',
                    backgroundColor: 'var(--primary)',
                    color: 'white',
                    padding: '0.75rem',
                    borderRadius: 'var(--radius)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '0.5rem',
                    fontWeight: 600,
                    marginBottom: '1rem'
                }}>
                    <PlusCircle size={20} />
                    <span>New Task</span>
                </button>
                <SidebarLink icon={<Settings size={18} />} label="Settings" />
            </div>
        </aside>
    );
};

const SidebarTitle = ({ label }) => (
    <h3 style={{
        fontSize: '0.75rem',
        textTransform: 'uppercase',
        letterSpacing: '0.05em',
        color: 'var(--muted)',
        fontWeight: 600,
        marginBottom: '1rem',
        paddingLeft: '0.75rem'
    }}>
        {label}
    </h3>
);

const SidebarLink = ({ icon, label, active, count, color }) => (
    <a href="#" style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0.75rem',
        borderRadius: 'var(--radius)',
        backgroundColor: active ? 'rgba(99, 102, 241, 0.1)' : 'transparent',
        color: active ? 'var(--primary)' : 'var(--foreground)',
        transition: 'all 0.2s ease',
    }}
        className="sidebar-link"
        onMouseEnter={(e) => !active && (e.currentTarget.style.backgroundColor = 'var(--border)')}
        onMouseLeave={(e) => !active && (e.currentTarget.style.backgroundColor = 'transparent')}
    >
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <span style={{ color: color || (active ? 'var(--primary)' : 'var(--muted)') }}>{icon}</span>
            <span style={{ fontWeight: active ? 600 : 500, fontSize: '0.9rem' }}>{label}</span>
        </div>
        {count !== undefined && (
            <span style={{
                backgroundColor: active ? 'var(--primary)' : 'var(--border)',
                color: active ? 'white' : 'var(--muted)',
                fontSize: '0.75rem',
                padding: '0.1rem 0.5rem',
                borderRadius: '1rem',
                fontWeight: 600
            }}>
                {count}
            </span>
        )}
    </a>
);

export default Sidebar;
