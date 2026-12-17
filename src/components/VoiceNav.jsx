import React, { useEffect, useRef, useState } from 'react';
import { voiceNavService } from '../utils/voiceNavService';

// idle -> listening -> thinking -> (idle | error)
const STATUS = {
  IDLE: 'idle',
  LISTENING: 'listening',
  THINKING: 'thinking',
  ERROR: 'error'
};

const SpeechRecognitionImpl =
  typeof window !== 'undefined'
    ? window.SpeechRecognition || window.webkitSpeechRecognition
    : null;

// Sits in the menu. Browsers without speech recognition never see it.
const VoiceNav = ({ onNavigate }) => {
  const [status, setStatus] = useState(STATUS.IDLE);
  const [message, setMessage] = useState('');
  const recognitionRef = useRef(null);

  useEffect(() => () => recognitionRef.current?.abort(), []);

  const handleTranscript = async (heard) => {
    setStatus(STATUS.THINKING);
    setMessage(`Heard “${heard}”`);

    const { section } = await voiceNavService.resolveSection(heard);

    if (section) {
      document.getElementById(section)?.scrollIntoView({ behavior: 'smooth' });
      setStatus(STATUS.IDLE);
      onNavigate?.();
      setTimeout(() => setMessage(''), 1500);
    } else {
      setStatus(STATUS.ERROR);
      setMessage('Didn’t catch that. Try again.');
      setTimeout(() => {
        setStatus(STATUS.IDLE);
        setMessage('');
      }, 3000);
    }
  };

  const startListening = () => {
    const recognition = new SpeechRecognitionImpl();
    recognition.lang = 'en-US';
    recognition.interimResults = true;
    recognition.maxAlternatives = 1;
    let answered = false;

    recognition.onstart = () => {
      setStatus(STATUS.LISTENING);
      setMessage('Listening. Try “projects”.');
    };

    recognition.onresult = (event) => {
      const result = event.results[0];
      const heard = result[0].transcript;
      setMessage(`Heard “${heard}”`);

      if (result.isFinal) {
        answered = true;
        handleTranscript(heard);
      }
    };

    recognition.onerror = () => {
      answered = true;
      setStatus(STATUS.ERROR);
      setMessage('Didn’t catch that. Try again.');
      setTimeout(() => {
        setStatus(STATUS.IDLE);
        setMessage('');
      }, 2500);
    };

    recognition.onend = () => {
      if (answered) return;
      setStatus(STATUS.IDLE);
      setMessage('');
    };

    recognitionRef.current = recognition;
    recognition.start();
  };

  const handleClick = () => {
    if (status === STATUS.LISTENING) {
      recognitionRef.current?.stop();
      return;
    }
    if (status === STATUS.THINKING) {
      return;
    }
    startListening();
  };

  if (!SpeechRecognitionImpl) return null;

  const listening = status === STATUS.LISTENING;

  return (
    <div className="relative">
      <button
        type="button"
        onClick={handleClick}
        aria-pressed={listening}
        className={`flex items-center gap-2 min-h-[44px] md:px-4 rounded-full text-lg md:text-base whitespace-nowrap transition-colors
                    md:bg-[#eceff4] md:hover:bg-[#e2e7ee]
                    focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-accent
                    ${listening ? 'text-red-600' : 'text-text-primary'}`}
      >
        <svg
          className={`w-5 h-5 ${listening || status === STATUS.THINKING ? 'motion-safe:animate-pulse' : ''}`}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M12 18.75a6 6 0 006-6v-1.5m-6 7.5a6 6 0 01-6-6v-1.5m6 7.5v3.75m-3.75 0h7.5M12 15.75a3 3 0 01-3-3V4.5a3 3 0 116 0v8.25a3 3 0 01-3 3z"
          />
        </svg>
        Voice navigation
      </button>

      {/* Under the button in the phone menu, floating below it in the desktop menu */}
      <p
        role="status"
        className={
          message
            ? 'text-sm text-text-secondary md:absolute md:right-0 md:top-full md:mt-3 md:w-max md:max-w-[16rem] md:px-4 md:py-2.5 md:rounded-xl md:bg-white md:shadow-lg'
            : 'sr-only'
        }
      >
        {message}
      </p>
    </div>
  );
};

export default VoiceNav;
