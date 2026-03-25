'use client';

import { useOBAStore } from '@/store/useOBAStore';
import { REPORT_SECTIONS, generatePaddingSections } from '@/data/reportData';
import { motion } from 'framer-motion';
import GlowButton from './GlowButton';
import { useMemo } from 'react';

export default function CosmicReport() {
  const { authState, resetAuthorization, activeSatellite } = useOBAStore();

  const allSections = useMemo(() => {
    return [...REPORT_SECTIONS, ...generatePaddingSections()];
  }, []);

  if (authState !== 'REPORT') return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="fixed inset-0 z-50 bg-void/95 overflow-y-auto"
    >
      <div className="max-w-4xl mx-auto py-8 px-4">
        {/* Report Header */}
        <div className="text-center mb-8 border-b border-plasma-cyan/20 pb-8">
          <div className="font-mono text-[10px] text-ghost/40 mb-2">DOCUMENT CLASSIFICATION: BREAKFAST CONFIDENTIAL</div>
          <h1 className="font-display text-3xl font-bold text-plasma-cyan glow-text-cyan mb-2">
            COSMIC COMPLIANCE REPORT
          </h1>
          <h2 className="font-mono text-sm text-ghost/60">
            Orbital Breakfast Authenticator — Full Authorization Record
          </h2>
          <div className="font-mono text-[10px] text-ghost/40 mt-3 space-y-0.5">
            <div>GENERATED: {new Date().toISOString()}</div>
            <div>AUTHORITY: International Orbital Breakfast Authority (IOBA)</div>
            <div>SATELLITE: {activeSatellite?.name || 'CLASSIFIED'} [{activeSatellite?.designation || 'NORAD-XXXXX'}]</div>
            <div>PAGES: {allSections.length} | SECTIONS: {allSections.length} | REGULATIONS CHECKED: 847</div>
          </div>
        </div>

        {/* Table of Contents */}
        <div className="mb-8 bg-deep-space/50 border border-plasma-cyan/10 rounded-sm p-4">
          <h3 className="font-mono text-sm text-plasma-cyan font-bold mb-3">TABLE OF CONTENTS</h3>
          <div className="grid grid-cols-2 gap-1">
            {allSections.map((section, i) => (
              <div key={i} className="font-mono text-[10px] text-ghost/50 flex justify-between">
                <span className="truncate mr-2">{i + 1}. {section.title}</span>
                <span className="text-ghost/30 shrink-0">p.{i + 1}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Report Sections */}
        {allSections.map((section, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.3 }}
            className="mb-6 bg-deep-space/30 border border-plasma-cyan/5 rounded-sm p-5"
          >
            <div className="flex items-center gap-3 mb-3">
              <span className="font-mono text-[10px] text-ghost/30 bg-void px-2 py-0.5 rounded-sm">
                SECTION {i + 1}
              </span>
              <h3 className="font-mono text-sm text-plasma-cyan font-bold">{section.title}</h3>
            </div>

            {'content' in section && typeof section.content === 'string' && (
              <div className="font-mono text-xs text-ghost/70 leading-relaxed whitespace-pre-line">
                {section.content}
              </div>
            )}

            {'fields' in section && section.fields && (
              <div className="space-y-1">
                {section.fields.map((field: { label: string; value: () => string }, j: number) => (
                  <div key={j} className="flex font-mono text-xs">
                    <span className="text-ghost/40 w-48 shrink-0">{field.label}:</span>
                    <span className="text-starlight">{field.value()}</span>
                  </div>
                ))}
              </div>
            )}

            <div className="mt-3 pt-2 border-t border-ghost/5 font-mono text-[9px] text-ghost/20">
              Page {i + 1} of {allSections.length} | Classification: BREAKFAST CONFIDENTIAL | IOBA Form CCR-2024
            </div>
          </motion.div>
        ))}

        {/* Report Footer */}
        <div className="text-center py-8 border-t border-plasma-cyan/20 space-y-4">
          <div className="font-mono text-[10px] text-ghost/30">
            END OF COSMIC COMPLIANCE REPORT — {allSections.length} SECTIONS DOCUMENTED
          </div>
          <div className="font-mono text-[10px] text-ghost/20">
            This document is the property of the International Orbital Breakfast Authority. 
            Unauthorized distribution of breakfast compliance data is punishable under Cosmic Bread Code Section 847.9(f).
          </div>
          <div className="flex justify-center gap-3">
            <GlowButton variant="cyan" onClick={resetAuthorization}>
              ← RETURN TO DASHBOARD
            </GlowButton>
            <GlowButton variant="purple" onClick={() => {
              import('@/lib/generatePDF').then(({ generateComplianceReportPDF }) => {
                generateComplianceReportPDF(activeSatellite, "OBA-GENERATED");
              });
            }}>
              📥 DOWNLOAD PDF REPORT
            </GlowButton>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
