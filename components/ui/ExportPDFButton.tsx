'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Download, Loader2 } from 'lucide-react';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

export default function ExportPDFButton({ username, color, borderColor }: { username: string; color: string; borderColor: string }) {
  const [isExporting, setIsExporting] = useState(false);

  const handleExport = async () => {
    setIsExporting(true);
    try {
      const container = document.querySelector('.portfolio-container') as HTMLElement;
      if (!container) throw new Error('Container not found');

      // Fetch the avatar as base64 in the background
      const avatarImg = document.querySelector('.avatar-image') as HTMLImageElement;
      let base64data = '';
      if (avatarImg) {
        try {
          const proxyUrl = `/api/proxy-image?url=${encodeURIComponent(avatarImg.src)}`;
          const res = await fetch(proxyUrl);
          const blob = await res.blob();
          
          base64data = await new Promise<string>((resolve) => {
            const reader = new FileReader();
            reader.onloadend = () => resolve(reader.result as string);
            reader.readAsDataURL(blob);
          });
        } catch (e) {
          console.warn('Failed to convert avatar to base64:', e);
        }
      }

      // Capture the element using html2canvas with onclone manipulation
      const canvas = await html2canvas(container, {
        scale: 2, 
        useCORS: true, 
        backgroundColor: '#0a0a0f', // Match the dark background
        logging: false, // Turn off logging noise
        onclone: (clonedDoc) => {
          // Hide controls in the PDF
          const clonedControls = clonedDoc.querySelector('.portfolio-controls') as HTMLElement;
          if (clonedControls) {
            clonedControls.style.display = 'none';
          }

          // Strip all complex CSS rings and Framer Motion wrappers from the avatar container
          // and just put the raw base64 image inside so html2canvas renders it without CSS conflicts
          const clonedAvatarContainer = clonedDoc.querySelector('.avatar-container') as HTMLElement;
          if (clonedAvatarContainer && base64data) {
             clonedAvatarContainer.innerHTML = `<img src="${base64data}" style="width: 120px; height: 120px; border-radius: 50%; display: block; object-fit: cover;" crossorigin="anonymous" />`;
             // Reset container transforms that might have been intercepted mid-animation
             clonedAvatarContainer.style.transform = 'none';
             clonedAvatarContainer.style.opacity = '1';
          }
        }
      });

      const imgData = canvas.toDataURL('image/jpeg', 0.95);
      
      // Calculate PDF dimensions to fit the whole canvas smoothly
      const pdf = new jsPDF({
        orientation: 'portrait',
        unit: 'px',
        format: [canvas.width / 2, canvas.height / 2],
      });

      pdf.addImage(imgData, 'JPEG', 0, 0, canvas.width / 2, canvas.height / 2);
      pdf.save(`${username}-github-portfolio.pdf`);

    } catch (error) {
      console.error('Failed to export PDF:', error);
      alert('Failed to generate PDF. Check the console for details.');
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <motion.button
      onClick={handleExport}
      disabled={isExporting}
      className="share-btn"
      style={{
        background: `rgba(255, 255, 255, 0.05)`,
        border: `1px solid ${borderColor}`,
        color: color,
        marginBottom: '0.75rem',
      }}
      whileHover={{ scale: 1.05, backgroundColor: 'rgba(255, 255, 255, 0.1)' }}
      whileTap={{ scale: 0.95 }}
      title="Export portfolio as PDF"
    >
      {isExporting ? <Loader2 className="animate-spin w-4 h-4" /> : <Download className="w-4 h-4" />}
      <span className="font-medium text-sm" style={{ fontFamily: 'Inter, sans-serif' }}>
        {isExporting ? 'Exporting...' : 'Export PDF'}
      </span>
    </motion.button>
  );
}
