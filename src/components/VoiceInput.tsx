import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, RotateCcw } from 'lucide-react';
import { Button } from './ui/button';

interface VoiceInputProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (transcript: string, category: string, amount: number) => void;
}

export function VoiceInput({ isOpen, onClose, onSave }: VoiceInputProps) {
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [confidence, setConfidence] = useState(0);
  const [detectedCategory, setDetectedCategory] = useState('');

  // Simulate voice input
  useEffect(() => {
    if (isOpen) {
      setIsListening(true);
      // Simulate gradual transcript building
      const phrases = [
        'Spent',
        'Spent three',
        'Spent three forty',
        'Spent three forty on',
        'Spent three forty on coffee',
      ];
      
      let currentIndex = 0;
      const interval = setInterval(() => {
        if (currentIndex < phrases.length) {
          setTranscript(phrases[currentIndex]);
          setConfidence(Math.min(90, 40 + currentIndex * 15));
          if (currentIndex === phrases.length - 1) {
            setDetectedCategory('Food & Dining');
          }
          currentIndex++;
        } else {
          setIsListening(false);
          clearInterval(interval);
        }
      }, 400);

      return () => clearInterval(interval);
    } else {
      setTranscript('');
      setConfidence(0);
      setDetectedCategory('');
    }
  }, [isOpen]);

  const handleReRecord = () => {
    setTranscript('');
    setConfidence(0);
    setDetectedCategory('');
    setIsListening(true);
  };

  const handleSave = () => {
    onSave(transcript, detectedCategory, 340);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 lg:hidden"
          />

          {/* Mobile: Bottom Sheet */}
          <motion.div
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
            className="fixed bottom-0 left-0 right-0 bg-card rounded-t-3xl shadow-2xl z-50 lg:hidden"
          >
            <div className="p-6 space-y-6">
              {/* Header */}
              <div className="flex items-center justify-between">
                <h3>Voice Input</h3>
                <button
                  onClick={onClose}
                  className="p-2 hover:bg-muted rounded-lg transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Waveform Animation */}
              <div className="flex items-center justify-center gap-1.5 h-32">
                {[0, 1, 2, 3, 4].map((i) => (
                  <motion.div
                    key={i}
                    className="w-2 rounded-full bg-gradient-to-t from-[#7F5AF0] to-[#2CB67D]"
                    animate={
                      isListening
                        ? {
                            height: [20, 80, 20],
                          }
                        : { height: 20 }
                    }
                    transition={{
                      duration: 0.8,
                      repeat: isListening ? Infinity : 0,
                      delay: i * 0.12,
                      ease: 'easeInOut',
                    }}
                  />
                ))}
              </div>

              {/* Transcript Bubble */}
              {transcript && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="glass rounded-2xl p-4"
                >
                  <p className="font-mono text-sm">{transcript}</p>
                </motion.div>
              )}

              {/* Confidence Pill */}
              {detectedCategory && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex items-center justify-center gap-2 px-4 py-2 rounded-full mx-auto w-fit"
                  style={{
                    backgroundColor: '#2CB67D20',
                    color: '#2CB67D',
                  }}
                >
                  <span className="text-sm">{confidence}% sure → {detectedCategory}</span>
                </motion.div>
              )}

              {/* Actions */}
              <div className="flex gap-3">
                <Button
                  variant="outline"
                  onClick={handleReRecord}
                  className="flex-1"
                  disabled={isListening}
                >
                  <RotateCcw className="w-4 h-4 mr-2" />
                  Re-record
                </Button>
                <Button
                  onClick={handleSave}
                  disabled={!transcript || isListening}
                  className="flex-1"
                  style={{
                    background: 'linear-gradient(135deg, #7F5AF0 0%, #2CB67D 100%)',
                  }}
                >
                  Save
                </Button>
              </div>
            </div>
          </motion.div>

          {/* Desktop: Side Panel */}
          <motion.div
            initial={{ opacity: 0, x: 400 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 400 }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
            className="hidden lg:block fixed right-6 top-1/2 -translate-y-1/2 w-96 h-[600px]
                       bg-card rounded-3xl shadow-2xl z-50 border border-border"
          >
            <div className="p-6 space-y-6 h-full flex flex-col">
              {/* Header */}
              <div className="flex items-center justify-between">
                <h3>Voice Input</h3>
                <button
                  onClick={onClose}
                  className="p-2 hover:bg-muted rounded-lg transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Waveform Animation */}
              <div className="flex items-center justify-center gap-2 h-48">
                {[0, 1, 2, 3, 4].map((i) => (
                  <motion.div
                    key={i}
                    className="w-3 rounded-full bg-gradient-to-t from-[#7F5AF0] to-[#2CB67D]"
                    animate={
                      isListening
                        ? {
                            height: [24, 120, 24],
                          }
                        : { height: 24 }
                    }
                    transition={{
                      duration: 0.8,
                      repeat: isListening ? Infinity : 0,
                      delay: i * 0.12,
                      ease: 'easeInOut',
                    }}
                  />
                ))}
              </div>

              {/* Transcript Bubble */}
              {transcript && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="glass rounded-2xl p-4 flex-1"
                >
                  <p className="font-mono">{transcript}</p>
                </motion.div>
              )}

              {/* Confidence Pill */}
              {detectedCategory && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex items-center justify-center gap-2 px-4 py-2 rounded-full mx-auto w-fit"
                  style={{
                    backgroundColor: '#2CB67D20',
                    color: '#2CB67D',
                  }}
                >
                  <span className="text-sm">{confidence}% sure → {detectedCategory}</span>
                </motion.div>
              )}

              {/* Actions */}
              <div className="flex gap-3 mt-auto">
                <Button
                  variant="outline"
                  onClick={handleReRecord}
                  className="flex-1"
                  disabled={isListening}
                >
                  <RotateCcw className="w-4 h-4 mr-2" />
                  Re-record
                </Button>
                <Button
                  onClick={handleSave}
                  disabled={!transcript || isListening}
                  className="flex-1"
                  style={{
                    background: 'linear-gradient(135deg, #7F5AF0 0%, #2CB67D 100%)',
                  }}
                >
                  Save
                </Button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
