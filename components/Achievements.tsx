'use client'

export default function Achievements() {
  const achievements = [
    {
      title: 'Academic Recognition',
      subtitle: 'CodeChef Starters 196',
      description: 'Earned a competitive placement among the top 0.1% of 100,000+ participants in CodeChef Starters 196, showcasing proficiency in data structures and algorithm optimization without relying on external libraries.',
      icon: '🏆',
      color: 'from-yellow-400 to-orange-500',
      stats: 'Top 0.1% of 100,000+ participants'
    },
    {
      title: 'Project Excellence',
      subtitle: 'Agro Buddy (AI Crop Detection)',
      description: 'Developed and deployed an AI-based crop diagnosis system with real-time image analysis, achieving 80% accuracy in identifying crop diseases.',
      icon: '🌱',
      color: 'from-green-400 to-blue-500',
      stats: '80% accuracy in disease detection'
    },
    {
      title: 'Technical Implementation',
      subtitle: 'Cron-Based Task Manager',
      description: 'Delivered a lightweight full-stack task manager with JWT authentication, email verification, and hourly reminder automation, reducing task oversight by 70% for 50+ users.',
      icon: '⚙️',
      color: 'from-blue-400 to-purple-500',
      stats: '50+ users, 70% reduction in missed tasks'
    }
  ]

  const certificates = [
    {
      name: 'ChatGPT Advanced Data Analysis',
      issuer: 'Vanderbilt University',
      date: 'May 2024',
      type: 'AI/ML'
    },
    {
      name: 'Server-Side JavaScript with Node.js',
      issuer: 'NIIT',
      date: 'May 2024',
      type: 'Backend'
    },
    {
      name: 'Dynamic Programming, Greedy Algorithm',
      issuer: 'University of Colorado Boulder',
      date: 'Mar 2024',
      type: 'Algorithms'
    },
    {
      name: 'Build AI apps with ChatGPT, Dall-E and GPT-4',
      issuer: 'Scrimba',
      date: 'Jun 2024',
      type: 'AI/ML'
    },
    {
      name: 'Generative AI with Large Language Models',
      issuer: 'AWS, DeepLearningAI',
      date: 'Aug 2024',
      type: 'AI/ML'
    }
  ]

  return (
    <section id="achievements" className="py-20 bg-gray-50 dark:bg-dark-100">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center text-gray-900 dark:text-white mb-16">
            Achievements & Recognition
          </h2>

          <div className="grid lg:grid-cols-3 gap-8 mb-16">
            {achievements.map((achievement, index) => (
              <div
                key={index}
                className="bg-white dark:bg-dark-200 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 overflow-hidden"
              >
                <div className={`h-2 bg-gradient-to-r ${achievement.color}`}></div>
                <div className="p-6">
                  <div className="text-4xl mb-4 text-center">{achievement.icon}</div>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2 text-center">
                    {achievement.title}
                  </h3>
                  <h4 className="text-md font-semibold text-primary-600 dark:text-primary-400 mb-4 text-center">
                    {achievement.subtitle}
                  </h4>
                  <p className="text-gray-600 dark:text-gray-300 text-sm mb-4 leading-relaxed">
                    {achievement.description}
                  </p>
                  <div className={`text-center py-2 px-4 bg-gradient-to-r ${achievement.color} text-white rounded-lg font-semibold text-sm`}>
                    {achievement.stats}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="bg-white dark:bg-dark-200 rounded-xl shadow-lg p-8">
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-8 text-center">
              Certifications
            </h3>
            
            <div className="grid md:grid-cols-2 gap-6">
              {certificates.map((cert, index) => (
                <div
                  key={index}
                  className="border border-gray-200 dark:border-gray-700 rounded-lg p-6 hover:border-primary-300 dark:hover:border-primary-600 transition-colors duration-300"
                >
                  <div className="flex items-start justify-between mb-3">
                    <h4 className="text-lg font-semibold text-gray-900 dark:text-white leading-tight">
                      {cert.name}
                    </h4>
                    <span className={`px-2 py-1 text-xs font-medium rounded-full flex-shrink-0 ml-2 ${
                      cert.type === 'AI/ML' 
                        ? 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-300'
                        : cert.type === 'Backend'
                        ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300'
                        : 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300'
                    }`}>
                      {cert.type}
                    </span>
                  </div>
                  <p className="text-gray-600 dark:text-gray-300 text-sm mb-2">
                    {cert.issuer}
                  </p>
                  <p className="text-gray-500 dark:text-gray-400 text-xs">
                    {cert.date}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-12 text-center">
            <div className="bg-gradient-to-r from-primary-50 to-purple-50 dark:from-primary-900/20 dark:to-purple-900/20 rounded-xl p-8">
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                Ready for New Challenges
              </h3>
              <p className="text-gray-600 dark:text-gray-300 mb-6 max-w-2xl mx-auto">
                Always eager to learn and apply new technologies. Looking forward to contributing to innovative projects and creating impactful solutions.
              </p>
              <a
                href="#contact"
                className="inline-flex items-center px-6 py-3 bg-primary-600 hover:bg-primary-700 text-white rounded-lg font-semibold transition-colors duration-300"
              >
                Let's Collaborate
                <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
