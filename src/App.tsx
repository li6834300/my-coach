import { useState } from 'react';
import { AppStatus, ViewMode, GuideRecommendation, BuddyIdea } from './types';
import { detectIntent } from './services/intentDetection';
import { getUserLocation } from './services/geolocation';
import { getGuideRecommendation } from './services/poiService';
import { fakeBuddyResponse } from './services/buddyService';
import { StatusBar } from './components/StatusBar';
import { VoiceButton } from './components/VoiceButton';
import { GuidePanel } from './components/GuidePanel';
import { BuddyPanel } from './components/BuddyPanel';
import { IdeasList } from './components/IdeasList';

function App() {
  const [status, setStatus] = useState<AppStatus>('idle');
  const [viewMode, setViewMode] = useState<ViewMode>('home');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [lastTranscript, setLastTranscript] = useState<string>('');

  // Guide state
  const [guideRecommendation, setGuideRecommendation] = useState<GuideRecommendation | null>(null);
  const [locationWarning, setLocationWarning] = useState<string | null>(null);

  // Buddy state
  const [currentIdea, setCurrentIdea] = useState<BuddyIdea | null>(null);
  const [ideas, setIdeas] = useState<BuddyIdea[]>([]);

  // Google Maps API Key
  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY || 'your_google_maps_api_key_here';

  const handleTranscript = async (transcript: string) => {
    setStatus('processing');
    setErrorMessage(null);
    setLastTranscript(transcript);

    try {
      // Detect intent
      const intent = detectIntent(transcript);

      if (intent.type === 'unknown') {
        setErrorMessage(
          'I didn\'t understand that. Please say "Hey Buddy" followed by your request.'
        );
        setStatus('error');
        setTimeout(() => {
          setStatus('idle');
          setErrorMessage(null);
        }, 3000);
        return;
      }

      // Handle Guide intent
      if (intent.type === 'guide') {
        // Get user location
        const { location, isMock, error } = await getUserLocation();

        if (isMock && error) {
          setLocationWarning(error);
        }

        // Get POI recommendation
        const recommendation = getGuideRecommendation(location, intent.cleanedTranscript);

        if (!recommendation) {
          setErrorMessage('No nearby places found. Try a different location or request.');
          setStatus('error');
          setTimeout(() => {
            setStatus('idle');
            setErrorMessage(null);
          }, 3000);
          return;
        }

        setGuideRecommendation(recommendation);
        setViewMode('guide');
        setStatus('idle');
      }

      // Handle Buddy intent
      if (intent.type === 'buddy') {
        const idea = fakeBuddyResponse(intent.cleanedTranscript);
        setCurrentIdea(idea);
        setIdeas((prev) => [idea, ...prev]);
        setViewMode('buddy');
        setStatus('idle');
      }
    } catch (error) {
      console.error('Error processing transcript:', error);
      setErrorMessage('Something went wrong. Please try again.');
      setStatus('error');
      setTimeout(() => {
        setStatus('idle');
        setErrorMessage(null);
      }, 3000);
    }
  };

  const handleShowIdeas = () => {
    setViewMode('ideas');
  };

  const handleCloseIdeas = () => {
    setViewMode('home');
  };

  const handleBackToHome = () => {
    setViewMode('home');
    setGuideRecommendation(null);
    setCurrentIdea(null);
    setLocationWarning(null);
    setErrorMessage(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      {/* Status Bar */}
      <StatusBar
        status={status}
        ideasCount={ideas.length}
        onShowIdeas={handleShowIdeas}
      />

      {/* Main Content */}
      <main className="pb-8">
        {/* Home View */}
        {viewMode === 'home' && (
          <div className="flex flex-col items-center justify-center pt-16 px-4">
            <VoiceButton
              onTranscriptReady={handleTranscript}
              disabled={status === 'processing'}
            />

            {/* Last Transcript Display */}
            {lastTranscript && (
              <div className="mt-8 max-w-md w-full">
                <div className="bg-white rounded-lg shadow p-4">
                  <div className="text-xs text-gray-500 mb-1">Last command:</div>
                  <div className="text-sm text-gray-700">{lastTranscript}</div>
                </div>
              </div>
            )}

            {/* Error Message */}
            {errorMessage && (
              <div className="mt-6 max-w-md w-full">
                <div className="bg-red-50 border border-red-200 rounded-lg p-4 text-sm text-red-800">
                  ⚠️ {errorMessage}
                </div>
              </div>
            )}

            {/* Instructions */}
            <div className="mt-12 max-w-md w-full px-4">
              <div className="bg-white rounded-lg shadow-md p-6 space-y-4">
                <h2 className="text-lg font-semibold text-gray-800 text-center">
                  How to use Trail Coach
                </h2>

                <div className="space-y-3 text-sm text-gray-700">
                  <div className="flex items-start gap-3">
                    <span className="text-2xl flex-shrink-0">🗺️</span>
                    <div>
                      <div className="font-semibold mb-1">Guide Mode</div>
                      <div className="text-xs text-gray-600">
                        Say: "Hey Buddy, find a viewpoint nearby"
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <span className="text-2xl flex-shrink-0">💡</span>
                    <div>
                      <div className="font-semibold mb-1">Buddy Mode</div>
                      <div className="text-xs text-gray-600">
                        Say: "Hey Buddy, I have an idea for..."
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Guide View */}
        {viewMode === 'guide' && guideRecommendation && (
          <div>
            <div className="pt-6 px-4 pb-4">
              <button
                onClick={handleBackToHome}
                className="text-coach-primary hover:text-blue-600 font-medium text-sm"
              >
                ← Back to Home
              </button>
            </div>
            <GuidePanel
              recommendation={guideRecommendation}
              apiKey={apiKey}
              locationWarning={locationWarning || undefined}
            />
          </div>
        )}

        {/* Buddy View */}
        {viewMode === 'buddy' && currentIdea && (
          <div>
            <div className="pt-6 px-4 pb-4">
              <button
                onClick={handleBackToHome}
                className="text-coach-primary hover:text-blue-600 font-medium text-sm"
              >
                ← Back to Home
              </button>
            </div>
            <BuddyPanel idea={currentIdea} />
          </div>
        )}

        {/* Ideas List View */}
        {viewMode === 'ideas' && (
          <div className="pt-6">
            <IdeasList ideas={ideas} onClose={handleCloseIdeas} />
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
