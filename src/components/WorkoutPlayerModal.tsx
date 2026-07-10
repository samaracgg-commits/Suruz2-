/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Play, Pause, RotateCcw, Check, Flame, Award, Volume2 } from 'lucide-react';
import { MobilityExercise } from '../types';

interface WorkoutPlayerModalProps {
  exercise: MobilityExercise | null;
  onClose: () => void;
}

export default function WorkoutPlayerModal({ exercise, onClose }: WorkoutPlayerModalProps) {
  const [currentStepIdx, setCurrentStepIdx] = useState<number>(0);
  const [completedSteps, setCompletedSteps] = useState<Record<number, boolean>>({});
  
  // Timer States
  const [timeLeft, setTimeLeft] = useState<number>(60);
  const [timerActive, setTimerActive] = useState<boolean>(false);
  const [defaultDuration, setDefaultDuration] = useState<number>(60);
  
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (exercise) {
      setCurrentStepIdx(0);
      setCompletedSteps({});
      setTimerActive(false);
      resetTimerForStep(0);
    }
  }, [exercise]);

  useEffect(() => {
    if (timerActive && timeLeft > 0) {
      timerRef.current = setTimeout(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (timeLeft === 0 && timerActive) {
      setTimerActive(false);
      // Optional sound signal simulation
      playAudioCue();
    }

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [timerActive, timeLeft]);

  const playAudioCue = () => {
    // We can simulate an audio visual notification
    const indicator = document.getElementById('audio-visual-cue');
    if (indicator) {
      indicator.classList.add('animate-ping', 'bg-brand-yellow');
      setTimeout(() => {
        indicator.classList.remove('animate-ping', 'bg-brand-yellow');
      }, 1500);
    }
  };

  const resetTimerForStep = (idx: number) => {
    if (!exercise) return;
    const stepText = exercise.steps[idx] || '';
    // Extract seconds or reps
    let seconds = 60; // default
    const matchSeconds = stepText.match(/(\d+)\s*(s|segundos)/i);
    const matchReps = stepText.match(/(\d+)\s*(reps|repeticiones)/i);
    
    if (matchSeconds) {
      seconds = parseInt(matchSeconds[1], 10);
    } else if (matchReps) {
      // If it has reps, let's say 4 seconds per rep for a slow warmup pacing
      seconds = parseInt(matchReps[1], 10) * 4;
    }
    
    setTimeLeft(seconds);
    setDefaultDuration(seconds);
    setTimerActive(false);
  };

  const handleStepClick = (idx: number) => {
    setCurrentStepIdx(idx);
    resetTimerForStep(idx);
  };

  const toggleTimer = () => {
    setTimerActive(!timerActive);
  };

  const resetTimer = () => {
    setTimerActive(false);
    setTimeLeft(defaultDuration);
  };

  const toggleStepCompleted = (idx: number) => {
    setCompletedSteps((prev) => ({
      ...prev,
      [idx]: !prev[idx],
    }));
  };

  const handleNextStep = () => {
    if (!exercise) return;
    // Auto mark completed
    setCompletedSteps((prev) => ({
      ...prev,
      [currentStepIdx]: true,
    }));

    if (currentStepIdx < exercise.steps.length - 1) {
      const nextIdx = currentStepIdx + 1;
      setCurrentStepIdx(nextIdx);
      resetTimerForStep(nextIdx);
    }
  };

  if (!exercise) return null;

  const totalSteps = exercise.steps.length;
  const completedCount = Object.values(completedSteps).filter(Boolean).length;
  const progressPercent = Math.round((completedCount / totalSteps) * 100);
  const isWorkoutDone = completedCount === totalSteps;

  return (
    <AnimatePresence>
      <div id="workout-player-overlay" className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md">
        {/* Backdrop click */}
        <div className="absolute inset-0" onClick={onClose} />

        <motion.div
          id="workout-player-container"
          initial={{ opacity: 0, scale: 0.95, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 30 }}
          transition={{ duration: 0.3, ease: 'easeOut' }}
          className="relative w-full max-w-4xl bg-[#121212] border border-[#2d2d2d] rounded-md overflow-hidden z-10 shadow-2xl flex flex-col md:flex-row h-[90vh] md:h-[650px]"
        >
          {/* Left panel: Media & Active instruction details */}
          <div className="flex-1 bg-[#0a0a0a] flex flex-col justify-between p-6 relative">
            {/* Top row */}
            <div className="flex items-center justify-between mb-4">
              <span className="text-[10px] bg-brand-red/10 border border-brand-red/30 text-brand-red font-bold font-inter tracking-widest px-2.5 py-1 uppercase rounded-sm flex items-center gap-1.5">
                <Flame className="w-3.5 h-3.5 text-brand-red animate-pulse" />
                ENTRENAMIENTO ACTIVO
              </span>
              <div className="flex items-center space-x-2">
                <span className="text-xs font-mono text-gray-400">Audio Guía</span>
                <div className="relative flex items-center justify-center">
                  <div id="audio-visual-cue" className="absolute w-5 h-5 rounded-full transition-all duration-300" />
                  <Volume2 className="w-4.5 h-4.5 text-brand-yellow relative z-10" />
                </div>
              </div>
            </div>

            {/* Simulated workout video/animation area */}
            <div className="flex-1 min-h-[180px] bg-[#151515] border border-[#232323] rounded-sm relative overflow-hidden flex items-center justify-center group mb-4">
              <img
                src={exercise.image}
                alt={exercise.title}
                referrerPolicy="no-referrer"
                className="absolute inset-0 w-full h-full object-cover opacity-30 filter grayscale"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
              
              {/* Dynamic Overlay details for active step */}
              <div className="absolute inset-x-0 bottom-0 p-5 text-left space-y-2">
                <p className="text-[10px] font-bold text-brand-yellow uppercase tracking-widest font-inter">EJERCICIO {currentStepIdx + 1} DE {totalSteps}</p>
                <h4 className="font-bebas text-2xl tracking-wide text-white uppercase">{exercise.steps[currentStepIdx]?.split(' (')[0]}</h4>
                <p className="text-xs text-gray-300 font-inter line-clamp-2">{exercise.steps[currentStepIdx]}</p>
              </div>

              {/* Centered stopwatch circle */}
              <div className="relative z-10 flex flex-col items-center justify-center bg-black/60 backdrop-blur-md w-32 h-32 rounded-full border-2 border-[#2d2d2d]">
                <span className="text-3xl font-mono font-bold text-white tracking-tighter">
                  {Math.floor(timeLeft / 60)}:{String(timeLeft % 60).padStart(2, '0')}
                </span>
                <span className="text-[9px] font-bold text-gray-400 uppercase tracking-widest mt-1">
                  {timerActive ? 'EN PROGRESO' : 'PAUSADO'}
                </span>
              </div>
            </div>

            {/* Timer Controls Row */}
            <div className="flex items-center justify-center space-x-4 py-2">
              <button
                id="timer-reset"
                onClick={resetTimer}
                className="p-3 bg-[#1e1e1e] hover:bg-[#282828] border border-[#2d2d2d] rounded-sm text-gray-400 hover:text-white transition-all"
                title="Reiniciar paso"
              >
                <RotateCcw className="w-5 h-5" />
              </button>

              <button
                id="timer-toggle"
                onClick={toggleTimer}
                className={`flex items-center justify-center px-8 py-3 font-bebas text-xl tracking-wider rounded-sm transition-all uppercase ${
                  timerActive 
                    ? 'bg-brand-yellow hover:bg-[#d99c00] text-black font-bold'
                    : 'bg-brand-red hover:bg-red-700 text-white font-bold'
                }`}
              >
                {timerActive ? (
                  <>
                    <Pause className="w-5 h-5 mr-2" /> PAUSAR
                  </>
                ) : (
                  <>
                    <Play className="w-5 h-5 mr-2" /> EMPEZAR TIEMPO
                  </>
                )}
              </button>

              <button
                id="step-complete-trigger"
                onClick={() => toggleStepCompleted(currentStepIdx)}
                className={`p-3 border rounded-sm transition-all ${
                  completedSteps[currentStepIdx]
                    ? 'bg-green-500/25 border-green-500 text-green-400'
                    : 'bg-[#1e1e1e] hover:bg-[#282828] border border-[#2d2d2d] text-gray-400 hover:text-white'
                }`}
                title="Marcar completado"
              >
                <Check className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Right panel: Routine steps checklist */}
          <div className="w-full md:w-[360px] bg-[#1a1a1a] border-l border-[#2d2d2d] flex flex-col justify-between p-6 overflow-y-auto">
            <div className="space-y-5">
              {/* Header */}
              <div className="flex items-center justify-between pb-3 border-b border-[#2d2d2d]">
                <div>
                  <h3 className="font-bebas text-2xl text-white tracking-wide">{exercise.title}</h3>
                  <p className="text-xs text-gray-400 font-inter">{exercise.duration} • {exercise.level}</p>
                </div>
                <button
                  id="close-workout-player"
                  onClick={onClose}
                  className="p-1.5 hover:bg-[#2a2a2a] text-gray-400 hover:text-white rounded-sm transition-all"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Description */}
              <p className="text-xs text-gray-400 font-inter leading-relaxed bg-[#121212] p-3 border border-[#2d2d2d] rounded-sm">
                {exercise.description}
              </p>

              {/* Steps Checklist */}
              <div className="space-y-2.5">
                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest font-inter mb-1">PROTOCOLO DE EJECUCIÓN</p>
                {exercise.steps.map((stepText, idx) => {
                  const isActive = currentStepIdx === idx;
                  const isDone = completedSteps[idx];
                  return (
                    <button
                      id={`workout-step-${idx}`}
                      key={idx}
                      onClick={() => handleStepClick(idx)}
                      className={`w-full text-left p-3.5 border rounded-sm transition-all flex items-start space-x-3 group relative ${
                        isActive 
                          ? 'bg-[#222222] border-brand-red text-white' 
                          : isDone 
                            ? 'bg-[#121212]/50 border-green-900/30 text-gray-500' 
                            : 'bg-[#121212] border-[#252525] text-gray-300 hover:border-gray-500'
                      }`}
                    >
                      {/* Left color bar */}
                      {isActive && (
                        <div className="absolute left-0 top-0 bottom-0 w-1 bg-brand-red" />
                      )}

                      {/* Number / Status Check */}
                      <span className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 font-mono text-xs font-bold ${
                        isDone 
                          ? 'bg-green-500/10 border border-green-500 text-green-500' 
                          : isActive 
                            ? 'bg-brand-red/10 border border-brand-red text-brand-red' 
                            : 'bg-[#202020] border border-[#2d2d2d] text-gray-400'
                      }`}>
                        {isDone ? <Check className="w-3 h-3" /> : idx + 1}
                      </span>

                      {/* Content */}
                      <div className="flex-1 font-inter text-xs leading-snug">
                        <p className={`font-semibold uppercase tracking-wide ${isActive ? 'text-brand-yellow' : isDone ? 'text-gray-500 line-through' : 'text-white'}`}>
                          {stepText.split(' (')[0]}
                        </p>
                        <p className={`mt-1 line-clamp-2 ${isActive ? 'text-gray-200' : 'text-gray-400'}`}>
                          {stepText.split(')')[1] ? stepText.substring(stepText.indexOf(')') + 1).trim() : stepText}
                        </p>
                        {stepText.includes('(') && (
                          <span className="inline-block mt-1.5 text-[9px] font-mono bg-black/40 text-brand-yellow px-1.5 py-0.5 rounded-sm">
                            {stepText.match(/\(([^)]+)\)/)?.[1] || '60s'}
                          </span>
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Bottom Actions and Progress */}
            <div className="mt-6 border-t border-[#2d2d2d] pt-4 space-y-3 bg-[#1a1a1a]">
              {/* Progress Bar */}
              <div className="space-y-1.5">
                <div className="flex justify-between text-[10px] font-bold text-gray-400 uppercase tracking-wider font-inter">
                  <span>PROGRESO RUTA</span>
                  <span>{progressPercent}%</span>
                </div>
                <div className="w-full h-1 bg-[#2d2d2d] rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-gradient-to-r from-brand-red to-brand-yellow transition-all duration-300"
                    style={{ width: `${progressPercent}%` }}
                  />
                </div>
              </div>

              {/* Big Bottom Action button */}
              {isWorkoutDone ? (
                <div className="p-3 bg-green-500/10 border border-green-500/20 text-green-400 text-xs rounded-sm flex items-center gap-2.5 font-inter">
                  <Award className="w-5 h-5 text-brand-yellow shrink-0" />
                  <div>
                    <p className="font-bold uppercase tracking-wider">¡Ruta Completada!</p>
                    <p className="text-[10px] text-gray-400">Has realizado todas las activaciones programadas con técnica impecable.</p>
                  </div>
                </div>
              ) : (
                <button
                  id="routine-next-action"
                  type="button"
                  onClick={handleNextStep}
                  className="w-full bg-[#2a2a2a] hover:bg-[#333333] border border-[#3d3d3d] text-white font-bebas text-lg py-2.5 tracking-wide rounded-sm transition-colors uppercase"
                >
                  Siguiente Ejercicio →
                </button>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
