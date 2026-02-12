import { useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/Button';
import { CheckSquare, Sparkles, BarChart3, Users } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export function Home() {
  const navigate = useNavigate();
  const { user } = useAuth();

  const features = [
    {
      icon: <CheckSquare className="w-6 h-6" />,
      title: 'Task Management',
      description: 'Organize and prioritize your tasks efficiently with an intuitive interface.',
    },
    {
      icon: <Sparkles className="w-6 h-6" />,
      title: 'AI Suggestions',
      description: 'Get smart task recommendations powered by AI based on your goals.',
    },
    {
      icon: <BarChart3 className="w-6 h-6" />,
      title: 'Progress Tracking',
      description: 'Visualize your productivity with detailed analytics and insights.',
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-purple-50">
      {/* Hero Section */}
      <div className="container mx-auto px-6 pt-20 pb-16">
        <div className="text-center max-w-4xl mx-auto">
          {/* Logo */}
          <div className="flex justify-center mb-8">
            <div className="w-16 h-16 bg-gradient-to-br from-primary-600 to-purple-600 rounded-2xl flex items-center justify-center shadow-xl">
              <CheckSquare className="w-9 h-9 text-white" />
            </div>
          </div>

          {/* Heading */}
          <h1 className="text-5xl md:text-6xl font-display font-bold text-dark-900 mb-6 leading-tight">
            Boost Your Productivity
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-purple-600">
              with TaskPilot AI
            </span>
          </h1>

          <p className="text-xl text-dark-600 mb-10 max-w-2xl mx-auto">
            Manage your tasks efficiently with AI-powered suggestions and streamlined workflows.
            Stay organized, focused, and achieve your goals faster.
          </p>

          {/* CTA Buttons */}
          <div className="flex justify-center space-x-4">
            {user ? (
              <Button
                onClick={() => navigate('/dashboard')}
                size="lg"
                className="shadow-lg hover:shadow-xl"
              >
                Go to Dashboard
              </Button>
            ) : (
              <>
                <Button
                  onClick={() => navigate('/auth')}
                  size="lg"
                  className="shadow-lg hover:shadow-xl"
                >
                  Get Started
                </Button>
                <Button
                  onClick={() => navigate('/about')}
                  variant="outline"
                  size="lg"
                >
                  Learn More
                </Button>
              </>
            )}
          </div>
        </div>

        {/* Features */}
        <div className="mt-24 grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-white p-8 rounded-2xl border border-dark-200 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="w-12 h-12 bg-primary-100 text-primary-600 rounded-xl flex items-center justify-center mb-4">
                {feature.icon}
              </div>
              <h3 className="text-xl font-semibold text-dark-900 mb-2">
                {feature.title}
              </h3>
              <p className="text-dark-600">{feature.description}</p>
            </div>
          ))}
        </div>

        {/* Smart Suggestions Feature Highlight */}
        <div className="mt-16 max-w-3xl mx-auto bg-gradient-to-r from-primary-600 to-purple-600 rounded-2xl p-8 text-white text-center shadow-xl">
          <Sparkles className="w-12 h-12 mx-auto mb-4" />
          <h2 className="text-2xl font-display font-bold mb-3">
            Smart Suggestions Powered by AI
          </h2>
          <p className="text-primary-100 mb-6">
            Plan your week by entering a goal and let AI suggest tasks to help you achieve it.
          </p>
          {!user && (
            <Button
              onClick={() => navigate('/auth')}
              variant="secondary"
              size="lg"
            >
              Try It Now
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
