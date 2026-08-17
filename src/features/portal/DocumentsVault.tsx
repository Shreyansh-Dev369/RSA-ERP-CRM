import React, { useState } from 'react';
import { FileText, Download, Upload, ShieldCheck, Search } from 'lucide-react';
import { TiltCard } from '../../components/motion/TiltCard';
import { sound } from '../../lib/sound';
import { useDocuments, uploadDocument } from '../../lib/api/client';

export function DocumentsVault() {
  const [activeCategory, setActiveCategory] = useState<'all' | 'student' | 'instructor'>('all');
  const { data: docs } = useDocuments();

  const filteredDocs = activeCategory === 'all' ? docs : docs.filter((d) => d.category === activeCategory);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    sound.play('chime');

    const formData = new FormData();
    formData.append('file', file);
    formData.append('name', file.name);
    formData.append('category', 'student');
    formData.append('owner', 'CAD-1001');

    await uploadDocument(formData);
    alert(`File '${file.name}' successfully uploaded to backend server disk!`);
  };

  return (
    <div className="flex flex-col gap-6 select-none">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="font-mono text-xs text-amber-700 dark:text-gold-400 font-bold tracking-widest uppercase">DIGITAL VAULT / DGCA RECORDS</span>
          <h1 className="font-display text-3xl font-bold text-slate-950 dark:text-white mt-1">DGCA Document Vault</h1>
        </div>

        <label className="px-4 py-2.5 rounded-xl bg-amber-500 dark:bg-gold-400 text-slate-950 font-display font-bold text-xs shadow-[0_0_15px_rgba(240,180,41,0.3)] flex items-center gap-2 cursor-pointer">
          <Upload className="w-4 h-4" /> Upload Document
          <input type="file" onChange={handleFileUpload} className="hidden" />
        </label>
      </div>

      <div className="flex gap-2 font-mono text-xs font-bold">
        {(['all', 'student', 'instructor'] as const).map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-3.5 py-1.5 rounded-xl uppercase transition-all ${activeCategory === cat ? 'bg-amber-500 text-slate-950' : 'bg-slate-200 dark:bg-navy-900 text-slate-600 dark:text-slate-400'}`}
          >
            {cat} ({cat === 'all' ? docs.length : docs.filter((d) => d.category === cat).length})
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {filteredDocs.map((doc) => (
          <TiltCard key={doc.id} accentColor="gold" className="p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between font-mono text-xs text-amber-800 dark:text-gold-400 font-bold mb-2">
                <span>{doc.id}</span>
                <span className="text-emerald-600 flex items-center gap-1"><ShieldCheck className="w-3.5 h-3.5" /> {doc.status}</span>
              </div>
              <h3 className="font-display text-base font-bold text-slate-950 dark:text-white">{doc.name}</h3>
              <p className="font-mono text-xs text-slate-500 mt-1 font-bold">Owner: {doc.owner}</p>
            </div>
            <div className="mt-4 pt-3 border-t border-slate-200 dark:border-white/10 flex items-center justify-between font-mono text-xs font-bold">
              <span>Date: {doc.date}</span>
              <button className="p-2 rounded-xl bg-slate-100 dark:bg-navy-900 text-amber-800 dark:text-gold-400"><Download className="w-4 h-4" /></button>
            </div>
          </TiltCard>
        ))}
      </div>
    </div>
  );
}
