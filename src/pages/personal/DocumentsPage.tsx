import React, { useState } from 'react';
import { AppShell } from '@/components/app-shell';
import { useFinanceData } from '../../context/FinanceDataContext';
import { FileText, Upload } from 'lucide-react';

export const DocumentsPage: React.FC = () => {
  const { personal, uploadDocument } = useFinanceData();
  const { documents } = personal;

  const [uploading, setUploading] = useState(false);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    setTimeout(() => {
      uploadDocument('personal', file);
      setUploading(false);
    }, 800);
  };

  return (
    <AppShell>
      <div className="space-y-6 animate-fade-in">
        {/* Upload Banner */}
        <div className="liquid-glass rounded-2xl p-6 border border-dashed border-white/20 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-white/[0.06] border border-white/10 flex items-center justify-center text-accent">
              <Upload className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white">Upload Statements & Financial Records</h3>
              <p className="text-xs text-white/60 mt-0.5">PDF statements, Form 16, Salary Slips, Investment Reports</p>
            </div>
          </div>

          <label className="cursor-pointer inline-flex items-center justify-center gap-2 font-semibold text-black bg-white hover:bg-white/90 px-4 py-2.5 text-xs rounded-full transition-all">
            <Upload className="w-4 h-4" />
            <span>{uploading ? 'Processing Document...' : 'Upload File'}</span>
            <input type="file" onChange={handleFileUpload} accept=".pdf,.png,.jpg" className="hidden" />
          </label>
        </div>

        {/* Document Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {documents.map((doc) => (
            <div key={doc.id} className="liquid-glass rounded-2xl p-5 border border-white/10 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <FileText className="w-4 h-4 text-accent" />
                    <span className="text-xs font-mono font-semibold text-white truncate max-w-[180px]">
                      {doc.fileName}
                    </span>
                  </div>
                  <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
                    Processed
                  </span>
                </div>

                <p className="text-xs text-white/60 leading-relaxed mb-4">{doc.summary}</p>

                {/* Key Information */}
                <div className="p-3 rounded-xl bg-white/[0.03] border border-white/[0.06] space-y-1 text-xs font-mono mb-4">
                  {Object.entries(doc.keyData).map(([k, v]) => (
                    <div key={k} className="flex justify-between">
                      <span className="text-white/50">{k}:</span>
                      <span className="text-white font-semibold">{v}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-3 border-t border-white/10 flex items-center justify-between text-xs text-white/40 font-mono">
                <span>Size: {doc.fileSize}</span>
                <span>Date: {doc.uploadedAt}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </AppShell>
  );
};
