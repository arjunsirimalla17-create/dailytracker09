import React, { createContext, useContext, useState, useEffect } from 'react';

const TaskContext = createContext();

export const useTasks = () => useContext(TaskContext);

export const TaskProvider = ({ children }) => {
    const [tasks, setTasks] = useState(() => {
        const saved = localStorage.getItem('trackmate_tasks');
        return saved ? JSON.parse(saved) : [
            { id: 1, title: 'Study Java - Collection Framework', priority: 'High', category: 'Java Practice', deadline: '2026-02-25', completed: false },
            { id: 2, title: 'LeetCode 75 - Two Pointers', priority: 'Medium', category: 'LeetCode', deadline: '2026-02-24', completed: true },
            { id: 3, title: 'Build TrackMate UI', priority: 'High', category: 'Coding Practice', deadline: '2026-02-26', completed: false },
        ];
    });

    const [habits, setHabits] = useState(() => {
        const saved = localStorage.getItem('trackmate_habits');
        return saved ? JSON.parse(saved) : [
            { id: 1, title: 'Wake up early', streak: 5, lastDone: '2026-02-24' },
            { id: 2, title: 'Study 2 hours', streak: 12, lastDone: '2026-02-24' },
            { id: 3, title: 'Drink water', streak: 3, lastDone: '2026-02-24' },
        ];
    });

    useEffect(() => {
        localStorage.setItem('trackmate_tasks', JSON.stringify(tasks));
    }, [tasks]);

    useEffect(() => {
        localStorage.setItem('trackmate_habits', JSON.stringify(habits));
    }, [habits]);

    const addTask = (task) => {
        setTasks([...tasks, { ...task, id: Date.now(), completed: false }]);
    };

    const updateTask = (id, updatedTask) => {
        setTasks(tasks.map(t => t.id === id ? { ...t, ...updatedTask } : t));
    };

    const deleteTask = (id) => {
        setTasks(tasks.filter(t => t.id !== id));
    };

    const toggleTaskCompletion = (id) => {
        setTasks(tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
    };

    const progress = tasks.length > 0
        ? Math.round((tasks.filter(t => t.completed).length / tasks.length) * 100)
        : 0;

    return (
        <TaskContext.Provider value={{
            tasks, habits, addTask, updateTask, deleteTask, toggleTaskCompletion, progress
        }}>
            {children}
        </TaskContext.Provider>
    );
};
