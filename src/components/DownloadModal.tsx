/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Mail, Download, CheckCircle, ArrowRight, FileText, Sparkles } from 'lucide-react';
import { FREE_RESOURCES } from '../data';
import { FreeResource } from '../types';

interface DownloadModalProps {
  isOpen: boolean;
  onClose: () => void;
  resourceId?: string;
}

export default function DownloadModal({ isOpen, onClose, resourceId }: DownloadModalProps) {
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [step, setStep] = useState<1 | 2>(1);
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [selectedResourceId, setSelectedResourceId] = useState<string>(resourceId || FREE_RESOURCES[0].id);

  const selectedResource = FREE_RESOURCES.find(r => r.id === selectedResourceId) || FREE_RESOURCES[0];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) {
      setError('Por favor, introduce tu correo electrónico.');
      return;
    }
    if (!/\S+@\S+\.\S+/.test(email)) {
      setError('Por favor, introduce un correo electrónico válido.');
      return;
    }

    setError('');
    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      setStep(2);
    }, 1000);
  };

  const handleReset = () => {
    setStep(1);
    setEmail('');
    setName('');
    onClose();
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div id="download-modal-overlay" className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-sm">
        {/* Backdrop click */}
        <div className="absolute inset-0" onClick={onClose} />

        <motion.div
          id="download-modal-container"
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.25, ease: 'easeOut' }}
          className="relative w-full max-w-lg bg-[#141414] border border-[#2d2d2d] rounded-md overflow-hidden z-10 shadow-2xl"
        >
          {/* Header */}
          <div className="flex items-center justify-between p-5 border-b border-[#2d2d2d] bg-[#0c0c0c]">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-brand-yellow/10 rounded-sm">
                <FileText className="w-5 h-5 text-brand-yellow" />
              </div>
              <div>
                <h3 className="font-bebas text-2xl tracking-wide text-white uppercase">DESCARGA DE RECURSO ELITE</h3>
                <p className="text-xs text-gray-400 font-inter">Material exclusivo de movilidad y fuerza</p>
              </div>
            </div>
            <button
              id="close-download-modal"
              onClick={onClose}
              className="p-1.5 hover:bg-[#202020] text-gray-400 hover:text-white rounded-sm transition-all"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="p-6">
            {step === 1 ? (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="space-y-2">
                  <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest font-inter mb-1">Selecciona el protocolo que deseas recibir:</label>
                  <div className="grid grid-cols-1 gap-2">
                    {FREE_RESOURCES.map((res) => (
                      <button
                        id={`resource-opt-${res.id}`}
                        key={res.id}
                        type="button"
                        onClick={() => setSelectedResourceId(res.id)}
                        className={`w-full p-3.5 text-left border rounded-sm transition-all flex items-center justify-between ${
                          selectedResourceId === res.id
                            ? 'bg-[#1e1e1e] border-brand-red text-white'
                            : 'bg-[#0d0d0d] border-[#232323] text-gray-400 hover:border-gray-500'
                        }`}
                      >
                        <div>
                          <p className={`text-xs font-bold font-inter tracking-wider ${selectedResourceId === res.id ? 'text-brand-yellow' : 'text-gray-400'}`}>{res.title}</p>
                          <p className="text-[11px] font-inter text-gray-400 mt-0.5">{res.subtitle}</p>
                        </div>
                        <div className={`w-4 h-4 rounded-full border flex items-center justify-center shrink-0 ${selectedResourceId === res.id ? 'border-brand-red bg-brand-red/10 text-brand-red' : 'border-gray-600'}`}>
                          {selectedResourceId === res.id && <div className="w-2 h-2 rounded-full bg-brand-red" />}
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-4 pt-2">
                  <div>
                    <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider font-inter mb-1.5">Tu Nombre completo</label>
                    <input
                      id="download-form-name"
                      type="text"
                      placeholder="Ej. Juan Pérez"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full bg-[#0d0d0d] border border-[#2d2d2d] text-white py-2.5 px-3 rounded-sm font-inter text-sm focus:outline-none focus:border-brand-red"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider font-inter mb-1.5">Tu Correo electrónico *</label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-3 w-4 h-4 text-gray-500" />
                      <input
                        id="download-form-email"
                        type="email"
                        placeholder="juan@email.com"
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          setError('');
                        }}
                        className={`w-full bg-[#0d0d0d] border ${error ? 'border-brand-red' : 'border-[#2d2d2d]'} text-white py-2.5 pl-10 pr-4 rounded-sm font-inter text-sm focus:outline-none focus:border-brand-red`}
                      />
                    </div>
                    {error && <p className="mt-1.5 text-xs text-brand-red font-inter">{error}</p>}
                  </div>
                </div>

                <div className="pt-2">
                  <button
                    id="download-submit-button"
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-brand-red text-white font-bebas text-lg py-3 tracking-wide rounded-sm hover:bg-red-700 transition-colors uppercase flex items-center justify-center space-x-2 disabled:opacity-50"
                  >
                    {isSubmitting ? (
                      <>
                        <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin mr-2" />
                        PROCESANDO ACCESO...
                      </>
                    ) : (
                      <>
                        <Download className="w-5 h-5 mr-2" /> DESCARGAR GRATIS (PDF)
                      </>
                    )}
                  </button>
                  <p className="text-[10px] text-gray-500 text-center mt-2.5 font-inter">Respetamos tu privacidad. Recibirás exclusivamente la rutina y consejos de alto rendimiento.</p>
                </div>
              </form>
            ) : (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-6 space-y-5"
              >
                <div className="inline-flex items-center justify-center p-3.5 bg-green-500/10 border border-green-500/20 text-green-500 rounded-full">
                  <CheckCircle className="w-12 h-12" />
                </div>

                <div className="space-y-1.5">
                  <h4 className="font-bebas text-3xl text-white tracking-wider">¡ACCESO CONCEDIDO!</h4>
                  <p className="text-xs text-gray-400 font-inter">Hemos enviado el PDF completo a **{email}**.</p>
                </div>

                {/* Displaying the custom interactive routines step guide directly in-app */}
                <div className="bg-[#1a1a1a] border border-[#2d2d2d] rounded-sm p-4 text-left font-inter text-xs space-y-3">
                  <p className="text-[10px] font-bold text-brand-yellow uppercase tracking-widest flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-brand-yellow" /> GUÍA RÁPIDA: {selectedResource.title}
                  </p>
                  <div className="space-y-2">
                    {selectedResource.steps?.map((stepText, idx) => (
                      <div key={idx} className="flex items-start gap-2 text-gray-300">
                        <span className="text-brand-red font-bold font-mono shrink-0">{idx + 1}.</span>
                        <p>{stepText}</p>
                      </div>
                    ))}
                  </div>

                  {selectedResource.tips && (
                    <div className="border-t border-[#2d2d2d] pt-3.5 mt-2">
                      <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1.5">CONSEJOS DE EJECUCIÓN:</p>
                      <ul className="list-disc pl-4 space-y-1 text-gray-400">
                        {selectedResource.tips.map((tip, idx) => (
                          <li key={idx}>{tip}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>

                <div className="pt-2 flex flex-col sm:flex-row gap-2 justify-center">
                  <a
                    id="mock-download-link"
                    href="#"
                    onClick={(e) => {
                      e.preventDefault();
                      alert('Descargando archivo PDF del protocolo: ' + selectedResource.title);
                    }}
                    className="bg-brand-red text-white font-bebas text-lg px-6 py-2.5 tracking-wide rounded-sm hover:bg-red-700 transition-colors uppercase flex items-center justify-center space-x-2"
                  >
                    <Download className="w-4.5 h-4.5" /> <span>DESCARGAR ARCHIVO</span>
                  </a>

                  <button
                    id="download-modal-done"
                    onClick={handleReset}
                    className="bg-[#2a2a2a] hover:bg-[#333333] border border-[#3d3d3d] text-white font-bebas text-lg px-6 py-2.5 tracking-wide rounded-sm transition-colors uppercase"
                  >
                    Listo, gracias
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
