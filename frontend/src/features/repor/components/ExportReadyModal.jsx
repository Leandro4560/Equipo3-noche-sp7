// frontend/src/features/repor/components/ExportReadyModal.jsx
import React from 'react';
import { Dialog } from '@/shared/components/ui/dialog';
import { Button } from '@/shared/components/ui/button';
import { CheckCircle, Download, X } from 'lucide-react';

const ExportReadyModal = ({ 
  isOpen, 
  onClose, 
  onDownload,
  fileName = 'reporte-actividades.pdf',
  isLoading = false 
}) => {
  const handleDownload = () => {
    onDownload && onDownload();
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <div className="fixed inset-0 z-50 flex items-center justify-center">
        {/* Backdrop */}
        <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
        
        {/* Modal Content - CON SOMBRA EXACTA COMO ESPECIFICASTE */}
        <div 
          className="relative bg-white rounded-xl max-w-md w-full mx-4 p-6"
          style={{ boxShadow: '2px 2px 4px 0 rgba(0, 0, 0, 0.12)' }}
        >
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 text-gray-400 hover:text-gray-600 
                     rounded-lg hover:bg-gray-100 transition-colors"
            aria-label="Cerrar modal"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Content */}
          <div className="text-center">
            {/* Success Icon */}
            <div className="mx-auto w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4">
              <CheckCircle className="w-8 h-8 text-green-600" />
            </div>

            {/* Title - CON TIPOGRAFÍA EXACTA */}
            <h3 
              className="text-gray-800 font-roboto-flex font-medium mb-2"
              style={{ fontSize: '20px', fontWeight: 500, lineHeight: '24px' }}
            >
              El reporte está listo para exportar
            </h3>

            {/* Description - CON TIPOGRAFÍA EXACTA */}
            <p 
              className="text-gray-600 font-roboto-flex mb-6"
              style={{ fontSize: '14px', fontWeight: 400, lineHeight: '20px' }}
            >
              Tu reporte de actividades de usuario ha sido generado exitosamente y está listo para descargar.
            </p>

            {/* File Info */}
            <div className="bg-gray-50 rounded-lg p-3 mb-6 border border-gray-100">
              <p 
                className="text-gray-800 font-roboto-flex font-medium flex items-center justify-center gap-2"
                style={{ fontSize: '14px', fontWeight: 500 }}
              >
                <span>📄</span>
                <span>{fileName}</span>
              </p>
              <p 
                className="text-gray-500 font-roboto-flex mt-1"
                style={{ fontSize: '12px', fontWeight: 400 }}
              >
                Archivo PDF - Formato de reporte estándar
              </p>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-3">
              <Button
                variant="outline"
                onClick={onClose}
                className="flex-1 h-10 px-4 border-gray-200 text-gray-700 hover:bg-gray-50 
                         font-roboto-flex text-sm font-medium rounded-lg transition-colors"
              >
                Cancelar
              </Button>
              <Button
                onClick={handleDownload}
                disabled={isLoading}
                className="flex-1 h-10 px-4 bg-blue-600 hover:bg-blue-700 text-white 
                         font-roboto-flex text-sm font-medium rounded-lg transition-colors
                         disabled:opacity-50 disabled:cursor-not-allowed
                         flex items-center justify-center gap-2"
              >
                <Download className="w-4 h-4" />
                {isLoading ? 'Descargando...' : 'Descargar'}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </Dialog>
  );
};

export default ExportReadyModal;