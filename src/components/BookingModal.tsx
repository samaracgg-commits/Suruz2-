/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Calendar, Clock, User, Mail, Phone, MessageSquare, CheckCircle, Video } from 'lucide-react';
import { BOOKING_CALENDAR } from '../data';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  preselectedService?: string;
}

export default function BookingModal({ isOpen, onClose, preselectedService }: BookingModalProps) {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [selectedDayIndex, setSelectedDayIndex] = useState<number>(0);
  const [selectedTime, setSelectedTime] = useState<string>('');
  
  // Form state
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [service, setService] = useState(preselectedService || 'Assessment Call - 1:1');
  
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const selectedSlot = BOOKING_CALENDAR[selectedDayIndex];

  const handleNextStep = () => {
    if (!selectedTime) {
      setErrors({ time: 'Por favor, selecciona una hora para tu videollamada.' });
      return;
    }
    setErrors({});
    setStep(2);
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    if (!name.trim()) newErrors.name = 'El nombre es obligatorio.';
    if (!email.trim()) {
      newErrors.email = 'El correo electrónico es obligatorio.';
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      newErrors.email = 'Introduce un formato de correo válido.';
    }
    if (!phone.trim()) newErrors.phone = 'El número de teléfono/WhatsApp es obligatorio.';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);
    // Simulate API Call
    setTimeout(() => {
      setIsSubmitting(false);
      setStep(3);
    }, 1200);
  };

  const handleReset = () => {
    setStep(1);
    setSelectedTime('');
    setName('');
    setEmail('');
    setPhone('');
    setNotes('');
    onClose();
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div id="booking-modal-overlay" className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-sm">
        {/* Modal Backdrop click */}
        <div className="absolute inset-0" onClick={onClose} />

        <motion.div
          id="booking-modal-container"
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.25, ease: 'easeOut' }}
          className="relative w-full max-w-2xl bg-[#141414] border border-[#2d2d2d] rounded-md overflow-hidden z-10 shadow-2xl"
        >
          {/* Header */}
          <div className="flex items-center justify-between p-5 border-b border-[#2d2d2d] bg-[#0c0c0c]">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-brand-red/10 rounded-sm">
                <Calendar className="w-5 h-5 text-brand-red" />
              </div>
              <div>
                <h3 className="font-bebas text-2xl tracking-wide text-white uppercase">RESERVAR VIDEOLLAMADA DE EVALUACIÓN</h3>
                <p className="text-xs text-gray-400 font-inter">Asesoramiento gratuito de rendimiento y movilidad</p>
              </div>
            </div>
            <button
              id="close-booking-modal"
              onClick={onClose}
              className="p-1.5 hover:bg-[#202020] text-gray-400 hover:text-white rounded-sm transition-all"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Stepper Indicator */}
          <div className="flex bg-[#1a1a1a] border-b border-[#2d2d2d] px-6 py-3 text-xs font-inter text-gray-400">
            <div className={`flex items-center space-x-2 ${step >= 1 ? 'text-brand-red font-semibold' : ''}`}>
              <span className={`w-5 h-5 rounded-full flex items-center justify-center border ${step >= 1 ? 'border-brand-red bg-brand-red/10' : 'border-gray-600'}`}>1</span>
              <span>Fecha y Hora</span>
            </div>
            <div className="w-12 h-px bg-[#2d2d2d] self-center mx-4" />
            <div className={`flex items-center space-x-2 ${step >= 2 ? 'text-brand-red font-semibold' : ''}`}>
              <span className={`w-5 h-5 rounded-full flex items-center justify-center border ${step >= 2 ? 'border-brand-red bg-brand-red/10' : 'border-gray-600'}`}>2</span>
              <span>Tus Datos</span>
            </div>
            <div className="w-12 h-px bg-[#2d2d2d] self-center mx-4" />
            <div className={`flex items-center space-x-2 ${step === 3 ? 'text-brand-yellow font-semibold' : ''}`}>
              <span className={`w-5 h-5 rounded-full flex items-center justify-center border ${step === 3 ? 'border-brand-yellow bg-brand-yellow/10' : 'border-gray-600'}`}>3</span>
              <span>Confirmación</span>
            </div>
          </div>

          {/* Content Body */}
          <div className="p-6 max-h-[70vh] overflow-y-auto">
            {step === 1 && (
              <div className="space-y-6">
                <div>
                  <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest font-inter mb-2">Selecciona un servicio</label>
                  <select
                    id="booking-service-select"
                    value={service}
                    onChange={(e) => setService(e.target.value)}
                    className="w-full bg-[#0d0d0d] border border-[#2d2d2d] text-white py-2.5 px-3 rounded-sm font-inter text-sm focus:outline-none focus:border-brand-red"
                  >
                    <option value="Assessment Call - 1:1">Assessment Call - 1:1 (Llamada Diagnóstica Gratuita)</option>
                    <option value="Online Coaching - Consulta Inicial">Online Coaching - Consulta de Admisión Especializada</option>
                    <option value="Asesoramiento Plan de Movilidad">Asesoramiento Plan de Movilidad & Biomecánica</option>
                  </select>
                </div>

                {/* Day selector */}
                <div>
                  <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest font-inter mb-3">1. Elige el día</label>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {BOOKING_CALENDAR.map((slot, idx) => (
                      <button
                        id={`booking-day-${idx}`}
                        key={idx}
                        type="button"
                        onClick={() => {
                          setSelectedDayIndex(idx);
                          setSelectedTime('');
                        }}
                        className={`p-3 text-center border rounded-sm transition-all ${
                          selectedDayIndex === idx
                            ? 'bg-[#1e1e1e] border-brand-yellow'
                            : 'bg-[#0d0d0d] border-[#2d2d2d] hover:border-gray-500'
                        }`}
                      >
                        <p className="text-[10px] font-bold text-brand-yellow tracking-wider font-inter mb-0.5">{slot.day}</p>
                        <p className="text-sm font-semibold font-montserrat text-white">{slot.date}</p>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Time selector */}
                <div>
                  <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest font-inter mb-3">2. Selecciona la hora (Hora Local)</label>
                  <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
                    {selectedSlot.times.map((time) => (
                      <button
                        id={`booking-time-${time}`}
                        key={time}
                        type="button"
                        onClick={() => {
                          setSelectedTime(time);
                          setErrors({});
                        }}
                        className={`py-2 text-center border text-sm font-mono transition-all rounded-sm ${
                          selectedTime === time
                            ? 'bg-brand-red border-brand-red text-white font-bold shadow-lg shadow-brand-red/10'
                            : 'bg-[#0d0d0d] border-[#2d2d2d] text-gray-300 hover:border-gray-500'
                        }`}
                      >
                        {time}
                      </button>
                    ))}
                  </div>
                  {errors.time && (
                    <p className="mt-2 text-xs text-brand-red font-inter font-medium">{errors.time}</p>
                  )}
                </div>

                {/* Info block */}
                <div className="flex items-start space-x-3 p-3.5 bg-[#1a1a1a]/50 border border-[#2d2d2d] rounded-sm text-xs text-gray-400 font-inter">
                  <Video className="w-4.5 h-4.5 text-brand-yellow shrink-0 mt-0.5" />
                  <p>
                    La llamada se realizará mediante **Google Meet** o **WhatsApp Video**. El enlace directo se generará de manera automática y se enviará a tu correo electrónico al completar el registro.
                  </p>
                </div>

                {/* CTA */}
                <div className="flex justify-end pt-2">
                  <button
                    id="booking-next-button"
                    type="button"
                    onClick={handleNextStep}
                    className="w-full sm:w-auto bg-brand-red text-white font-bebas text-lg px-8 py-3 tracking-wide rounded-sm hover:bg-red-700 transition-colors uppercase"
                  >
                    Continuar al registro
                  </button>
                </div>
              </div>
            )}

            {step === 2 && (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="p-3 bg-[#1e1e1e] border border-[#2d2d2d] rounded-sm text-xs text-gray-300 flex items-center justify-between font-inter mb-4">
                  <div className="flex items-center space-x-2">
                    <Calendar className="w-4 h-4 text-brand-yellow" />
                    <span>{selectedSlot.date}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Clock className="w-4 h-4 text-brand-yellow" />
                    <span>{selectedTime}</span>
                  </div>
                  <span className="text-brand-red font-bold uppercase text-[10px] bg-brand-red/10 px-2 py-0.5 border border-brand-red/20">{service.split(' - ')[0]}</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider font-inter mb-1.5">Nombre Completo *</label>
                    <div className="relative">
                      <User className="absolute left-3 top-3 w-4 h-4 text-gray-500" />
                      <input
                        id="booking-form-name"
                        type="text"
                        placeholder="Ej. Juan Pérez"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className={`w-full bg-[#0d0d0d] border ${errors.name ? 'border-brand-red' : 'border-[#2d2d2d]'} text-white py-2.5 pl-10 pr-4 rounded-sm font-inter text-sm focus:outline-none focus:border-brand-red`}
                      />
                    </div>
                    {errors.name && <p className="mt-1 text-xs text-brand-red">{errors.name}</p>}
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider font-inter mb-1.5">Correo Electrónico *</label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-3 w-4 h-4 text-gray-500" />
                      <input
                        id="booking-form-email"
                        type="email"
                        placeholder="juan@email.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className={`w-full bg-[#0d0d0d] border ${errors.email ? 'border-brand-red' : 'border-[#2d2d2d]'} text-white py-2.5 pl-10 pr-4 rounded-sm font-inter text-sm focus:outline-none focus:border-brand-red`}
                      />
                    </div>
                    {errors.email && <p className="mt-1 text-xs text-brand-red">{errors.email}</p>}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider font-inter mb-1.5">Número de Teléfono / WhatsApp *</label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-3 w-4 h-4 text-gray-500" />
                    <input
                      id="booking-form-phone"
                      type="tel"
                      placeholder="Ej. +34 600 000 000"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className={`w-full bg-[#0d0d0d] border ${errors.phone ? 'border-brand-red' : 'border-[#2d2d2d]'} text-white py-2.5 pl-10 pr-4 rounded-sm font-inter text-sm focus:outline-none focus:border-brand-red`}
                    />
                  </div>
                  {errors.phone && <p className="mt-1 text-xs text-brand-red">{errors.phone}</p>}
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider font-inter mb-1.5">Objetivos de rendimiento o lesiones previas (Opcional)</label>
                  <div className="relative">
                    <MessageSquare className="absolute left-3 top-3 w-4 h-4 text-gray-500" />
                    <textarea
                      id="booking-form-notes"
                      rows={3}
                      placeholder="Descríbeme brevemente tu historial de entrenamiento o si sufres de dolores articulares activos..."
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      className="w-full bg-[#0d0d0d] border border-[#2d2d2d] text-white py-2.5 pl-10 pr-4 rounded-sm font-inter text-sm focus:outline-none focus:border-brand-red resize-none"
                    />
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-2 pt-4 justify-between items-center">
                  <button
                    id="booking-back-button"
                    type="button"
                    onClick={() => setStep(1)}
                    className="w-full sm:w-auto text-gray-400 hover:text-white font-inter text-sm py-2 px-4 transition-colors"
                  >
                    ← Modificar Fecha/Hora
                  </button>

                  <button
                    id="booking-submit-button"
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full sm:w-auto bg-brand-red text-white font-bebas text-lg px-10 py-3 tracking-wide rounded-sm hover:bg-red-700 transition-colors uppercase flex items-center justify-center space-x-2 disabled:opacity-50"
                  >
                    {isSubmitting ? (
                      <>
                        <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin mr-2" />
                        PROCESANDO...
                      </>
                    ) : (
                      'CONFIRMAR VIDEOLLAMADA 📅'
                    )}
                  </button>
                </div>
              </form>
            )}

            {step === 3 && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-8 space-y-6"
              >
                <div className="inline-flex items-center justify-center p-4 bg-green-500/10 border border-green-500/20 text-green-500 rounded-full mb-2">
                  <CheckCircle className="w-16 h-16" />
                </div>

                <div className="space-y-2">
                  <h4 className="font-bebas text-4xl text-white tracking-wider">¡RESERVA CONFIRMADA EXCELENTEMENTE!</h4>
                  <p className="text-brand-yellow font-bold uppercase tracking-widest text-xs font-inter">Tu camino hacia el alto rendimiento ha comenzado</p>
                </div>

                <div className="max-w-md mx-auto p-5 bg-[#1e1e1e] border border-[#2d2d2d] rounded-sm text-left text-sm font-inter space-y-3 relative overflow-hidden">
                  <div className="absolute right-0 top-0 h-full w-1.5 bg-brand-red" />
                  <p className="text-xs text-gray-400 uppercase font-bold tracking-widest">TICKET DE CONFIRMACIÓN</p>
                  
                  <div className="grid grid-cols-2 gap-y-3 pt-2 text-white">
                    <div>
                      <p className="text-xs text-gray-400">Atleta</p>
                      <p className="font-semibold">{name}</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-400">Servicio</p>
                      <p className="font-semibold text-brand-yellow">{service.split(' - ')[0]}</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-400">Fecha y Hora</p>
                      <p className="font-semibold">{selectedSlot.date} a las {selectedTime}</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-400">Modalidad</p>
                      <p className="font-semibold flex items-center gap-1.5">
                        <Video className="w-4 h-4 text-brand-red" /> Google Meet
                      </p>
                    </div>
                  </div>

                  <div className="border-t border-[#2d2d2d] pt-3 mt-2 text-xs text-gray-400">
                    <p>Enviamos un correo de confirmación con el enlace de acceso a **{email}**.</p>
                  </div>
                </div>

                <p className="text-xs text-gray-400 max-w-md mx-auto">
                  Si necesitas reprogramar o cancelar, por favor responde al correo automático de confirmación con al menos 12 horas de antelación.
                </p>

                <div className="pt-4">
                  <button
                    id="booking-success-close"
                    type="button"
                    onClick={handleReset}
                    className="bg-[#2a2a2a] hover:bg-[#333333] border border-[#3d3d3d] text-white font-bebas text-lg px-8 py-2.5 tracking-wide rounded-sm transition-colors uppercase"
                  >
                    Cerrar ventana
                  </button>
                </div>
              </motion.div>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
