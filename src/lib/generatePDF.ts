import jsPDF from 'jspdf';
import { REPORT_SECTIONS, generatePaddingSections } from '@/data/reportData';
import { SatellitePersona } from '@/data/satellites';

export async function generateComplianceReportPDF(
  activeSatellite: SatellitePersona | null,
  authCode: string | null
) {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
  });

  const allSections = [...REPORT_SECTIONS, ...generatePaddingSections()];
  
  // Set fonts
  doc.setFont('courier', 'normal');
  
  let pageNumber = 1;
  const totalPages = allSections.length + 1; // 1 section per page roughly, plus title

  const addHeaderFooter = () => {
    // Header
    doc.setFontSize(8);
    doc.setTextColor(150);
    doc.text('DOCUMENT CLASSIFICATION: BREAKFAST CONFIDENTIAL', 105, 10, { align: 'center' });
    
    // Footer
    doc.text(`Page ${pageNumber} of ${totalPages} | IOBA Form CCR-2024`, 105, 287, { align: 'center' });
    doc.text(new Date().toISOString(), 15, 287);
    doc.text(authCode || 'NO_CODE', 195, 287, { align: 'right' });
    pageNumber++;
  };

  // --- Title Page ---
  addHeaderFooter();
  doc.setFontSize(24);
  doc.setTextColor(0);
  doc.text('COSMIC COMPLIANCE REPORT', 105, 100, { align: 'center' });
  
  doc.setFontSize(14);
  doc.text('Orbital Breakfast Authenticator', 105, 115, { align: 'center' });
  doc.text('Full Authorization Record', 105, 125, { align: 'center' });

  doc.setFontSize(12);
  doc.text(`Satellite Designate: ${activeSatellite?.name || 'CLASSIFIED'}`, 105, 150, { align: 'center' });
  doc.text(`Cosmic Toast License: ${authCode || 'PENDING'}`, 105, 160, { align: 'center' });
  
  doc.setFontSize(10);
  doc.text('Property of the International Orbital Breakfast Authority', 105, 200, { align: 'center' });

  // --- Content Pages ---
  for (let i = 0; i < allSections.length; i++) {
    doc.addPage();
    addHeaderFooter();
    
    const section = allSections[i];
    
    // Section Title
    doc.setFontSize(14);
    doc.setTextColor(0);
    doc.text(`${i + 1}. ${section.title}`, 20, 30);
    
    // Line separator
    doc.setLineWidth(0.5);
    doc.line(20, 35, 190, 35);
    
    // Section Content
    doc.setFontSize(10);
    let yPos = 45;
    
    if ('content' in section && typeof section.content === 'string') {
      const splitText = doc.splitTextToSize(section.content, 170);
      doc.text(splitText, 20, yPos);
      yPos += splitText.length * 5;
    }
    
    if ('fields' in section && section.fields) {
      section.fields.forEach((field: any) => {
        doc.setFont('courier', 'bold');
        doc.text(`${field.label}:`, 20, yPos);
        doc.setFont('courier', 'normal');
        
        const valueText = doc.splitTextToSize(field.value().toString(), 100);
        doc.text(valueText, 80, yPos);
        
        yPos += valueText.length * 5 + 2;
      });
    }
  }

  // Save PDF
  const filename = `COSMIC_COMPLIANCE_REPORT_${authCode || Date.now()}.pdf`;
  doc.save(filename);
}
