import { useState } from 'react';
import { aiService } from '../services/aiService';

export function useAI() {
  const [loading, setLoading] = useState(false);
  const [suggestions, setSuggestions] = useState([]);
  const [insights, setInsights] = useState(null);

  async function generateSuggestions(goal) {
    setLoading(true);
    try {
      const { data, error } = await aiService.generateTaskSuggestions(goal);
      
      if (error) throw error;
      
      setSuggestions(data);
      return { success: true, data };
    } catch (error) {
      console.error('AI suggestion error:', error);
      return { success: false, error: error.message };
    } finally {
      setLoading(false);
    }
  }

  async function analyzeProductivity(tasks) {
    setLoading(true);
    try {
      const { data, error } = await aiService.analyzeProductivity(tasks);
      
      if (error) throw error;
      
      setInsights(data);
      return { success: true, data };
    } catch (error) {
      console.error('AI analysis error:', error);
      return { success: false, error: error.message };
    } finally {
      setLoading(false);
    }
  }

  function clearSuggestions() {
    setSuggestions([]);
  }

  return {
    loading,
    suggestions,
    insights,
    generateSuggestions,
    analyzeProductivity,
    clearSuggestions,
  };
}
