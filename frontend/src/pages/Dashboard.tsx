import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import { Download, RefreshCcw, AlertCircle, CheckCircle2 } from 'lucide-react';
import { useLocation, useNavigate } from 'react-router-dom';
import { ScoreGauge } from '../components/ui/ScoreGauge';
import { GlassCard } from '../components/ui/GlassCard';
import { NeonButton } from '../components/ui/NeonButton';
// @ts-expect-error - html2pdf doesn't have official types for the minified bundle
import html2pdf from 'html2pdf.js/dist/html2pdf.bundle.min.js';

export const Dashboard: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [isGenerating, setIsGenerating] = React.useState(false);
  const results = location.state?.results;
  const reportRef = useRef<HTMLDivElement>(null);

  // Use state initializer to maintain purity and stability across renders
  const [reportMetadata] = React.useState(() => ({ 
    id: `NS-${Math.random().toString(36).substr(2, 9).toUpperCase()}`, 
    date: new Date().toLocaleDateString() 
  }));

  // Ensure page starts at the top on mount
  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // Use real results if available, otherwise fallback to mock for safety
  const data = results || {
    overall_match: 0,
    skills_match: 0,
    experience_match: 0,
    education_match: 0,
    missing_keywords: [],
    strategic_improvements: ["No analysis data available. Please run an analysis from the landing page."],
    resume_preview: "..."
  };

  const displayData = {
    score: Math.round(((data.frontend_score || 0) + (data.backend_score || 0) + (data.ai_score || 0)) / 3),
    categories: [
      { label: 'Frontend Mastery', value: (data.frontend_score || 0) as number, color: 'text-primary', reasoning: data.score_reasoning?.frontend as string },
      { label: 'Backend Robustness', value: (data.backend_score || 0) as number, color: 'text-secondary', reasoning: data.score_reasoning?.backend as string },
      { label: 'AI/ML Intelligence', value: (data.ai_score || 0) as number, color: 'text-green-400', reasoning: data.score_reasoning?.ai as string }
    ],
    strengths: (data.strengths || []) as string[],
    weaknesses: (data.weaknesses || []) as string[],
    recommendation: (data.hire_recommendation || 'MAYBE') as string,
    roles: (data.recommended_roles || []) as string[]
  };

  const handleDownload = async () => {
    console.log("🚀 Starting PDF generation with CSS Sanitizer...");
    const element = reportRef.current;
    if (!element) {
      console.error("❌ Report element not found");
      return;
    }

    setIsGenerating(true);

    const opt = {
      margin: [10, 10],
      filename: `NeuralScan_Report_${new Date().getTime()}.pdf`,
      image: { type: 'jpeg', quality: 0.98 },
      html2canvas: { 
        scale: 2, 
        useCORS: true, 
        letterRendering: true,
        backgroundColor: '#020617',
        logging: false,
        onclone: (clonedDoc: Document) => {
          // SURGICAL SANITIZER: Replace oklch with safe colors instead of deleting rules
          const styles = Array.from(clonedDoc.getElementsByTagName('style'));
          for (const style of styles) {
            if (style.innerHTML.includes('oklch')) {
              // Replace any oklch(...) function with a safe gray color
              style.innerHTML = style.innerHTML.replace(/oklch\([^)]+\)/g, '#94a3b8');
            }
          }
          
          // Lock the width to ensure consistent layout in the PDF
          const clonedElement = clonedDoc.getElementById('report-to-download');
          if (clonedElement) {
            clonedElement.style.width = '850px';
            clonedElement.style.margin = '0 auto';
          }

          // Force standard background
          clonedDoc.body.style.backgroundColor = '#020617';
        }
      },
      jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
    };

    try {
      await html2pdf().set(opt).from(element).save();
      console.log("✅ PDF Downloaded successfully");
    } catch (err) {
      console.error("❌ PDF Generation error:", err);
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 p-4 md:p-8">
      <div className="max-w-6xl mx-auto pt-12 mt-10">
        {/* Header - Non-printing area */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-6 no-print">
          <div className="flex gap-4">
            <NeonButton 
              variant="secondary" 
              className="flex items-center gap-2"
              onClick={handleDownload}
              disabled={isGenerating}
            >
              <Download size={18} />
              {isGenerating ? 'Generating...' : 'Download PDF'}
            </NeonButton>
            <NeonButton 
              className="flex items-center gap-2"
              onClick={() => navigate('/')}
            >
              <RefreshCcw size={18} />
              New Analysis
            </NeonButton>
          </div>
        </div>

        {/* VISIBLE DASHBOARD UI */}
        <div className="max-w-4xl mx-auto space-y-8 ">
          <div className="space-y-8">
            <GlassCard className="flex flex-col md:flex-row items-center gap-12 p-10">
              <ScoreGauge score={displayData.score} size={240} />
              <div className="flex-1 w-full space-y-8">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-3xl font-bold tracking-tight">Neural Alignment Report</h2>
                    <p className="text-gray-400 text-sm font-mono mt-1">Status: Evaluation Complete</p>
                  </div>
                  <div className={`px-6 py-2 rounded-xl border-2 flex flex-col items-center ${
                    displayData.recommendation === 'YES' ? 'bg-green-400/5 border-green-400/30 text-green-400' : 
                    displayData.recommendation === 'MAYBE' ? 'bg-amber-400/5 border-amber-400/30 text-amber-400' : 
                    'bg-red-400/5 border-red-400/30 text-red-400'
                  }`}>
                    <span className="text-[10px] uppercase tracking-[0.2em] font-bold opacity-60">Verdict</span>
                    <span className="text-xl font-black">{displayData.recommendation}</span>
                  </div>
                </div>

                <div className="space-y-6">
                  {displayData.categories.map((cat, idx) => (
                    <div key={idx} className="group">
                      <div className="flex justify-between text-sm mb-2">
                        <span className="text-gray-400 group-hover:text-white transition-colors">{cat.label}</span>
                        <span className={`${cat.color} font-bold`}>{cat.value}%</span>
                      </div>
                      <div className="h-2.5 bg-white/5 rounded-full overflow-hidden mb-2">
                        <motion.div 
                          initial={{ width: 0 }}
                          animate={{ width: `${cat.value}%` }}
                          transition={{ duration: 1.5, delay: idx * 0.2 }}
                          className={`h-full bg-current ${cat.color} shadow-[0_0_10px_rgba(0,0,0,0.5)]`}
                        />
                      </div>
                      {cat.reasoning && (
                        <p className="text-[11px] text-gray-500 font-medium italic pl-1">
                          ↳ {cat.reasoning}
                        </p>
                      )}
                    </div>
                  ))}
                </div>

                <div className="pt-4 border-t border-white/5">
                   <span className="text-[10px] uppercase tracking-widest font-bold text-gray-500 block mb-3">Target Roles</span>
                   <div className="flex flex-wrap gap-2">
                     {displayData.roles.map((role, i) => (
                       <span key={i} className="px-3 py-1 bg-white/5 border border-white/10 rounded-lg text-xs font-medium text-gray-300">
                         {role}
                       </span>
                     ))}
                   </div>
                </div>
              </div>
            </GlassCard>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
              <GlassCard className="border-l-4 border-l-green-400/50">
                <div className="flex items-center gap-2 mb-6">
                  <div className="w-8 h-8 rounded-lg bg-green-400/10 flex items-center justify-center">
                    <CheckCircle2 size={18} className="text-green-400" />
                  </div>
                  <h3 className="font-bold uppercase tracking-widest text-xs">Core Strengths</h3>
                </div>
                <div className="space-y-3">
                  {displayData.strengths.map((item, idx) => (
                    <div key={idx} className="flex items-center gap-3 px-3 py-2 rounded-lg bg-white/[0.02] border border-white/5">
                      <div className="w-1.5 h-1.5 rounded-full bg-green-400" />
                      <span className="text-sm text-gray-300 capitalize">{item}</span>
                    </div>
                  ))}
                </div>
              </GlassCard>

              <GlassCard className="border-l-4 border-l-amber-400/50">
                <div className="flex items-center gap-2 mb-6">
                  <div className="w-8 h-8 rounded-lg bg-amber-400/10 flex items-center justify-center">
                    <AlertCircle size={18} className="text-amber-400" />
                  </div>
                  <h3 className="font-bold uppercase tracking-widest text-xs">Improvement Areas</h3>
                </div>
                <div className="space-y-3 ">
                  {displayData.weaknesses.map((item, idx) => (
                    <div key={idx} className="flex items-center gap-3 px-3 py-2 rounded-lg bg-white/[0.02] border border-white/5">
                      <div className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                      <span className="text-sm text-gray-300 capitalize">{item}</span>
                    </div>
                  ))}
                </div>
              </GlassCard>
            </div>
          </div>
        </div>

        {/* HIDDEN PDF-ONLY REPORT */}
        <div style={{ position: 'absolute', left: '-9999px', top: '-9999px' }}>
          <div 
            id="report-to-download"
            ref={reportRef} 
            style={{ 
              width: '800px', 
              padding: '60px', 
              backgroundColor: '#ffffff', 
              color: '#0f172a',
              fontFamily: 'Inter, sans-serif' 
            }}
          >
            {/* Report Header */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', borderBottom: '2px solid #e2e8f0', paddingBottom: '30px', marginBottom: '40px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                <img src="/logo.png" alt="Logo" style={{ width: '50px', height: '50px', objectFit: 'contain' }} />
                <div>
                  <h1 style={{ fontSize: '24px', fontWeight: '800', color: '#0f172a', margin: 0, letterSpacing: '-0.02em' }}>NEURALSCAN AI</h1>
                  <p style={{ fontSize: '10px', color: '#64748b', marginTop: '2px', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Intelligence Report v2.1</p>
                </div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <p style={{ fontSize: '11px', color: '#94a3b8', margin: 0 }}>ID: {reportMetadata.id}</p>
                <p style={{ fontSize: '11px', color: '#94a3b8', margin: 0 }}>DATE: {reportMetadata.date}</p>
              </div>
            </div>

            {/* Executive Summary */}
            <div style={{ display: 'flex', gap: '40px', marginBottom: '50px' }}>
              <div style={{ 
                width: '180px', 
                height: '180px', 
                borderRadius: '50%', 
                border: '12px solid #f1f5f9', 
                display: 'flex', 
                flexDirection: 'column', 
                alignItems: 'center', 
                justifyContent: 'center',
                background: '#f8fafc'
              }}>
                <span style={{ fontSize: '42px', fontWeight: '900', color: '#0f172a' }}>{displayData.score}%</span>
                <span style={{ fontSize: '10px', fontWeight: '700', color: '#64748b', textTransform: 'uppercase' }}>Overall Fit</span>
              </div>
              
              <div style={{ flex: 1, paddingTop: '10px' }}>
                <h2 style={{ fontSize: '18px', fontWeight: '800', marginBottom: '15px', color: '#334155' }}>Executive Verdict</h2>
                <div style={{ 
                  display: 'inline-block', 
                  padding: '8px 20px', 
                  borderRadius: '8px', 
                  fontWeight: '900', 
                  fontSize: '20px',
                  backgroundColor: displayData.recommendation === 'YES' ? '#dcfce7' : displayData.recommendation === 'MAYBE' ? '#fef3c7' : '#fee2e2',
                  color: displayData.recommendation === 'YES' ? '#166534' : displayData.recommendation === 'MAYBE' ? '#92400e' : '#991b1b',
                  marginBottom: '20px'
                }}>
                  {displayData.recommendation === 'YES' ? 'STRONGLY RECOMMENDED' : displayData.recommendation === 'MAYBE' ? 'CONSIDER WITH INTERVIEW' : 'NOT RECOMMENDED'}
                </div>
                <p style={{ fontSize: '14px', color: '#475569', lineHeight: '1.6', margin: 0 }}>
                  Subject analysis complete. The candidate demonstrates <strong>{displayData.score}%</strong> alignment with neural core competencies. 
                  Recommended deployment roles include: {displayData.roles.join(', ')}.
                </p>
              </div>
            </div>

            {/* Skill Heatmap */}
            <div style={{ marginBottom: '50px' }}>
              <h3 style={{ fontSize: '14px', fontWeight: '800', color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '20px', borderBottom: '1px solid #f1f5f9', paddingBottom: '10px' }}>Competency Heatmap</h3>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '20px' }}>
                {displayData.categories.map((cat, i) => (
                  <div key={i} style={{ padding: '20px', backgroundColor: '#f8fafc', borderRadius: '12px', border: '1px solid #e2e8f0' }}>
                    <p style={{ fontSize: '11px', fontWeight: '700', color: '#64748b', margin: '0 0 8px 0', textTransform: 'uppercase' }}>{cat.label}</p>
                    <p style={{ fontSize: '24px', fontWeight: '900', color: '#0f172a', margin: '0 0 15px 0' }}>{cat.value}%</p>
                    <div style={{ height: '6px', backgroundColor: '#e2e8f0', borderRadius: '3px', overflow: 'hidden' }}>
                      <div style={{ width: `${cat.value}%`, height: '100%', backgroundColor: i === 0 ? '#0ea5e9' : i === 1 ? '#8b5cf6' : '#10b981' }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Tactical Roadmap */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '40px' }}>
              <div>
                <h3 style={{ fontSize: '14px', fontWeight: '800', color: '#16a34a', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '20px' }}>Core Strengths</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  {displayData.strengths.map((s, i) => (
                    <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '13px', color: '#334155', fontWeight: '500' }}>
                      <div style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: '#16a34a' }} />
                      {s}
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <h3 style={{ fontSize: '14px', fontWeight: '800', color: '#ea580c', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '20px' }}>Improvement Areas</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  {displayData.weaknesses.map((w, i) => (
                    <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '13px', color: '#334155', fontWeight: '500' }}>
                      <div style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: '#ea580c' }} />
                      {w}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Footer */}
            <div style={{ marginTop: '80px', paddingTop: '20px', borderTop: '1px solid #f1f5f9', display: 'flex', justifyContent: 'between', alignItems: 'center' }}>
              <p style={{ fontSize: '10px', color: '#94a3b8', margin: 0 }}>
                This report is generated by NeuralScan AI. © {new Date().getFullYear()} NeuralScan Systems.
              </p>
              <p style={{ fontSize: '10px', color: '#94a3b8', margin: 0, fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                Architected by <span style={{ color: '#000' }}>Meet Dobariya</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

