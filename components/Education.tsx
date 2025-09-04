'use client'

export default function Education() {
  const education = [
    {
      degree: 'Bachelor of Technology - Computer Science and Engineering',
      institution: 'Lovely Professional University',
      location: 'Phagwara, Punjab',
      period: 'Jul 2022 - July 2026',
      grade: 'CGPA: 7.8',
      status: 'Currently Pursuing',
      type: 'university',
      description: 'Focusing on full-stack development, AI/ML, and software engineering principles. Active participation in coding competitions and technical projects.'
    },
    {
      degree: 'Intermediate - Science (PCM)',
      institution: 'DAV Kapil Dev School',
      location: 'Ranchi, Jharkhand',
      period: 'Apr 2020 - March 2021',
      grade: 'Percentage: 76%',
      status: 'Completed',
      type: 'school',
      description: 'Specialized in Physics, Chemistry, and Mathematics. Built strong analytical and problem-solving foundation.'
    },
    {
      degree: 'Matriculation',
      institution: 'St Anthony\'s School',
      location: 'Ranchi, Jharkhand',
      period: 'Apr 2018 - March 2019',
      grade: 'Percentage: 83%',
      status: 'Completed',
      type: 'school',
      description: 'Completed secondary education with excellent academic performance and participation in extracurricular activities.'
    }
  ]

  const getIcon = (type: string) => {
    switch (type) {
      case 'university':
        return '🎓'
      case 'school':
        return '📚'
      default:
        return '📖'
    }
  }

  const getStatusColor = (status: string) => {
    return status === 'Currently Pursuing' 
      ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300'
      : 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300'
  }

  return (
    <section id="education" className="py-20 bg-white dark:bg-dark-200">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold text-center text-gray-900 dark:text-white mb-16">
            Education
          </h2>

          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary-500 to-primary-300 hidden md:block"></div>

            <div className="space-y-12">
              {education.map((edu, index) => (
                <div
                  key={index}
                  className="relative flex flex-col md:flex-row items-start"
                >
                  {/* Timeline dot */}
                  <div className="hidden md:flex absolute left-6 w-5 h-5 bg-primary-500 rounded-full border-4 border-white dark:border-dark-200 shadow-lg z-10"></div>
                  
                  {/* Content */}
                  <div className="w-full md:ml-20">
                    <div className="bg-gradient-to-br from-gray-50 to-white dark:from-dark-100 dark:to-dark-200 rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-[1.02]">
                      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4">
                        <div className="flex items-center mb-2 sm:mb-0">
                          <span className="text-3xl mr-3">{getIcon(edu.type)}</span>
                          <div>
                            <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                              {edu.degree}
                            </h3>
                            <p className="text-primary-600 dark:text-primary-400 font-semibold">
                              {edu.institution}
                            </p>
                          </div>
                        </div>
                        <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(edu.status)}`}>
                          {edu.status}
                        </span>
                      </div>

                      <div className="grid sm:grid-cols-2 gap-4 mb-4">
                        <div className="flex items-center text-gray-600 dark:text-gray-300">
                          <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                          </svg>
                          {edu.location}
                        </div>
                        <div className="flex items-center text-gray-600 dark:text-gray-300">
                          <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3a4 4 0 018 0v4m-4 6v6m0-6h.01M12 17h.01" />
                          </svg>
                          {edu.period}
                        </div>
                      </div>

                      <div className="mb-4">
                        <span className="inline-flex items-center px-3 py-1 bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 rounded-full text-sm font-semibold">
                          <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                          {edu.grade}
                        </span>
                      </div>

                      <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                        {edu.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-16 text-center">
            <div className="bg-gradient-to-r from-primary-50 to-purple-50 dark:from-primary-900/20 dark:to-purple-900/20 rounded-xl p-8">
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                Academic Excellence
              </h3>
              <p className="text-gray-600 dark:text-gray-300 mb-6 max-w-2xl mx-auto">
                Committed to continuous learning and academic growth. Currently pursuing advanced topics in 
                computer science while maintaining strong academic performance and practical project experience.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <div className="bg-white dark:bg-dark-200 px-4 py-2 rounded-lg shadow-md">
                  <div className="text-2xl font-bold text-primary-600 dark:text-primary-400">7.8</div>
                  <div className="text-sm text-gray-600 dark:text-gray-300">Current CGPA</div>
                </div>
                <div className="bg-white dark:bg-dark-200 px-4 py-2 rounded-lg shadow-md">
                  <div className="text-2xl font-bold text-primary-600 dark:text-primary-400">2026</div>
                  <div className="text-sm text-gray-600 dark:text-gray-300">Expected Graduation</div>
                </div>
                <div className="bg-white dark:bg-dark-200 px-4 py-2 rounded-lg shadow-md">
                  <div className="text-2xl font-bold text-primary-600 dark:text-primary-400">CSE</div>
                  <div className="text-sm text-gray-600 dark:text-gray-300">Specialization</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
