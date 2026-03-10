import { useState, useMemo } from 'react';
import { ChevronLeft, ChevronRight, Clock } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

/* ============================================================
   Agendador de reuniao — calendario + horarios
   ============================================================ */

interface MeetingSchedulerProps {
  onSelectSlot: (date: string, time: string) => void;
}

const WEEKDAYS = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];
const MONTHS = [
  'Janeiro',
  'Fevereiro',
  'Março',
  'Abril',
  'Maio',
  'Junho',
  'Julho',
  'Agosto',
  'Setembro',
  'Outubro',
  'Novembro',
  'Dezembro',
];

// Horarios disponiveis (seg-sex 9h-18h, intervalos de 30min)
const SLOTS = [
  '09:00',
  '09:30',
  '10:00',
  '10:30',
  '11:00',
  '11:30',
  '14:00',
  '14:30',
  '15:00',
  '15:30',
  '16:00',
  '16:30',
  '17:00',
  '17:30',
];

function isSameDay(a: Date, b: Date) {
  return a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
}

function formatDateBR(d: Date) {
  return `${String(d.getDate()).padStart(2, '0')}/${String(d.getMonth() + 1).padStart(2, '0')}/${d.getFullYear()}`;
}

const MeetingScheduler = ({ onSelectSlot }: MeetingSchedulerProps) => {
  const today = useMemo(() => {
    const d = new Date();
    d.setHours(0, 0, 0, 0);
    return d;
  }, []);

  const [viewMonth, setViewMonth] = useState(today.getMonth());
  const [viewYear, setViewYear] = useState(today.getFullYear());
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);

  // Gera dias do mes
  const days = useMemo(() => {
    const first = new Date(viewYear, viewMonth, 1);
    const startDay = first.getDay(); // 0=dom
    const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();

    const cells: (Date | null)[] = [];
    // Preenche dias vazios antes do mes
    for (let i = 0; i < startDay; i++) cells.push(null);
    // Dias do mes
    for (let d = 1; d <= daysInMonth; d++) cells.push(new Date(viewYear, viewMonth, d));
    return cells;
  }, [viewMonth, viewYear]);

  const prevMonth = () => {
    if (viewMonth === 0) {
      setViewMonth(11);
      setViewYear((y) => y - 1);
    } else setViewMonth((m) => m - 1);
  };

  const nextMonth = () => {
    if (viewMonth === 11) {
      setViewMonth(0);
      setViewYear((y) => y + 1);
    } else setViewMonth((m) => m + 1);
  };

  const isDisabled = (d: Date) => {
    // Passado, sabado (6), domingo (0)
    return d < today || d.getDay() === 0 || d.getDay() === 6;
  };

  const handleSelectTime = (time: string) => {
    setSelectedTime(time);
    if (selectedDate) {
      onSelectSlot(formatDateBR(selectedDate), time);
    }
  };

  return (
    <div className="flex flex-col md:flex-row gap-6 md:gap-8 items-start">
      {/* Calendario */}
      <div className="w-full md:w-auto md:min-w-[320px]">
        {/* Header mes */}
        <div className="flex items-center justify-between mb-4">
          <button
            onClick={prevMonth}
            className="p-1.5 rounded-lg hover:bg-gray-100 text-[#7d8a9a] hover:text-[#061b31] transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <span className="font-aldrich text-[15px] text-[#061b31]">
            {MONTHS[viewMonth]} {viewYear}
          </span>
          <button
            onClick={nextMonth}
            className="p-1.5 rounded-lg hover:bg-gray-100 text-[#7d8a9a] hover:text-[#061b31] transition-colors"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        {/* Dias da semana */}
        <div className="grid grid-cols-7 gap-1 mb-1">
          {WEEKDAYS.map((w) => (
            <div key={w} className="text-center text-[11px] text-[#8898a9] font-medium py-1">
              {w}
            </div>
          ))}
        </div>

        {/* Grid de dias */}
        <div className="grid grid-cols-7 gap-1">
          {days.map((day, i) => {
            if (!day) return <div key={`empty-${i}`} />;
            const disabled = isDisabled(day);
            const isToday = isSameDay(day, today);
            const isSelected = selectedDate && isSameDay(day, selectedDate);

            return (
              <button
                key={day.toISOString()}
                disabled={disabled}
                onClick={() => {
                  setSelectedDate(day);
                  setSelectedTime(null);
                }}
                className={`
                  relative w-full aspect-square flex items-center justify-center rounded-lg text-[13px] transition-all
                  ${
                    disabled
                      ? 'text-[#d0d5dc] cursor-not-allowed'
                      : isSelected
                        ? 'bg-[#8B5CF6] text-white font-medium shadow-sm'
                        : isToday
                          ? 'bg-[#8B5CF6]/10 text-[#8B5CF6] font-medium hover:bg-[#8B5CF6]/20'
                          : 'text-[#425466] hover:bg-gray-100'
                  }
                `}
              >
                {day.getDate()}
              </button>
            );
          })}
        </div>
      </div>

      {/* Horarios */}
      <AnimatePresence mode="wait">
        {selectedDate && (
          <motion.div
            key={selectedDate.toISOString()}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.2 }}
            className="w-full md:flex-1"
          >
            <div className="flex items-center gap-2 mb-4">
              <Clock className="w-4 h-4 text-[#8B5CF6]" />
              <span className="text-[14px] text-[#061b31] font-medium">{formatDateBR(selectedDate)}</span>
            </div>

            <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
              {SLOTS.map((time) => {
                const isActive = selectedTime === time;
                return (
                  <button
                    key={time}
                    onClick={() => handleSelectTime(time)}
                    className={`
                      text-[14px] py-2.5 rounded-lg border transition-all
                      ${
                        isActive
                          ? 'bg-[#8B5CF6] text-white border-[#8B5CF6] shadow-sm'
                          : 'text-[#425466] border-gray-200 hover:border-[#8B5CF6] hover:text-[#8B5CF6]'
                      }
                    `}
                  >
                    {time}
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default MeetingScheduler;
