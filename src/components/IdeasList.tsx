import { BuddyIdea } from '../types';

interface IdeasListProps {
  ideas: BuddyIdea[];
  onClose: () => void;
}

export const IdeasList: React.FC<IdeasListProps> = ({ ideas, onClose }) => {
  if (ideas.length === 0) {
    return (
      <div className="w-full max-w-2xl mx-auto px-4 py-6">
        <div className="bg-white rounded-lg shadow-lg p-8">
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-800">My Ideas</h2>
            <button
              onClick={onClose}
              className="text-gray-500 hover:text-gray-700 text-2xl"
            >
              ×
            </button>
          </div>

          {/* Empty State */}
          <div className="text-center py-12">
            <div className="text-6xl mb-4">💭</div>
            <h3 className="text-lg font-semibold text-gray-700 mb-2">
              No ideas yet
            </h3>
            <p className="text-gray-500 text-sm">
              Use Buddy to brainstorm and save your ideas
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-2xl mx-auto px-4 py-6">
      <div className="bg-white rounded-lg shadow-lg p-6 space-y-4">
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-2xl font-bold text-gray-800">My Ideas</h2>
            <p className="text-sm text-gray-500 mt-1">
              {ideas.length} {ideas.length === 1 ? 'idea' : 'ideas'} saved
            </p>
          </div>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 text-3xl leading-none"
          >
            ×
          </button>
        </div>

        {/* Ideas List */}
        <div className="space-y-4 max-h-[60vh] overflow-y-auto">
          {ideas.map((idea) => (
            <div
              key={idea.id}
              className="border border-gray-200 rounded-lg p-4 space-y-3 hover:border-coach-primary transition-colors"
            >
              {/* Idea Header */}
              <div className="flex items-start gap-3">
                <span className="text-2xl flex-shrink-0">💡</span>
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-gray-800 text-sm">
                    {idea.title}
                  </h3>
                  <p className="text-xs text-gray-500 mt-1">
                    {new Date(idea.createdAt).toLocaleDateString('en-US', {
                      month: 'short',
                      day: 'numeric',
                      year: 'numeric',
                      hour: '2-digit',
                      minute: '2-digit',
                    })}
                  </p>
                </div>
              </div>

              {/* Bullets */}
              <ul className="space-y-1 pl-10">
                {idea.bullets.slice(0, 2).map((bullet, bulletIndex) => (
                  <li
                    key={bulletIndex}
                    className="text-xs text-gray-600 flex items-start gap-2"
                  >
                    <span className="text-coach-secondary flex-shrink-0">•</span>
                    <span className="line-clamp-2">{bullet}</span>
                  </li>
                ))}
                {idea.bullets.length > 2 && (
                  <li className="text-xs text-gray-400 italic pl-3">
                    +{idea.bullets.length - 2} more point
                    {idea.bullets.length - 2 !== 1 ? 's' : ''}
                  </li>
                )}
              </ul>

              {/* Tags */}
              <div className="flex flex-wrap gap-1 pl-10">
                {idea.tags.map((tag) => (
                  <span
                    key={tag}
                    className="bg-purple-50 text-purple-700 px-2 py-0.5 rounded text-xs"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Close Button */}
        <button
          onClick={onClose}
          className="w-full mt-4 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors font-medium"
        >
          Close
        </button>
      </div>
    </div>
  );
};
