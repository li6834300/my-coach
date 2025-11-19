import { BuddyIdea } from '../types';

interface BuddyPanelProps {
  idea: BuddyIdea;
}

export const BuddyPanel: React.FC<BuddyPanelProps> = ({ idea }) => {
  return (
    <div className="w-full max-w-2xl mx-auto px-4 py-6">
      <div className="bg-white rounded-lg shadow-lg p-6 space-y-4">
        {/* Header */}
        <div className="space-y-2">
          <div className="flex items-start justify-between">
            <h2 className="text-xl font-bold text-gray-800 flex-1">
              {idea.title}
            </h2>
            <span className="text-2xl">💡</span>
          </div>

          {/* Tags */}
          <div className="flex flex-wrap gap-2">
            {idea.tags.map((tag) => (
              <span
                key={tag}
                className="bg-purple-100 text-purple-800 px-3 py-1 rounded-full text-xs font-medium"
              >
                #{tag}
              </span>
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="space-y-3 border-t border-gray-200 pt-4">
          <h3 className="text-sm font-semibold text-gray-700 uppercase tracking-wide">
            Key Points
          </h3>
          <ul className="space-y-2">
            {idea.bullets.map((bullet, index) => (
              <li key={index} className="flex items-start gap-3">
                <span className="text-coach-secondary mt-1 flex-shrink-0">•</span>
                <span className="text-gray-700 text-sm leading-relaxed flex-1">
                  {bullet}
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* Saved Confirmation */}
        <div className="bg-green-50 border border-green-200 rounded-lg p-3 flex items-center gap-2">
          <span className="text-green-600 text-lg">✅</span>
          <span className="text-green-800 text-sm font-medium">
            Saved to your ideas
          </span>
        </div>

        {/* Timestamp */}
        <div className="text-xs text-gray-500 text-center pt-2">
          Created {new Date(idea.createdAt).toLocaleString()}
        </div>
      </div>
    </div>
  );
};
