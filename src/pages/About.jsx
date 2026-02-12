import { AppLayout } from '../components/layout/AppLayout';
import { Card, CardBody } from '../components/ui/Card';
import { CheckSquare, Sparkles, Github } from 'lucide-react';
import { Button } from '../components/ui/Button';

export function About() {
  const techStack = [
    { name: 'React', color: 'bg-blue-100 text-blue-700', icon: '⚛️' },
    { name: 'Tailwind CSS', color: 'bg-cyan-100 text-cyan-700', icon: '🎨' },
    { name: 'Supabase', color: 'bg-green-100 text-green-700', icon: '⚡' },
    { name: 'OpenAI', color: 'bg-purple-100 text-purple-700', icon: '🤖' },
  ];

  const features = [
    'User authentication with Supabase',
    'CRUD operations for task management',
    'AI-powered task suggestions',
    'Priority and status filtering',
    'Dashboard analytics with charts',
    'Profile management',
    'Responsive design',
    'Toast notifications',
  ];

  return (
    <AppLayout>
      <div className="max-w-4xl animate-fade-in">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="w-16 h-16 bg-gradient-to-br from-primary-600 to-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-xl">
            <CheckSquare className="w-9 h-9 text-white" />
          </div>
          <h1 className="text-4xl font-display font-bold text-dark-900 mb-4">
            About TaskPilot AI
          </h1>
          <p className="text-lg text-dark-600 max-w-2xl mx-auto">
            A smart task management app with AI features, built with modern web technologies
          </p>
        </div>

        {/* Project Info */}
        <Card className="mb-6">
          <CardBody>
            <h2 className="text-2xl font-display font-bold text-dark-900 mb-4">
              Project Overview
            </h2>
            <p className="text-dark-700 leading-relaxed mb-4">
              TaskPilot AI is a modern task management application that helps you stay organized
              and productive. With AI-powered suggestions, you can break down your goals into
              actionable tasks and track your progress with beautiful visualizations.
            </p>
            <p className="text-dark-700 leading-relaxed">
              Built with a focus on user experience, the app features a clean interface,
              smooth animations, and an intuitive workflow that makes task management effortless.
            </p>
          </CardBody>
        </Card>

        {/* Tech Stack */}
        <Card className="mb-6">
          <CardBody>
            <h2 className="text-2xl font-display font-bold text-dark-900 mb-6">
              Our Tech Stack
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
              {techStack.map((tech) => (
                <div
                  key={tech.name}
                  className={`${tech.color} p-4 rounded-xl text-center`}
                >
                  <div className="text-3xl mb-2">{tech.icon}</div>
                  <p className="font-semibold text-sm">{tech.name}</p>
                </div>
              ))}
            </div>
            <p className="text-sm text-dark-600">
              Built with React, Tailwind CSS, Supabase, and OpenAI
            </p>
          </CardBody>
        </Card>

        {/* Features */}
        <Card className="mb-6">
          <CardBody>
            <div className="flex items-center space-x-2 mb-6">
              <Sparkles className="w-6 h-6 text-primary-600" />
              <h2 className="text-2xl font-display font-bold text-dark-900">
                Key Features
              </h2>
            </div>
            <div className="grid md:grid-cols-2 gap-3">
              {features.map((feature, index) => (
                <div key={index} className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-primary-600 rounded-full"></div>
                  <p className="text-dark-700">{feature}</p>
                </div>
              ))}
            </div>
          </CardBody>
        </Card>

        {/* GitHub */}
        <Card>
          <CardBody className="text-center">
            <Github className="w-12 h-12 text-dark-900 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-dark-900 mb-2">
              Open Source
            </h3>
            <p className="text-dark-600 mb-4">
              This project is open source. Check out the code on GitHub!
            </p>
            <Button
              variant="outline"
              icon={<Github className="w-4 h-4" />}
              onClick={() => window.open('https://github.com', '_blank')}
            >
              Get the Code on GitHub
            </Button>
          </CardBody>
        </Card>
      </div>
    </AppLayout>
  );
}
