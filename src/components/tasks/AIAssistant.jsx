import { useState } from 'react';
import { Sparkles, Plus } from 'lucide-react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { useAI } from '../../hooks/useAI';
import { LoadingSpinner } from '../ui/Loading';

export function AIAssistant({ onTaskSelect }) {
  const [goal, setGoal] = useState('');
  const { loading, suggestions, generateSuggestions, clearSuggestions } = useAI();

  const handleGenerate = async () => {
    if (!goal.trim()) return;
    await generateSuggestions(goal);
  };

  const handleAddTask = (suggestion) => {
    onTaskSelect(suggestion);
    setGoal('');
    clearSuggestions();
  };

  return (
    <Card className="bg-gradient-to-br from-primary-50 to-purple-50 border-primary-200">
      <div className="p-6">
        <div className="flex items-center space-x-2 mb-4">
          <div className="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center">
            <Sparkles className="w-5 h-5 text-white" />
          </div>
          <div>
            <h3 className="text-base font-semibold text-dark-900">AI Task Assistant</h3>
            <p className="text-sm text-dark-600">Get smart task suggestions</p>
          </div>
        </div>

        <div className="space-y-3">
          <Input
            value={goal}
            onChange={(e) => setGoal(e.target.value)}
            placeholder="Enter your goal (e.g., 'learn React')"
            onKeyDown={(e) => e.key === 'Enter' && handleGenerate()}
          />

          <Button
            onClick={handleGenerate}
            disabled={!goal.trim() || loading}
            loading={loading}
            className="w-full"
            icon={<Sparkles className="w-4 h-4" />}
          >
            Generate Tasks
          </Button>
        </div>

        {/* Suggestions */}
        {loading && (
          <div className="mt-4 flex justify-center">
            <LoadingSpinner />
          </div>
        )}

        {!loading && suggestions.length > 0 && (
          <div className="mt-4 space-y-2">
            <p className="text-sm font-medium text-dark-700">Suggested Tasks:</p>
            {suggestions.map((suggestion, index) => (
              <div
                key={index}
                className="flex items-center justify-between p-3 bg-white rounded-lg border border-dark-200 hover:border-primary-300 transition-colors"
              >
                <div className="flex-1">
                  <p className="text-sm font-medium text-dark-900">{suggestion.title}</p>
                  <p className="text-xs text-dark-600">{suggestion.description}</p>
                </div>
                <Button
                  size="sm"
                  onClick={() => handleAddTask(suggestion)}
                  icon={<Plus className="w-3 h-3" />}
                >
                  Add
                </Button>
              </div>
            ))}
          </div>
        )}
      </div>
    </Card>
  );
}
