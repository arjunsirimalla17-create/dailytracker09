import React from 'react';
import { motion } from 'framer-motion';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area, PieChart, Pie, Cell } from 'recharts';
import { TrendingUp, Award, Calendar } from 'lucide-react';

const taskData = [
    { name: 'Mon', completed: 4, goal: 8 },
    { name: 'Tue', completed: 7, goal: 8 },
    { name: 'Wed', completed: 5, goal: 8 },
    { name: 'Thu', completed: 8, goal: 8 },
    { name: 'Fri', completed: 6, goal: 10 },
    { name: 'Sat', completed: 9, goal: 10 },
    { name: 'Sun', completed: 3, goal: 5 },
];

const categoryData = [
    { name: 'Java Practice', value: 45 },
    { name: 'LeetCode', value: 25 },
    { name: 'Project Work', value: 20 },
    { name: 'Health', value: 10 },
];

const COLORS = ['#6366f1', '#ec4899', '#8b5cf6', '#22c55e'];

const Reports = () => {
    return (
        <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem' }}
        >
            <header>
                <h2 style={{ fontSize: '2rem', fontWeight: 800 }}>Performance Analytics</h2>
                <p style={{ color: 'var(--muted)', marginTop: '0.5rem' }}>Track your productivity trends and category breakdown.</p>
            </header>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' }}>
                <StatCard title="Weekly Completion Rate" value="78%" icon={<TrendingUp color="#22c55e" />} trend="+12% from last week" />
                <StatCard title="Average Study Hours" value="4.5h" icon={<Calendar color="#6366f1" />} trend="+0.5h from last week" />
                <StatCard title="Best Streak" value="12 Days" icon={<Award color="#f59e0b" />} trend="Current streak: 5 days" />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '1.5rem' }}>
                {/* Weekly Progress Chart */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.2 }}
                    className="card glass"
                >
                    <h3 style={{ marginBottom: '2rem', fontSize: '1.1rem', fontWeight: 700 }}>Weekly Task Performance</h3>
                    <div style={{ height: '300px', width: '100%' }}>
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={taskData}>
                                <defs>
                                    <linearGradient id="colorCompleted" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="var(--primary)" stopOpacity={0.3} />
                                        <stop offset="95%" stopColor="var(--primary)" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border)" />
                                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: 'var(--muted)', fontSize: 12 }} />
                                <YAxis axisLine={false} tickLine={false} tick={{ fill: 'var(--muted)', fontSize: 12 }} />
                                <Tooltip
                                    contentStyle={{ backgroundColor: 'var(--card)', borderColor: 'var(--border)', borderRadius: '8px', color: 'var(--foreground)' }}
                                    itemStyle={{ color: 'var(--primary)' }}
                                />
                                <Area type="monotone" dataKey="completed" stroke="var(--primary)" strokeWidth={3} fillOpacity={1} fill="url(#colorCompleted)" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </motion.div>

                {/* Category Breakdown */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.3 }}
                    className="card glass"
                >
                    <h3 style={{ marginBottom: '2rem', fontSize: '1.1rem', fontWeight: 700 }}>Category Distribution</h3>
                    <div style={{ height: '300px', width: '100%' }}>
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie
                                    data={categoryData}
                                    cx="50%"
                                    cy="50%"
                                    innerRadius={60}
                                    outerRadius={80}
                                    paddingAngle={5}
                                    dataKey="value"
                                >
                                    {categoryData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                    ))}
                                </Pie>
                                <Tooltip />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', marginTop: '1rem', justifyContent: 'center' }}>
                        {categoryData.map((item, index) => (
                            <div key={item.name} style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.8rem' }}>
                                <div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: COLORS[index] }}></div>
                                <span style={{ color: 'var(--muted)' }}>{item.name}</span>
                            </div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </motion.div>
    );
};

const StatCard = ({ title, value, icon, trend }) => (
    <motion.div
        whileHover={{ y: -5 }}
        className="card glass"
        style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}
    >
        <div style={{
            backgroundColor: 'rgba(255,255,255,0.05)',
            padding: '1rem',
            borderRadius: 'var(--radius)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            border: '1px solid var(--border)'
        }}>
            {icon}
        </div>
        <div>
            <div style={{ fontSize: '0.85rem', color: 'var(--muted)', fontWeight: 500 }}>{title}</div>
            <div style={{ fontSize: '1.75rem', fontWeight: 800, marginTop: '0.1rem' }}>{value}</div>
            <div style={{ fontSize: '0.75rem', marginTop: '0.25rem', color: trend.includes('+') ? 'var(--success)' : 'var(--muted)' }}>
                {trend}
            </div>
        </div>
    </motion.div>
);

export default Reports;
