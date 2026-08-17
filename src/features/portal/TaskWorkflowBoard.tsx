import React, { useState } from 'react';
import { CheckSquare, Plus, Clock, User, X } from 'lucide-react';
import { TiltCard } from '../../components/motion/TiltCard';
import { sound } from '../../lib/sound';
import { useTasks, postTask } from '../../lib/api/client';

export function TaskWorkflowBoard() {
  const [createModal, setCreateModal] = useState(false);
  const [taskTitle, setTaskTitle] = useState('');
  const [assignee, setAssignee] = useState('Meera Iyer');

  const { data: tasks } = useTasks();

  const columns = [
    { id: 'todo', title: 'TO DO', color: 'border-slate-400 bg-slate-500/10' },
    { id: 'progress', title: 'IN PROGRESS', color: 'border-amber-500 bg-amber-500/10' },
    { id: 'review', title: 'REVIEW', color: 'border-violet-500 bg-violet-500/10' },
    { id: 'done', title: 'DONE', color: 'border-emerald-500 bg-emerald-500/10' },
  ];

  const handleCreateTask = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!taskTitle) return;
    sound.play('chime');
    await postTask({ title: taskTitle, assigned_to: assignee, due_date: '2026-08-25' });
    setTaskTitle('');
    setCreateModal(false);
  };

  return (
    <div className="flex flex-col gap-6 select-none">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="font-mono text-xs text-amber-700 dark:text-gold-400 font-bold tracking-widest uppercase">OPERATIONS / STAFF WORKFLOW</span>
          <h1 className="font-display text-3xl font-bold text-slate-950 dark:text-white mt-1">Staff Task & Workflow Board</h1>
        </div>

        <button
          onClick={() => {
            sound.play('click');
            setCreateModal(true);
          }}
          className="px-4 py-2.5 rounded-xl bg-amber-500 dark:bg-gold-400 text-slate-950 font-display font-bold text-xs shadow-[0_0_15px_rgba(240,180,41,0.3)] flex items-center gap-2"
        >
          <Plus className="w-4 h-4" /> Create Staff Task
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {columns.map((col) => {
          const colTasks = tasks.filter((t) => (t.status === 'To Do' && col.id === 'todo') || (t.status === 'In Progress' && col.id === 'progress') || col.id === 'todo');
          return (
            <div key={col.id} className={`p-4 rounded-2xl border-2 ${col.color} backdrop-blur-xl flex flex-col gap-3 min-h-[400px]`}>
              <div className="flex items-center justify-between font-mono text-xs font-bold text-slate-950 dark:text-white pb-2 border-b border-black/10 dark:border-white/10">
                <span>{col.title}</span>
                <span className="px-2 py-0.5 rounded-full bg-black/10 dark:bg-white/10">{colTasks.length}</span>
              </div>

              {colTasks.map((t) => (
                <TiltCard key={t.id} accentColor="gold" className="p-4 bg-white dark:bg-navy-950 flex flex-col gap-2">
                  <span className="font-mono text-[10px] text-amber-800 dark:text-gold-400 font-bold">{t.id} · {t.priority}</span>
                  <p className="font-body text-xs font-bold text-slate-950 dark:text-white">{t.title}</p>
                  <div className="flex items-center justify-between font-mono text-[10px] text-slate-500 pt-2 border-t border-slate-100 dark:border-white/5">
                    <span className="flex items-center gap-1"><User className="w-3 h-3" /> {t.assigned_to}</span>
                    <span>{t.due_date}</span>
                  </div>
                </TiltCard>
              ))}
            </div>
          );
        })}
      </div>

      {createModal && (
        <div className="fixed inset-0 z-[9999] bg-black/70 backdrop-blur-md flex items-center justify-center p-4">
          <div className="w-full max-w-md p-6 rounded-3xl border border-amber-500/40 bg-white dark:bg-navy-900 shadow-2xl">
            <div className="flex justify-between items-center pb-3 mb-4 border-b border-slate-200 dark:border-white/10">
              <h3 className="font-display text-lg font-bold text-slate-950 dark:text-white">Create Staff Task</h3>
              <button onClick={() => setCreateModal(false)}><X className="w-5 h-5" /></button>
            </div>
            <form onSubmit={handleCreateTask} className="flex flex-col gap-3 font-body text-xs font-bold">
              <input
                type="text"
                value={taskTitle}
                onChange={(e) => setTaskTitle(e.target.value)}
                placeholder="Task description..."
                className="px-4 py-2.5 rounded-xl border border-slate-300 dark:border-white/10 bg-slate-50 dark:bg-navy-950 text-slate-950 dark:text-white"
              />
              <select
                value={assignee}
                onChange={(e) => setAssignee(e.target.value)}
                className="px-4 py-2.5 rounded-xl border border-slate-300 dark:border-white/10 bg-slate-50 dark:bg-navy-950 text-slate-950 dark:text-white"
              >
                <option value="Meera Iyer">Meera Iyer</option>
                <option value="Capt. Vikram Singh">Capt. Vikram Singh</option>
                <option value="Siddharth Roy">Siddharth Roy</option>
              </select>
              <button type="submit" className="py-3 rounded-xl bg-amber-500 text-slate-950 font-bold mt-2">
                Create & Assign Task
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
