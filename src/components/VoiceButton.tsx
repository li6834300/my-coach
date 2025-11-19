import { useState } from 'react';
import { speechService } from '../services/speechService';
import { DEMO_COMMANDS } from '../services/intentDetection';

interface VoiceButtonProps {
  onTranscriptReady: (transcript: string) => void;
  disabled?: boolean;
}

export const VoiceButton: React.FC<VoiceButtonProps> = ({
  onTranscriptReady,
  disabled = false,
}) => {
  const [isListening, setIsListening] = useState(false);
  const [interimTranscript, setInterimTranscript] = useState('');
  const [showFallback, setShowFallback] = useState(false);
  const [textInput, setTextInput] = useState('');

  const handleVoiceClick = () => {
    if (isListening) {
      speechService.stop();
      setIsListening(false);
      return;
    }

    setInterimTranscript('');

    const started = speechService.start(
      (result) => {
        if (result.isFinal) {
          setInterimTranscript('');
          setIsListening(false);
          onTranscriptReady(result.transcript);
        } else {
          setInterimTranscript(result.transcript);
        }
      },
      () => {
        setIsListening(false);
      },
      (error) => {
        console.error('Speech recognition error:', error);
        setIsListening(false);
        setShowFallback(true);
      }
    );

    setIsListening(started);
  };

  const handleDemoCommand = (command: string) => {
    onTranscriptReady(command);
    setShowFallback(false);
  };

  const handleTextSubmit = () => {
    if (textInput.trim()) {
      onTranscriptReady(textInput);
      setTextInput('');
      setShowFallback(false);
    }
  };

  if (showFallback || !speechService.isSupported()) {
    return (
      <div className="flex flex-col items-center gap-4 w-full max-w-md px-4">
        <div className="text-sm text-gray-600 text-center mb-2">
          {!speechService.isSupported()
            ? 'Speech recognition not available. Use text input or demo commands:'
            : 'Having trouble with voice? Try these options:'}
        </div>

        {/* Text Input */}
        <div className="flex gap-2 w-full">
          <input
            type="text"
            value={textInput}
            onChange={(e) => setTextInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleTextSubmit()}
            placeholder="Type your command..."
            className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-coach-primary"
          />
          <button
            onClick={handleTextSubmit}
            className="px-6 py-2 bg-coach-primary text-white rounded-lg hover:bg-blue-600 transition-colors"
          >
            Send
          </button>
        </div>

        {/* Demo Buttons */}
        <div className="flex flex-col gap-2 w-full">
          <button
            onClick={() => handleDemoCommand(DEMO_COMMANDS.guide)}
            className="w-full px-4 py-3 bg-green-100 text-green-800 rounded-lg hover:bg-green-200 transition-colors text-sm"
          >
            🗺️ Try Guide Demo
          </button>
          <button
            onClick={() => handleDemoCommand(DEMO_COMMANDS.buddy)}
            className="w-full px-4 py-3 bg-purple-100 text-purple-800 rounded-lg hover:bg-purple-200 transition-colors text-sm"
          >
            💡 Try Buddy Demo (Hiking)
          </button>
          <button
            onClick={() => handleDemoCommand(DEMO_COMMANDS.project)}
            className="w-full px-4 py-3 bg-blue-100 text-blue-800 rounded-lg hover:bg-blue-200 transition-colors text-sm"
          >
            🚀 Try Buddy Demo (Project)
          </button>
        </div>

        {speechService.isSupported() && (
          <button
            onClick={() => setShowFallback(false)}
            className="text-sm text-gray-500 underline"
          >
            Try voice again
          </button>
        )}
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center gap-4">
      {/* Main Voice Button */}
      <button
        onClick={handleVoiceClick}
        disabled={disabled}
        className={`
          relative w-32 h-32 rounded-full flex items-center justify-center text-5xl
          transition-all duration-300 shadow-lg
          ${
            isListening
              ? 'bg-red-500 hover:bg-red-600 animate-listening'
              : 'bg-coach-primary hover:bg-blue-600'
          }
          ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}
        `}
      >
        {isListening ? '🎙️' : '🎤'}
      </button>

      {/* Status Text */}
      <div className="text-center min-h-[60px]">
        {isListening ? (
          <div className="flex flex-col items-center gap-2">
            <div className="text-sm font-medium text-gray-700">
              Listening...
            </div>
            {interimTranscript && (
              <div className="text-xs text-gray-500 max-w-xs px-4 py-2 bg-gray-100 rounded-lg">
                {interimTranscript}
              </div>
            )}
          </div>
        ) : (
          <div className="flex flex-col items-center gap-2">
            <div className="text-xl font-semibold text-gray-800">
              Hey Buddy
            </div>
            <div className="text-sm text-gray-500">
              Tap to speak
            </div>
          </div>
        )}
      </div>

      {/* Fallback Link */}
      {!isListening && (
        <button
          onClick={() => setShowFallback(true)}
          className="text-xs text-gray-400 underline"
        >
          Voice not working? Use text input
        </button>
      )}
    </div>
  );
};
