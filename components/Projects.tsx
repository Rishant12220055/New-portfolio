'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import Image from 'next/image'

export default function Projects() {
  const [activeProject, setActiveProject] = useState(0)

  const projects = [
    {
      title: 'Task Manager SaaS',
      period: 'May 2023 - Jun 2024',
      description: 'Full-Stack Task Management with Cron automation and JWT authentication',
      techStack: ['React', 'Tailwind CSS', 'Node.js', 'Express.js', 'MongoDB', 'JWT', 'Node-Cron'],
      achievements: [
        'Architected a full-stack SaaS task manager with JWT authentication utilized by 50+ users',
        'Shaped a responsive React-Tailwind UI for seamless task management across devices',
        'Automated hourly email reminders via Node-Cron, reducing missed tasks by 70%',
        'Developed Express.js APIs handling 10K+ requests/month for efficient communication',
        'Integrated MongoDB with email preferences, boosting user engagement by 30%'
      ],
      image: '/images/task-manager.jpg',
      liveLink: '#',
      githubLink: '#',
      color: 'from-blue-500 to-purple-600'
    },
    {
      title: 'Agriculture Buddy',
      period: 'Nov 2024 - Dec 2024',
      description: 'AI/ML based Crop Detection System for rapid disease diagnosis',
      techStack: ['Python', 'TensorFlow', 'NLP', 'Streamlit', 'AI/ML', 'Google Cloud Platform'],
      achievements: [
        'Built an AI-powered crop disease detection tool for rapid diagnosis using image input',
        'Designed an intuitive UI enabling farmers to upload crop images effortlessly',
        'Trained the model on a diverse dataset to ensure accuracy in disease identification',
        'Leveraged TensorFlow to reduce average diagnosis time by 40%',
        'Exploring GCP App Engine deployment and Cloud Storage for image handling',
        'Future plan: Use BigQuery for disease trend analytics'
      ],
      image: '/images/agriculture-buddy.jpg',
      liveLink: '#',
      githubLink: '#',
      color: 'from-green-500 to-blue-600'
    },
    {
      title: 'AI Resume Builder',
      period: 'Jun 2025 - Jul 2025',
      description: 'Smart Resume Generator with Preview & AI Suggestions',
      techStack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Node.js', 'MongoDB', 'OAuth', 'OpenAI', 'Docker'],
      achievements: [
        'Created and launched an AI resume builder leveraged by 20+ users with secure OAuth login',
        'Crafted a responsive Next.js UI with live PDF preview and one-click export, cutting editing time by 50%',
        'Integrated OpenAI API for smart suggestions, improving resume quality by 30%',
        'Managed 50+ user records securely using MongoDB and role-based access control',
        'Increased engagement by 40% with live editing, dark/light mode, and template designs'
      ],
      image: '/images/ai-resume-builder.png',
      liveLink: '#',
      githubLink: '#',
      color: 'from-purple-500 to-pink-600'
    }
  ]

  return (
    <section id="projects" className="py-20 bg-white dark:bg-dark-200">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center text-gray-900 dark:text-white mb-16">
            Featured Projects
          </h2>

          <div className="grid lg:grid-cols-3 gap-8 mb-12">
            {projects.map((project, index) => (
              <Card
                key={index}
                className={`cursor-pointer transition-all duration-300 transform hover:scale-105 overflow-hidden ${
                  activeProject === index ? 'scale-105 ring-2 ring-primary-500' : ''
                }`}
                onClick={() => setActiveProject(index)}
              >
                <div className="relative h-32 overflow-hidden">
                  <Image
                    src={project.image}
                    alt={project.title}
                    width={400}
                    height={200}
                    className="w-full h-full object-cover"
                  />
                  <div className={`absolute inset-0 bg-gradient-to-t ${project.color} opacity-60`}></div>
                </div>
                <CardHeader>
                  <CardTitle className="text-xl">
                    {project.title}
                  </CardTitle>
                  <p className="text-sm text-muted-foreground">
                    {project.period}
                  </p>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground text-sm line-clamp-3">
                    {project.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>

          <Card className="shadow-xl">
            <CardContent className="p-8">
              <div className="grid lg:grid-cols-2 gap-8 items-start">
                <div>
                  <div className="w-full h-64 bg-gray-100 dark:bg-gray-800 rounded-xl mb-6 overflow-hidden">
                    <Image
                      src={projects[activeProject].image}
                      alt={projects[activeProject].title}
                      width={600}
                      height={400}
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  
                  <div className="flex space-x-4">
                    <Button asChild className="flex-1">
                      <a href={projects[activeProject].liveLink}>Live Demo</a>
                    </Button>
                    <Button asChild variant="outline" className="flex-1">
                      <a href={projects[activeProject].githubLink}>GitHub</a>
                    </Button>
                  </div>
                </div>

                <div>
                  <h3 className="text-3xl font-bold mb-4">
                    {projects[activeProject].title}
                  </h3>
                  <p className="text-muted-foreground mb-6">
                    {projects[activeProject].description}
                  </p>

                  <div className="mb-6">
                    <h4 className="text-lg font-semibold mb-3">
                      Tech Stack
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {projects[activeProject].techStack.map((tech, index) => (
                        <Badge
                          key={index}
                          variant="secondary"
                        >
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="text-lg font-semibold mb-3">
                      Key Achievements
                    </h4>
                    <ul className="space-y-2">
                      {projects[activeProject].achievements.map((achievement, index) => (
                        <li key={index} className="flex items-start">
                          <span className="w-2 h-2 bg-primary-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                          <span className="text-muted-foreground text-sm">
                            {achievement}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="text-center mt-12">
            <Button asChild variant="outline" size="lg">
              <a
                href="https://github.com/Rishant12220055"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center"
              >
                View All Projects on GitHub
                <svg className="w-5 h-5 ml-2" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
