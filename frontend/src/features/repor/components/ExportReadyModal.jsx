import React from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/shared/components/ui/dialog';
import { Button } from '@/shared/components/ui/button';
import { CheckCircle, Download, X } from 'lucide-react';

const ExportReadyModal = ({ isOpen, onClose, onDownload, exportFormat = 'PDF' }) => {
  const handleDownloadAction = () => {
    onDownload();
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <div className="flex items-center gap-3 mb-2">
            <CheckCircle className="h-6 w-6 text-green-600" />
            <DialogTitle className="text-heading-4 text-gray-800 font-roboto-flex">
              Reporte Listo
            </DialogTitle>
          </div>
          <DialogDescription className="text-body-base text-gray-600 font-roboto-flex">
            El reporte está listo para exportar en formato {exportFormat}. 
            Haz clic en el botón de descarga para obtener tu archivo.
          </DialogDescription>
        </DialogHeader>

        <DialogFooter className="flex flex-col sm:flex-row gap-3 sm:gap-2">
          <Button
            variant="outline"
            onClick={onClose}
            className="w-full sm:w-auto"
          >
            <X className="w-4 h-4 mr-2" />
            <span className="text-button">Cancelar</span>
          </Button>
          
          <Button
            variant="stokia"
            onClick={handleDownloadAction}
            className="w-full sm:w-auto"
          >
            <Download className="w-4 h-4 mr-2" />
            <span className="text-button">Descargar Reporte</span>
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default ExportReadyModal;