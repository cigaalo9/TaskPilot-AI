// AI Task Suggestion Service
// This generates smart task suggestions based on user goals

export const aiService = {
  // Generate task suggestions from a goal
  async generateTaskSuggestions(goal) {
    // Simulate AI processing delay
    await new Promise(resolve => setTimeout(resolve, 1500));

    const suggestions = generateSuggestionsFromGoal(goal);
    return { data: suggestions, error: null };
  },

  // Analyze task completion patterns
  async analyzeProductivity(tasks) {
    const completed = tasks.filter(t => t.status === 'Completed').length;
    const total = tasks.length;
    const completionRate = total > 0 ? Math.round((completed / total) * 100) : 0;

    const insights = {
      completionRate,
      totalTasks: total,
      completedTasks: completed,
      suggestion: generateProductivitySuggestion(completionRate),
    };

    return { data: insights, error: null };
  }
};

// Helper: Generate suggestions based on goal keywords
function generateSuggestionsFromGoal(goal) {
  const goalLower = goal.toLowerCase();
  
  // Predefined suggestion templates based on common goals
  const templates = {
    learn: [
      { title: 'Research fundamentals', priority: 'Medium', estimatedDays: 2 },
      { title: 'Find learning resources', priority: 'High', estimatedDays: 1 },
      { title: 'Create study schedule', priority: 'Medium', estimatedDays: 1 },
      { title: 'Practice exercises', priority: 'Low', estimatedDays: 7 },
    ],
    project: [
      { title: 'Define project scope', priority: 'High', estimatedDays: 1 },
      { title: 'Create project timeline', priority: 'High', estimatedDays: 1 },
      { title: 'Gather required resources', priority: 'Medium', estimatedDays: 2 },
      { title: 'Set milestones', priority: 'Medium', estimatedDays: 1 },
    ],
    fitness: [
      { title: 'Set fitness goals', priority: 'High', estimatedDays: 1 },
      { title: 'Create workout plan', priority: 'High', estimatedDays: 1 },
      { title: 'Track daily progress', priority: 'Medium', estimatedDays: 30 },
      { title: 'Adjust diet plan', priority: 'Low', estimatedDays: 2 },
    ],
    business: [
      { title: 'Market research', priority: 'High', estimatedDays: 3 },
      { title: 'Create business plan', priority: 'High', estimatedDays: 5 },
      { title: 'Build financial model', priority: 'Medium', estimatedDays: 3 },
      { title: 'Network with mentors', priority: 'Low', estimatedDays: 7 },
    ],
    website: [
      { title: 'Design wireframes', priority: 'High', estimatedDays: 2 },
      { title: 'Set up hosting', priority: 'Medium', estimatedDays: 1 },
      { title: 'Develop frontend', priority: 'High', estimatedDays: 5 },
      { title: 'Test and deploy', priority: 'Medium', estimatedDays: 2 },
    ],
  };

  // Match goal to template
  let selectedTemplate = [];
  for (const [key, template] of Object.entries(templates)) {
    if (goalLower.includes(key)) {
      selectedTemplate = template;
      break;
    }
  }

  // Generic template if no match
  if (selectedTemplate.length === 0) {
    selectedTemplate = [
      { title: `Research ${goal}`, priority: 'High', estimatedDays: 2 },
      { title: `Plan approach for ${goal}`, priority: 'High', estimatedDays: 1 },
      { title: `Execute ${goal}`, priority: 'Medium', estimatedDays: 5 },
      { title: `Review and iterate ${goal}`, priority: 'Low', estimatedDays: 2 },
    ];
  }

  // Format suggestions with due dates
  return selectedTemplate.map((suggestion, index) => ({
    title: suggestion.title,
    description: `AI suggested task for: ${goal}`,
    priority: suggestion.priority,
    status: 'Pending',
    due_date: new Date(Date.now() + suggestion.estimatedDays * 24 * 60 * 60 * 1000)
      .toISOString()
      .split('T')[0],
  }));
}

// Helper: Generate productivity suggestion
function generateProductivitySuggestion(completionRate) {
  if (completionRate >= 80) {
    return "Excellent work! You're crushing your tasks. Consider taking on more challenging goals.";
  } else if (completionRate >= 60) {
    return "Good progress! Try breaking down larger tasks into smaller, manageable chunks.";
  } else if (completionRate >= 40) {
    return "You're making progress. Focus on completing high-priority tasks first.";
  } else {
    return "Let's get back on track! Start with one small task today and build momentum.";
  }
}
