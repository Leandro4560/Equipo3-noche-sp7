import React, { useState, useEffect } from 'react';
import { Button } from '@/shared/components/ui/button';
import { Calendar } from '@/shared/components/ui/calendar'; 
import { X } from 'lucide-react';
import CalendarioIcon from '../../../assets/calendario.svg';
import DesplegarIcon from '../../../assets/Desplegable.svg'; 

const STOCKIA_PRIMARY_600 = '#436086'; 
const STOCKIA_PRIMARY_700 = '#345070'; 
const STOCKIA_PRIMARY_950 = '#1D2634'; 
const STOCKIA_NEUTRAL_900 = '#383C41'; 
const STOCKIA_NEUTRAL_300_PRESSED_FILL = '#A8B3B8'; 
const STOCKIA_NEUTRAL_300_BORDER = '#D9D9D9'; 

const DateRangePicker = ({ onDateRangeChange, selectedRange = null }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [tempRange, setTempRange] = useState(selectedRange);

  useEffect(() => {
    setTempRange(selectedRange);
  }, [selectedRange]);

  const formatDateRange = (range) => {
    if (!range || !range.from) return 'Seleccionar fecha';
    
    const formatDateForButton = (date) => date.toLocaleDateString('es-ES', {
      day: 'numeric',
      month: 'short', 
      year: 'numeric'
    }).replace('.', ''); 

    if (range.to) {
      return `${formatDateForButton(range.from)} - ${formatDateForButton(range.to)}`;
    } else {
      return formatDateForButton(range.from);
    }
  };

  const handleApply = () => {
    onDateRangeChange(tempRange);
    setIsOpen(false);
  };

  const handleCancel = () => {
    setTempRange(selectedRange); 
    setIsOpen(false);
  };

  const isApplyEnabled = tempRange && tempRange.from;

  return (
    <>
      <Button
        onClick={() => setIsOpen(true)}
        className={`
            w-full h-9 text-white font-['Roboto_Flex'] text-sm font-normal rounded-lg
            bg-[${STOCKIA_PRIMARY_600}] 
            hover:bg-[${STOCKIA_PRIMARY_700}]
            justify-center 
        `} 
      >
        {formatDateRange(selectedRange)}
      </Button>

      {isOpen && (
        <div 
          className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4"
          onClick={(e) => {
            if (e.target === e.currentTarget) handleCancel();
          }}
        >
          <div 
                className="date-range-picker-modal bg-white rounded-[10px] shadow-lg w-full max-w-[480px] max-h-[90vh] overflow-y-auto"
                onClick={(e) => e.stopPropagation()}
            >
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b border-gray-100">
              <h3 className={`text-xl font-semibold font-['Roboto_Flex'] text-[${STOCKIA_PRIMARY_950}]`}>
                Selección de fechas
              </h3>
              <div className="flex items-center gap-3">
                <Button
                  variant="outline"
                  className={`
                    font-['Roboto_Flex'] text-sm h-9 px-4 rounded-lg text-[${STOCKIA_NEUTRAL_900}] bg-white border-2 border-solid border-[${STOCKIA_NEUTRAL_300_BORDER}] shadow-[0_2px_4px_0_rgba(0,0,0,0.06)]
                  `}
                >
                  <img src={CalendarioIcon} alt="Icono Calendario" className="mr-2 h-4 w-4 inline-block align-middle" />
                  <span className="align-middle">Fecha de inicio y fin</span>
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={handleCancel}
                  className="h-8 w-8 p-0"
                >
                  <X className="h-4 w-4 text-gray-500 hover:text-gray-700" />
                </Button>
              </div>
            </div>

            <div className="p-6 flex flex-col items-left">
                
                <style>{`
                   .date-range-picker-modal .rdp-nav {
                     display: none !important;
                   }

                   .date-range-picker-modal .rdp {
                     max-width: 370px !important;
                     width: 100% !important;
                     margin: 0 auto;
                   }
                   .date-range-picker-modal .rdp-month {
                     max-width: 370px !important;
                     width: 100% !important;
                     border: 1px solid #e6e8eb !important;
                     border-radius: 0.5rem !important;
                     padding: 0.7rem !important;
                     background: #fff !important;
                   }

                   .date-range-picker-modal .rdp-caption_dropdowns {
                     display: flex;
                     gap: 1rem;
                     justify-content: center;
                     width: 100%;
                     margin-bottom: 1rem;
                     transform: translateX(-0.8rem); 
                   }

                   .date-range-picker-modal .rdp-caption_dropdowns > .rdp-dropdown_root {
                     position: relative;
                     display: inline-block;
                     min-width: 140px;
                     max-width: 200px;
                   }

                   .date-range-picker-modal .rdp-dropdown_root select {
                     width: 100% !important;
                     min-width: 100% !important;
                     padding: 0.35rem 2.5rem 0.35rem 1rem !important;
                     border-radius: 0.5rem !important;
                     border: 1px solid #d1d5db !important;
                     background: #fff url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTYiIGhlaWdodD0iMTYiIHZpZXdCb3g9IjAgMCAxNiAxNiIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cGF0aCBkPSJNNCA2TDggMTBMMTIgNiIgc3Ryb2tlPSIjMWYyOTM3IiBzdHJva2Utd2lkdGg9IjIiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIvPjwvc3ZnPg==') no-repeat right 0.7rem center !important;
                     background-size: 16px !important;
                     font-size: 0.95rem !important;
                     font-weight: 500 !important;
                     font-family: 'Roboto Flex', system-ui, sans-serif !important;
                     box-shadow: 0 1px 2px rgba(0,0,0,0.05);
                     color: #1f2937 !important;
                     cursor: pointer !important;
                     appearance: none !important;
                   }
                   .date-range-picker-modal .rdp-dropdown_root select:hover {
                     border-color: #9ca3af !important;
                     box-shadow: 0 1px 3px rgba(0,0,0,0.1) !important;
                   }
                   .date-range-picker-modal .rdp-dropdown_root select:focus {
                     outline: none !important;
                     border-color: #436086 !important;
                     box-shadow: 0 0 0 3px rgba(67, 96, 134, 0.1) !important;
                   }

                   .date-range-picker-modal .rdp-day[aria-selected="true"],
                   .date-range-picker-modal .rdp-day_selected {
                     background: ${STOCKIA_PRIMARY_600} !important;
                     color: #ffffff !important;
                     border-color: ${STOCKIA_PRIMARY_600} !important;
                     box-shadow: none !important;
                   }
                   .date-range-picker-modal .rdp-day[aria-selected="true"]:hover,
                   .date-range-picker-modal .rdp-day_selected:hover {
                     background: ${STOCKIA_PRIMARY_700} !important;
                     color: #ffffff !important;
                   }
               
                   .date-range-picker-modal .rdp-day_range_middle,
                   .date-range-picker-modal [aria-selected="true"] + .rdp-day_range_middle {
                     background: ${STOCKIA_NEUTRAL_300_PRESSED_FILL} !important;
                     color: ${STOCKIA_PRIMARY_950} !important;
                   }
                `}</style>

                <Calendar
                    mode="range"
                    selected={tempRange}
                    onSelect={(range) => { setTempRange(range); }}
                    numberOfMonths={1}
                    captionLayout="dropdown"
                    fromYear={2000}
                    toYear={2030}
                    formatters={{
                      formatMonthDropdown: (date) => {
                        const months = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'];
                        return months[date.getMonth()];
                      },
                      formatWeekdayName: (date) => {
                        const days = ['Do', 'Lu', 'Ma', 'Mi', 'Ju', 'Vi', 'Sa'];
                        return days[date.getDay()];
                      },
                      formatWeekdayShort: (date) => {
                        const days = ['Do', 'Lu', 'Ma', 'Mi', 'Ju', 'Vi', 'Sa'];
                        return days[date.getDay()];
                      }
                    }}
                    className="w-full justify-center border-none"
                    classNames={{
                      months: "flex flex-col sm:flex-row space-y-4 sm:space-x-4 sm:space-y-0 mx-auto justify-center",
                      month: "space-y-4 flex flex-col items-center",
                      caption: "flex justify-center pt-1 relative items-center",
                      caption_dropdowns: "flex gap-2 w-full justify-center", 
                      nav: "hidden",
                      table: "w-full border-collapse mx-auto",
                      head_row: "flex justify-between mt-4 mb-2 gap-2",
                      head_cell: "text-[#1D2634] rounded-md w-9 font-normal text-sm font-['Roboto_Flex']",
                      dropdown: `border-2 border-solid border-[${STOCKIA_NEUTRAL_300_BORDER}] rounded-lg px-2 py-1 bg-white text-sm font-['Roboto_Flex']`,
                      caption_label: "hidden", 
                      head_row: "flex justify-between mt-2",
                      head_cell: `text-[${STOCKIA_PRIMARY_950}] rounded-md w-9 font-normal text-sm`,
                      row: "flex w-full mt-2",
                      cell: "text-center text-sm p-0 [&:has([aria-selected])]:bg-transparent first:[&:has([aria-selected])]:rounded-l-md last:[&:has([aria-selected])]:rounded-r-md focus-within:relative focus-within:z-20",
                      day: `h-9 w-9 p-0 font-['Roboto_Flex'] font-medium aria-selected:opacity-100 rounded-lg text-[${STOCKIA_PRIMARY_950}] hover:bg-gray-100`,
                      day_selected: `bg-[${STOCKIA_PRIMARY_600}] text-white hover:bg-[${STOCKIA_PRIMARY_700}] hover:text-white focus:bg-[${STOCKIA_PRIMARY_600}] focus:text-white`,
                      day_range_middle: `aria-selected:bg-[${STOCKIA_NEUTRAL_300_PRESSED_FILL}] aria-selected:text-[${STOCKIA_PRIMARY_950}]`,
                      day_outside: "text-gray-400 opacity-50",
                    }}
                  />
            </div>

            {/* Footer */}
            <div className="flex items-center justify-center p-4 border-t border-gray-100 bg-white space-x-4">
                <Button
                  variant="outline" 
                  onClick={handleCancel}
                  className={`
                      font-['Roboto_Flex'] text-sm h-9 px-6 rounded-lg 
                      text-[${STOCKIA_NEUTRAL_900}] 
                    border-2 border-solid border-[${STOCKIA_NEUTRAL_300_BORDER}] 
                      hover:bg-gray-50
                    `}
                >
                  Cancelar
                </Button>
                
                <Button
                  onClick={handleApply}
                  disabled={!isApplyEnabled} 
                  className={`
                      font-['Roboto_Flex'] text-white text-sm h-9 px-6 rounded-lg
                      bg-[${STOCKIA_PRIMARY_600}] 
                      hover:bg-[${STOCKIA_PRIMARY_700}]
                    `}
                >
                  Aplicar
                </Button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default DateRangePicker;
