import React from 'react';
import { Heart, Activity, Droplets, Moon } from 'lucide-react';

export const HealthInfo: React.FC = () => {
  const articles = [
    {
      title: "The Importance of 10,000 Steps",
      category: "Activity",
      icon: <Activity className="w-6 h-6 text-orange-500" />,
      content: "Walking 10,000 steps a day helps improve cardiovascular health, strengthens bones, and boosts mental clarity. Start small and build up gradually."
    },
    {
      title: "Hydration: More Than Just Water",
      category: "Wellness",
      icon: <Droplets className="w-6 h-6 text-blue-500" />,
      content: "Staying hydrated regulates body temperature, keeps joints lubricated, and prevents infections. Aim for at least 2 liters daily."
    },
    {
      title: "Sleep Hygiene 101",
      category: "Rest",
      icon: <Moon className="w-6 h-6 text-indigo-500" />,
      content: "Quality sleep is essential for repair. Stick to a consistent schedule, avoid screens before bed, and keep your room cool."
    },
    {
      title: "Preventive Care Guidelines",
      category: "Prevention",
      icon: <Heart className="w-6 h-6 text-rose-500" />,
      content: "Regular check-ups can detect health issues early. Schedule your annual physical, dental cleaning, and eye exam."
    }
  ];

  return (
    <div className="space-y-8">
      <header className="text-center max-w-2xl mx-auto mb-12">
        <h1 className="text-3xl font-bold text-slate-800 mb-4">Health Hub</h1>
        <p className="text-slate-600">Curated articles and guidelines to help you maintain a healthy lifestyle.</p>
      </header>

      <div className="grid md:grid-cols-2 gap-6">
        {articles.map((article, idx) => (
          <article key={idx} className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
            <div className="flex items-start gap-4">
              <div className="p-3 bg-slate-50 rounded-lg">
                {article.icon}
              </div>
              <div>
                <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">{article.category}</span>
                <h3 className="text-xl font-bold text-slate-800 mb-2">{article.title}</h3>
                <p className="text-slate-600 leading-relaxed">{article.content}</p>
              </div>
            </div>
          </article>
        ))}
      </div>

      <section className="bg-teal-50 rounded-2xl p-8 mt-12 text-center">
        <h2 className="text-2xl font-bold text-teal-800 mb-4">Need Personalized Advice?</h2>
        <p className="text-teal-600 mb-6">Join VitalSync to track your stats and get AI-powered insights tailored to your health profile.</p>
      </section>
    </div>
  );
};
