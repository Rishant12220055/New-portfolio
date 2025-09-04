'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import Image from 'next/image'

export default function About() {
  return (
    <section id="about" className="py-20 bg-white dark:bg-dark-200">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold text-center text-gray-900 dark:text-white mb-16">
            About Me
          </h2>
          
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="flex items-center space-x-6 mb-6">
                <div className="relative w-24 h-24 rounded-full overflow-hidden border-4 border-primary-200 dark:border-primary-800 shadow-lg">
                  <Image
                    src="/images/profile.jpg"
                    alt="Rishant Vikramaditya"
                    width={96}
                    height={96}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white">Rishant Vikramaditya</h3>
                  <p className="text-primary-600 dark:text-primary-400 font-medium">Full Stack Developer</p>
                </div>
              </div>
              
              <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
                I'm a passionate Computer Science Engineering student at Lovely Professional University with a strong foundation in full-stack development and emerging technologies.
              </p>
              
              <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
                My journey in tech has been driven by curiosity and a desire to solve real-world problems. I've successfully built and deployed multiple projects, from SaaS applications serving 50+ users to AI-powered solutions that reduce task completion time by significant margins.
              </p>
              
              <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
                When I'm not coding, you'll find me exploring new technologies, participating in competitive programming challenges, or working on innovative projects that push the boundaries of what's possible with modern web technologies.
              </p>
              
              <div className="flex flex-wrap gap-4 mt-8">
                <Badge variant="secondary" className="px-4 py-2">
                  CGPA: 7.8
                </Badge>
                <Badge variant="secondary" className="px-4 py-2">
                  50+ Users Served
                </Badge>
                <Badge variant="secondary" className="px-4 py-2">
                  10K+ API Requests
                </Badge>
              </div>
            </div>
            
            <div className="space-y-6">
              <Card className="border-0 bg-gradient-to-br from-primary-50 to-purple-50 dark:from-primary-900/20 dark:to-purple-900/20">
                <CardHeader>
                  <CardTitle>Quick Facts</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3 text-muted-foreground">
                    <li className="flex items-center">
                      <span className="w-2 h-2 bg-primary-500 rounded-full mr-3"></span>
                      Based in Ranchi, Jharkhand
                    </li>
                    <li className="flex items-center">
                      <span className="w-2 h-2 bg-primary-500 rounded-full mr-3"></span>
                      Currently pursuing B.Tech in CSE
                    </li>
                    <li className="flex items-center">
                      <span className="w-2 h-2 bg-primary-500 rounded-full mr-3"></span>
                      Top 0.1% in CodeChef Starters 196
                    </li>
                    <li className="flex items-center">
                      <span className="w-2 h-2 bg-primary-500 rounded-full mr-3"></span>
                      Multiple AI/ML certifications
                    </li>
                    <li className="flex items-center">
                      <span className="w-2 h-2 bg-primary-500 rounded-full mr-3"></span>
                      Rapid learner of new technologies
                    </li>
                  </ul>
                </CardContent>
              </Card>
              
              <Card className="border-0 bg-gradient-to-br from-green-50 to-blue-50 dark:from-green-900/20 dark:to-blue-900/20">
                <CardHeader>
                  <CardTitle>What I Bring</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 text-muted-foreground">
                    <li>• Logical reasoning & problem-solving</li>
                    <li>• Code-level collaboration</li>
                    <li>• Troubleshooting skills</li>
                    <li>• Full-stack development expertise</li>
                    <li>• AI/ML implementation experience</li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
