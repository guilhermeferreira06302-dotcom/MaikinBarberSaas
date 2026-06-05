
import React, { useState, useEffect, useRef } from 'react';
import { Service } from '../types';

interface ScheduleProps {
  selectedService: Service | null;
  onGoToServices: () => void;
}

const Schedule: React.FC<ScheduleProps> = ({ selectedService, onGoToServices }) => {
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [selectedFullDate, setSelectedFullDate] = useState<Date | null>(new Date());
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [showToast, setShowToast] = useState(false);
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  
  const timeSlotsRef = useRef<HTMLDivElement>(null);

  // Form states
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    notes: '',
    paymentMethod: 'pix'
  });

  const paymentLabels: Record<string, string> = {
    dinheiro: 'Dinheiro',
    pix: 'Pix',
    debito: 'Cartão de Débito',
    credito: 'Cartão de Crédito'
  };

  const timeSlots = ["09:00", "10:00", "11:00", "13:00", "14:00", "15:00", "16:00", "17:00", "18:00", "19:00"];

  const handleLockedClick = () => {
    if (!selectedService) {
      setShowToast(true);
    }
  };

  const handleConfirmClick = () => {
    setShowConfirmModal(true);
  };

  const formatPhoneNumber = (value: string) => {
    const digits = value.replace(/\D/g, "");
    const limited = digits.substring(0, 11);
    let formatted = limited;
    if (limited.length > 2) {
      formatted = `(${limited.substring(0, 2)}) ${limited.substring(2)}`;
    }
    if (limited.length > 7) {
      formatted = `(${limited.substring(0, 2)}) ${limited.substring(2, limited.length - 4)}-${limited.substring(limited.length - 4)}`;
    } else if (limited.length > 2 && limited.length <= 7) {
      formatted = `(${limited.substring(0, 2)}) ${limited.substring(2)}`;
    }
    return formatted;
  };

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatPhoneNumber(e.target.value);
    setFormData({ ...formData, phone: formatted });
  };

  const handleFinalizeBooking = (e: React.FormEvent) => {
    e.preventDefault();
    const numericPhone = formData.phone.replace(/\D/g, "");
    if (numericPhone.length < 10) {
      alert("Por favor, insira um telefone válido com DDD.");
      return;
    }

    // Business WhatsApp number provided in the screenshot
    // Using the exact structure requested by the user
    
    // Constructing an organized and professional message
    const message = `*NOVO AGENDAMENTO - MAIKIN BARBER* ✂️
-----------------------------------
👤 *CLIENTE:* ${formData.name.toUpperCase()}
📞 *CONTATO:* ${formData.phone}

📝 *SERVIÇO:* ${selectedService?.name.toUpperCase()}
📅 *DATA:* ${selectedFullDate?.toLocaleDateString('pt-BR')}
⏰ *HORÁRIO:* ${selectedTime}

💰 *PAGAMENTO:* ${paymentLabels[formData.paymentMethod].toUpperCase()}
💬 *OBS:* ${formData.notes || 'Nenhuma'}
-----------------------------------
_Por favor, confirme este horário para que eu possa prosseguir!_`;

    const encodedMessage = encodeURIComponent(message);
    
    // Exact URL requested: https://api.whatsapp.com/send/?phone=%2B5521966386050&text&type=phone_number&app_absent=0
    // Populating the 'text' parameter with the formatted message
    const whatsappUrl = `https://api.whatsapp.com/send/?phone=%2B5521966386050&text=${encodedMessage}&type=phone_number&app_absent=0`;
    
    // Redirect to WhatsApp with all data
    window.open(whatsappUrl, '_blank');
    setShowConfirmModal(false);
  };

  useEffect(() => {
    if (showToast) {
      const timer = setTimeout(() => setShowToast(false), 4000);
      return () => clearTimeout(timer);
    }
  }, [showToast]);

  // Calendar Logic
  const getDaysInMonth = (year: number, month: number) => new Date(year, month + 1, 0).getDate();
  const getFirstDayOfMonth = (year: number, month: number) => new Date(year, month, 1).getDay();

  const days = [];
  const totalDays = getDaysInMonth(currentMonth.getFullYear(), currentMonth.getMonth());
  const firstDay = getFirstDayOfMonth(currentMonth.getFullYear(), currentMonth.getMonth());

  // Padding for start of month
  for (let i = 0; i < firstDay; i++) {
    days.push(null);
  }
  for (let d = 1; d <= totalDays; d++) {
    days.push(new Date(currentMonth.getFullYear(), currentMonth.getMonth(), d));
  }

  const changeMonth = (offset: number) => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + offset, 1));
  };

  const handleDateSelect = (date: Date) => {
    if (date < new Date(new Date().setHours(0,0,0,0))) return;
    setSelectedFullDate(date);
    // Smooth scroll to time slots after date selection
    setTimeout(() => {
      timeSlotsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 100);
  };

  const isToday = (date: Date) => {
    const today = new Date();
    return date.getDate() === today.getDate() && 
           date.getMonth() === today.getMonth() && 
           date.getFullYear() === today.getFullYear();
  };

  const isSelected = (date: Date) => {
    return selectedFullDate && 
           date.getDate() === selectedFullDate.getDate() && 
           date.getMonth() === selectedFullDate.getMonth() && 
           date.getFullYear() === selectedFullDate.getFullYear();
  };

  return (
    <div className="p-4 animate-in slide-in-from-right-4 duration-500 min-h-screen relative bg-background-dark">
      {/* Toast Popup */}
      {showToast && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 pointer-events-none">
          <div className="bg-background-dark border-2 border-primary p-8 rounded-[2.5rem] shadow-[0_0_50px_rgba(216,119,12,0.4)] flex flex-col items-center gap-5 min-w-[300px] animate-in fade-in zoom-in duration-300 pointer-events-auto">
            <div className="size-16 rounded-full bg-primary/10 flex items-center justify-center border border-primary/20">
              <span className="material-symbols-outlined text-primary text-4xl animate-bounce">content_cut</span>
            </div>
            <p className="text-cream font-bold text-xs uppercase tracking-[0.15em] text-center leading-relaxed max-w-[200px]">
              selecione primeiro um serviço antes de prosseguir
            </p>
            <button 
              onClick={() => { setShowToast(false); onGoToServices(); }}
              className="bg-primary text-white w-full py-4 rounded-2xl font-black text-[10px] uppercase tracking-[0.2em] shadow-xl shadow-primary/20 active:scale-95 transition-all mt-2"
            >
              Ver Serviços
            </button>
          </div>
        </div>
      )}

      {/* Confirmation Modal */}
      {showConfirmModal && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center p-4">
          <div 
            className="absolute inset-0 bg-black/80 backdrop-blur-md animate-in fade-in duration-300"
            onClick={() => setShowConfirmModal(false)}
          />
          <div className="relative bg-[#1a1c1a] w-[96%] max-w-sm md:max-w-2xl p-6 rounded-3xl shadow-[0_20px_80px_rgba(0,0,0,1)] animate-in zoom-in slide-in-from-bottom-8 duration-400 max-h-[95vh] overflow-y-auto no-scrollbar">
            <div className="flex justify-end mb-2">
              <button 
                onClick={() => setShowConfirmModal(false)}
                className="size-10 rounded-full bg-white/5 flex items-center justify-center text-white/40 hover:text-white transition-colors"
              >
                <span className="material-symbols-outlined text-[24px]">close</span>
              </button>
            </div>

            {/* Service Summary Header */}
            <div className="mb-6 bg-[#252525] rounded-2xl py-3.5 px-5 shadow-inner">
              <div className="flex items-center gap-4">
                <div className="flex-1">
                  <p className="text-[9px] font-black uppercase tracking-[0.2em] text-primary mb-0.5">Corte Selecionado</p>
                  <h3 className="text-white font-bold text-lg leading-tight uppercase tracking-tight">{selectedService?.name}</h3>
                </div>
              </div>
              <div className="mt-3 pt-3 border-t border-white/5 flex items-center gap-2">
                <span className="material-symbols-outlined text-primary text-[20px]">calendar_month</span>
                <span className="text-[11px] font-bold text-cream/90 uppercase tracking-[0.1em]">
                  {selectedFullDate?.toLocaleDateString('pt-BR')} às {selectedTime}
                </span>
              </div>
            </div>

            <form onSubmit={handleFinalizeBooking} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-[0.2em] text-primary ml-1 block">Nome Completo</label>
                  <input 
                    required
                    type="text"
                    placeholder="Ex: João Silva"
                    className="w-full bg-white border-transparent rounded-xl p-4 text-sm text-background-dark font-bold placeholder:text-background-dark/20 focus:ring-2 focus:ring-primary/50 transition-all outline-none"
                    value={formData.name}
                    onChange={e => setFormData({...formData, name: e.target.value})}
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-[0.2em] text-primary ml-1 block">Telefone / WhatsApp</label>
                  <input 
                    required
                    type="tel"
                    placeholder="(00) 00000-0000"
                    className="w-full bg-white border-transparent rounded-xl p-4 text-sm text-background-dark font-bold placeholder:text-background-dark/20 focus:ring-2 focus:ring-primary/50 transition-all outline-none"
                    value={formData.phone}
                    onChange={handlePhoneChange}
                  />
                </div>
              </div>

              <div className="space-y-3">
                <label className="text-[10px] font-black uppercase tracking-[0.2em] text-primary ml-1 block">Forma de Pagamento</label>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  {[
                    { id: 'dinheiro', label: 'Dinheiro', icon: 'payments' },
                    { id: 'pix', label: 'Pix', icon: 'qr_code_2' },
                    { id: 'debito', label: 'Cartão Débito', icon: 'credit_card' },
                    { id: 'credito', label: 'Cartão Crédito', icon: 'credit_card_heart' }
                  ].map((method) => (
                    <button
                      key={method.id}
                      type="button"
                      onClick={() => setFormData({ ...formData, paymentMethod: method.id })}
                      className={`flex flex-col items-center gap-1.5 py-4 px-2 rounded-2xl border-2 transition-all ${
                        formData.paymentMethod === method.id
                          ? 'bg-primary border-primary text-white shadow-lg shadow-primary/40'
                          : 'bg-white border-transparent text-primary hover:bg-white/95'
                      }`}
                    >
                      <span className={`material-symbols-outlined text-2xl ${formData.paymentMethod === method.id ? 'text-white' : 'text-primary'}`}>{method.icon}</span>
                      <span className="text-[9px] font-black uppercase tracking-wider">{method.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-[0.2em] text-primary ml-1 block">Observações (Opcional)</label>
                <textarea 
                  rows={3}
                  placeholder="Algum detalhe especial?"
                  className="w-full bg-white border-transparent rounded-xl p-4 text-sm text-background-dark font-bold placeholder:text-background-dark/20 focus:ring-2 focus:ring-primary/50 transition-all outline-none resize-none"
                  value={formData.notes}
                  onChange={e => setFormData({...formData, notes: e.target.value})}
                />
              </div>

              <div className="pt-4 pb-2">
                <div className="relative p-[2px] overflow-hidden rounded-2xl">
                  {/* Glowing border effect for button */}
                  <div className="absolute inset-[-1000%] animate-[spin_3s_linear_infinite] bg-[conic-gradient(from_0deg_at_50%_50%,#d8770c_0%,transparent_15%,transparent_35%,#d8770c_50%,transparent_65%,transparent_85%,#d8770c_100%)]"></div>
                  <button 
                    type="submit"
                    className="relative w-full py-5 bg-white text-primary font-black uppercase text-xs tracking-[0.25em] rounded-[0.9rem] z-10 active:scale-[0.98] transition-transform shadow-xl"
                  >
                    Finalizar Agendamento
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Header Section */}
      <div className="flex justify-between items-center mb-8 pt-2">
        <h1 className="text-3xl font-black font-display text-cream uppercase tracking-tight">Agenda</h1>
        <button 
          onClick={onGoToServices}
          className="text-[10px] text-primary font-bold uppercase tracking-[0.15em] border border-primary/40 px-4 py-2 rounded-lg hover:bg-primary/10 transition-colors"
        >
          Trocar Serviço
        </button>
      </div>

      {/* 3. Serviço Selecionado (Corte Selecionado) */}
      <div className="mb-10 py-4 px-6 w-full bg-white border border-gray-100 rounded-[2rem] flex items-center gap-5 shadow-2xl">
        <div className="flex flex-col gap-0.5">
          <h4 className="font-bold text-gray-400 uppercase text-[10px] tracking-[0.2em]">Serviço Selecionado</h4>
          <p className="text-primary font-black text-xl leading-tight">
            {selectedService?.name || 'Selecione um serviço'}
          </p>
        </div>
      </div>

      {/* 1. Calendário (Fundo Branco, Dias Cinzas) */}
      <div className="relative mb-10">
        {!selectedService && (
          <div 
            className="absolute inset-0 z-10 cursor-pointer" 
            onClick={handleLockedClick}
            aria-hidden="true"
          />
        )}
        <div className="flex justify-between items-center mb-5 ml-1">
          <h3 className="text-[11px] font-black text-white uppercase tracking-[0.25em]">Selecione a Data</h3>
          <div className="flex items-center gap-4 bg-white px-3 py-1.5 rounded-xl border border-gray-200 shadow-sm">
            <button 
              onClick={() => changeMonth(-1)}
              className="size-8 flex items-center justify-center text-primary/60 hover:text-primary transition-colors"
            >
              <span className="material-symbols-outlined">chevron_left</span>
            </button>
            <span className="text-[10px] font-black text-background-dark uppercase tracking-widest min-w-[100px] text-center">
              {currentMonth.toLocaleDateString('pt-BR', { month: 'long', year: 'numeric' })}
            </span>
            <button 
              onClick={() => changeMonth(1)}
              className="size-8 flex items-center justify-center text-primary/60 hover:text-primary transition-colors"
            >
              <span className="material-symbols-outlined">chevron_right</span>
            </button>
          </div>
        </div>
        
        <div className={`bg-white p-5 rounded-[2rem] border border-gray-100 shadow-2xl transition-all duration-500 ${!selectedService ? 'opacity-30 grayscale blur-[0.5px]' : 'opacity-100'}`}>
          <div className="grid grid-cols-7 gap-2 mb-4">
            {['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'].map(day => (
              <div key={day} className="text-center text-[10px] font-black text-gray-400 uppercase tracking-tighter">
                {day}
              </div>
            ))}
          </div>
          
          <div className="grid grid-cols-7 gap-2">
            {days.map((date, idx) => {
              if (!date) return <div key={`empty-${idx}`} className="size-10" />;
              
              const active = isSelected(date);
              const past = date < new Date(new Date().setHours(0,0,0,0));
              const today = isToday(date);

              return (
                <button
                  key={idx}
                  disabled={past || !selectedService}
                  onClick={() => handleDateSelect(date)}
                  className={`size-10 flex flex-col items-center justify-center rounded-xl text-sm font-bold transition-all relative ${
                    active 
                      ? 'bg-primary text-white shadow-lg shadow-primary/30 scale-110 z-10' 
                      : today 
                        ? 'bg-primary/10 text-primary border border-primary/20' 
                        : past 
                          ? 'text-gray-200' 
                          : 'text-gray-600 hover:bg-black/5'
                  }`}
                >
                  {date.getDate()}
                  {today && !active && <div className="absolute bottom-1 size-1 bg-primary rounded-full" />}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* 2. Horários (Abaixo do Calendário) */}
      <div ref={timeSlotsRef} className="relative mb-12">
        {!selectedService && (
          <div 
            className="absolute inset-0 z-10 cursor-pointer" 
            onClick={handleLockedClick}
            aria-hidden="true"
          />
        )}
        <h3 className="text-[11px] font-black text-white uppercase tracking-[0.25em] mb-5 ml-1">Horários Disponíveis</h3>
        <div className={`bg-white p-5 rounded-[2rem] border border-gray-100 shadow-2xl transition-all duration-500 ${!selectedService ? 'opacity-30 grayscale blur-[0.5px]' : 'opacity-100'}`}>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
            {timeSlots.map((time) => {
              const isSelected = selectedTime === time;
              return (
                <button 
                  key={time}
                  disabled={!selectedService}
                  onClick={() => setSelectedTime(time)}
                  className={`py-3.5 rounded-xl border transition-all active:scale-[0.98] text-center font-bold text-base ${
                    isSelected && selectedTime === time && selectedService
                      ? 'bg-primary border-primary text-white shadow-lg shadow-primary/30' 
                      : 'bg-white border-gray-200 text-gray-700 hover:bg-gray-50 hover:border-primary/50'
                  }`}
                >
                  {time}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Confirm Button */}
      {selectedService && selectedTime && (
        <div className="mb-10 animate-in fade-in slide-in-from-bottom-4 duration-500">
          <div className="relative p-[2.5px] overflow-hidden rounded-[1.8rem] group active:scale-[0.98] transition-all shadow-[0_20px_50px_rgba(216,119,12,0.3)]">
            <div className="absolute inset-[-1000%] animate-[spin_4s_linear_infinite] bg-[conic-gradient(from_0deg_at_50%_50%,#d8770c_0%,transparent_15%,transparent_35%,#d8770c_50%,transparent_65%,transparent_85%,#d8770c_100%)] opacity-100"></div>
            
            <button 
              onClick={handleConfirmClick}
              className="relative w-full py-6 bg-white text-primary font-black uppercase text-sm tracking-[0.2em] rounded-[1.7rem] z-10"
            >
              Confirmar para {selectedFullDate?.toLocaleDateString('pt-BR')}
            </button>
          </div>
        </div>
      )}


    </div>
  );
};

export default Schedule;
