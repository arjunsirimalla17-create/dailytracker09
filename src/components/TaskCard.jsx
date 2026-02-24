import React from 'react';
import { CheckCircle2, Circle, Clock, Trash2, Edit3, AlertCircle } from 'lucide-react';
import { useTasks } from '../context/TaskContext';

const TaskCard = ({ task }) => {
    const { toggleTaskCompletion, deleteTask } = useTasks();

    const getPriorityColor = (priority) => {
        switch (priority) {
            case 'High': return 'var(--error)';
            case 'Medium': return 'var(--warning)';
            case 'Low': return 'var(--success)';
            default: return 'var(--muted)';
        }
    };

    return (
        <div className="card glass task-card" style={{
            display: 'flex',
            alignItems: 'center',
            gap: '1rem',
            padding: '1.25rem',
            transition: 'all 0.2s ease',
            borderLeft: `4px solid ${getPriorityColor(task.priority)}`,
            opacity: task.completed ? 0.6 : 1,
            transform: task.completed ? 'scale(0.98)' : 'scale(1)'
        }}>
            <button
                onClick={() => toggleTaskCompletion(task.id)}
                style={{ background: 'none', color: task.completed ? 'var(--success)' : 'var(--muted)' }}
            >
                {task.completed ? <CheckCircle2 size={24} /> : <Circle size={24} />}
            </button>

            <div style={{ flex: 1 }}>
                <h4 style={{
                    fontSize: '1rem',
                    fontWeight: 600,
                    textDecoration: task.completed ? 'line-through' : 'none',
                    color: task.completed ? 'var(--muted)' : 'var(--foreground)'
                }}>
                    {task.title}
                </h4>
                <div style={{ display: 'flex', gap: '1rem', marginTop: '0.5rem', fontSize: '0.75rem', color: 'var(--muted)' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                        <Clock size={14} />
                        <span>{task.deadline}</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                        <AlertCircle size={14} color={getPriorityColor(task.priority)} />
                        <span style={{ fontWeight: 600, color: getPriorityColor(task.priority) }}>{task.priority}</span>
                    </div>
                    <span style={{
                        backgroundColor: 'var(--border)',
                        padding: '0.1rem 0.4rem',
                        borderRadius: '4px',
                        fontSize: '0.7rem'
                    }}>{task.category}</span>
                </div>
            </div>

            <div style={{ display: 'flex', gap: '0.5rem' }}>
                <IconButton tooltip="Edit" icon={<Edit3 size={18} />} />
                <IconButton
                    tooltip="Delete"
                    icon={<Trash2 size={18} />}
                    color="var(--error)"
                    onClick={() => deleteTask(task.id)}
                />
            </div>
        </div>
    );
};

const IconButton = ({ icon, onClick, color, tooltip }) => (
    <button
        onClick={onClick}
        style={{
            background: 'none',
            color: color || 'var(--muted)',
            padding: '0.4rem',
            borderRadius: '0.4rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
        }}
        onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'var(--border)'}
        onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
        title={tooltip}
    >
        {icon}
    </button>
);

export default TaskCard;
