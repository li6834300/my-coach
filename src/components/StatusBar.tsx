import { AppStatus } from '../types';

interface StatusBarProps {
  status: AppStatus;
  ideasCount: number;
  onShowIdeas: () => void;
}

export const StatusBar: React.FC<StatusBarProps> = ({
  status,
  ideasCount,
  onShowIdeas,
}) => {
  const getStatusDisplay = () => {
    switch (status) {
      case 'listening':
        return {
          text: 'Listening',
          color: 'text-red-600',
          icon: '🎤',
          bg: 'bg-red-50',
        };
      case 'processing':
        return {
          text: 'Processing',
          color: 'text-blue-600',
          icon: '⚡',
          bg: 'bg-blue-50',
        };
      case 'error':
        return {
          text: 'Error',
          color: 'text-red-600',
          icon: '⚠️',
          bg: 'bg-red-50',
        };
      default:
        return {
          text: 'Ready',
          color: 'text-green-600',
          icon: '✓',
          bg: 'bg-green-50',
        };
    }
  };

  const statusDisplay = getStatusDisplay();

  return (
    <div className="w-full bg-white border-b border-gray-200 shadow-sm">
      <div className="max-w-2xl mx-auto px-4 py-3 flex items-center justify-between">
        {/* Left: App Name + Status */}
        <div className="flex items-center gap-4">
          <h1 className="text-lg font-bold text-gray-800">
            Trail Coach
          </h1>
          <div
            className={`flex items-center gap-2 px-3 py-1 rounded-full ${statusDisplay.bg}`}
          >
            <span className="text-sm">{statusDisplay.icon}</span>
            <span className={`text-xs font-medium ${statusDisplay.color}`}>
              {statusDisplay.text}
            </span>
          </div>
        </div>

        {/* Right: Ideas Counter */}
        <button
          onClick={onShowIdeas}
          className="flex items-center gap-2 px-3 py-1 bg-purple-100 hover:bg-purple-200 rounded-full transition-colors"
        >
          <span className="text-sm">💡</span>
          <span className="text-xs font-medium text-purple-800">
            {ideasCount}
          </span>
        </button>
      </div>
    </div>
  );
};
