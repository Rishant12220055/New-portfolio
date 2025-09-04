'use client'

import { Progress } from '@/components/ui/progress'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

export default function Skills() {
  const skillCategories = [
    {
      title: 'Languages',
      skills: [
        { name: 'JavaScript', level: 90 },
        { name: 'TypeScript', level: 85 },
        { name: 'Python', level: 85 },
        { name: 'Java', level: 80 },
        { name: 'C++', level: 75 },
        { name: 'PHP', level: 70 },
      ]
    },
    {
      title: 'Frontend',
      skills: [
        { name: 'React.js', level: 90 },
        { name: 'Next.js', level: 85 },
        { name: 'Tailwind CSS', level: 90 },
        { name: 'Bootstrap', level: 80 },
        { name: 'HTML/CSS', level: 95 },
      ]
    },
    {
      title: 'Backend',
      skills: [
        { name: 'Node.js', level: 85 },
        { name: 'Express.js', level: 85 },
        { name: 'Spring Boot', level: 75 },
        { name: 'RESTful APIs', level: 85 },
        { name: 'JWT Auth', level: 80 },
      ]
    },
    {
      title: 'Database & Cloud',
      skills: [
        { name: 'MongoDB', level: 85 },
        { name: 'MySQL', level: 80 },
        { name: 'PostgreSQL', level: 75 },
        { name: 'Google Cloud Platform', level: 70 },
        { name: 'Docker', level: 70 },
      ]
    },
    {
      title: 'AI/ML & Tools',
      skills: [
        { name: 'TensorFlow', level: 75 },
        { name: 'OpenAI API', level: 80 },
        { name: 'NLP', level: 70 },
        { name: 'Git/GitHub', level: 90 },
        { name: 'VS Code', level: 95 },
        { name: 'Postman', level: 85 },
      ]
    }
  ]

  const tools = [
    'Visual Studio Code', 'GitHub', 'Postman', 'Tableau', 'Canva', 
    'Google Cloud Platform', 'Docker', 'Node-Cron', 'JWT', 'OAuth'
  ]

  return (
    <section id="skills" className="py-20 bg-gray-50 dark:bg-dark-100">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center text-gray-900 dark:text-white mb-16">
            Skills & Technologies
          </h2>
          
          <div className="grid lg:grid-cols-2 xl:grid-cols-3 gap-8 mb-16">
            {skillCategories.map((category, categoryIndex) => (
              <Card key={category.title} className="hover:shadow-lg transition-shadow duration-300">
                <CardHeader>
                  <CardTitle className="text-center">{category.title}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {category.skills.map((skill, skillIndex) => (
                    <div key={skill.name} className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="text-gray-700 dark:text-gray-300 font-medium">
                          {skill.name}
                        </span>
                        <Badge variant="secondary" className="text-primary-600 dark:text-primary-400">
                          {skill.level}%
                        </Badge>
                      </div>
                      <Progress 
                        value={skill.level} 
                        className="h-2"
                      />
                    </div>
                  ))}
                </CardContent>
              </Card>
            ))}
          </div>

          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle className="text-center">Tools & Platforms</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap justify-center gap-4">
                {tools.map((tool, index) => (
                  <Badge 
                    key={tool}
                    variant="outline"
                    className="px-4 py-2 hover:bg-primary-50 hover:border-primary-200 dark:hover:bg-primary-900/30 dark:hover:border-primary-800 transition-all duration-300 transform hover:scale-105"
                    style={{ animationDelay: `${index * 50}ms` }}
                  >
                    {tool}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>

          <div className="mt-16 text-center">
            <h3 className="text-2xl font-semibold text-gray-900 dark:text-white mb-6">
              Soft Skills
            </h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { skill: 'Logical Reasoning', icon: '🧠' },
                { skill: 'Code Collaboration', icon: '🤝' },
                { skill: 'Troubleshooting', icon: '🔧' },
                { skill: 'Rapid Learning', icon: '⚡' }
              ].map((item, index) => (
                <Card 
                  key={item.skill}
                  className="hover:shadow-lg transition-all duration-300 transform hover:scale-105"
                >
                  <CardContent className="p-6 text-center">
                    <div className="text-4xl mb-4">{item.icon}</div>
                    <h4 className="text-lg font-semibold">
                      {item.skill}
                    </h4>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
