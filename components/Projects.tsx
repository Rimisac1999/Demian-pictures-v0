'use client'

import { motion } from 'framer-motion'
import { 
  FilmIcon, 
  PlayIcon, 
  CalendarIcon,
  CurrencyPoundIcon,
  ClockIcon,
  TrophyIcon
} from '@heroicons/react/24/outline'

const projects = [
  {
    name: 'TESS',
    type: 'Short Film',
    status: 'DONE',
    description: 'A powerful drama exploring predatory behaviours, teen sexuality, and the dangers of online dating with digital anonymity, especially for minors.',
    details: {
      duration: '15 minutes',
      budget: '£6,000',
      shootingDate: 'April 2025',
      genre: 'Drama, Coming of Age',
      writer: 'Melville Simon',
      director: 'Melville Simon',
      producer: 'Masha de Bonneval'
    },
    logline: 'LAYLA, a 16-year-old girl, invites SAM, a man she met online, to her house while her parents are away for the weekend. The catch? SAM is 27, and LAYLA pretended to be 22.',
    color: 'primary'
  },
  {
    name: 'SHIPS IN THE NIGHT',
    type: 'Feature Film',
    status: 'In Development',
    description: 'An exploration of evolving hierarchies in heterosexual couples and the tension between healthy family structures and self-fulfilment.',
    details: {
      duration: '90 minutes',
      budget: '£300,000',
      shootingDate: 'Summer 2026',
      genre: 'Drama, Romance',
      writer: 'Masha de Bonneval & Melville Simon',
      director: 'Melville Simon',
      producer: 'Masha de Bonneval'
    },
    logline: 'In the heat of a London summer, Joseph and Jackie\'s love is tested by the weight of personal ambition and disillusionment with traditional romance, forcing them to decide whether their relationship is worth sacrificing for their own dreams.',
    color: 'secondary'
  }
]

const futureProjects = [
  {
    name: 'SERENA BROWN',
    type: 'Short Series Pilot',
    description: 'Serena, a high-school teacher in her 30s, meets Harry, a pianist in his mid-20s during a night out in London. While they talk after hooking up, Harry\'s deep hate of mediocrity leads her to become painfully aware of her missed potential.',
    color: 'primary'
  },
  {
    name: 'DINER FRANÇAIS',
    type: 'Feature Film',
    description: 'After being estranged from their family, a brother and sister from rural France are thrown into London\'s elite social scene. Terrified to be unmasked as outsiders, they take bigger and bolder risks.',
    color: 'secondary'
  }
]

export default function Projects() {
  return (
    <section id="projects" className="section-padding bg-secondary-50">
      <div className="container-max">
        {/* Current Projects */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-gray-900 mb-4 tracking-wide">
            Current <span className="text-gradient">Projects</span>
          </h2>
          <p className="text-xl font-body text-secondary-600 max-w-3xl mx-auto">
            Our current slate of films exploring human relationships and contemporary social issues
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 mb-20">
          {projects.map((project, index) => (
            <motion.div
              key={project.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true }}
              className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 hover:shadow-lg transition-all duration-300"
            >
              <div className="flex items-start justify-between mb-6">
                <div>
                  <div className="flex items-center mb-2">
                    <FilmIcon className="w-6 h-6 text-primary-600 mr-2" />
                    <span className="text-sm font-medium text-primary-600">{project.type}</span>
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">
                    {project.name}
                  </h3>
                  <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${
                    project.status === 'DONE' 
                      ? 'bg-green-100 text-green-800' 
                      : 'bg-blue-100 text-blue-800'
                  }`}>
                    {project.status}
                  </span>
                </div>
              </div>
              
              <p className="text-gray-600 mb-6 leading-relaxed">
                {project.description}
              </p>

              <div className="mb-6 p-4 bg-gray-50 rounded-lg">
                <h4 className="font-semibold text-gray-900 mb-3">Logline</h4>
                <p className="text-gray-700 italic text-sm leading-relaxed">
                  "{project.logline}"
                </p>
              </div>
              
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="flex items-center">
                  <ClockIcon className="w-5 h-5 text-gray-400 mr-2" />
                  <span className="text-sm text-gray-600">{project.details.duration}</span>
                </div>
                <div className="flex items-center">
                  <CurrencyPoundIcon className="w-5 h-5 text-gray-400 mr-2" />
                  <span className="text-sm text-gray-600">{project.details.budget}</span>
                </div>
                <div className="flex items-center">
                  <CalendarIcon className="w-5 h-5 text-gray-400 mr-2" />
                  <span className="text-sm text-gray-600">{project.details.shootingDate}</span>
                </div>
                <div className="flex items-center">
                  <TrophyIcon className="w-5 h-5 text-gray-400 mr-2" />
                  <span className="text-sm text-gray-600">{project.details.genre}</span>
                </div>
              </div>

              <div className="space-y-2 text-sm text-gray-600">
                <div><strong>Director:</strong> {project.details.director}</div>
                <div><strong>Writer:</strong> {project.details.writer}</div>
                <div><strong>Producer:</strong> {project.details.producer}</div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Festival Strategy */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 mb-16"
        >
          <div className="text-center mb-8">
            <TrophyIcon className="w-12 h-12 text-primary-600 mx-auto mb-4" />
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Festival Strategy
            </h3>
            <p className="text-gray-600 max-w-2xl mx-auto">
              We are positioning TESS and SHIPS IN THE NIGHT to enter competition in major film festivals. 
              Festival success builds up our credibility, opening doors to distributors.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-4 text-center">
            {[
              'Festival de Cannes',
              'SXSW LONDON',
              'Tribeca Film Festival',
              'LSFF',
              'Sundance Institute',
              'Berlin International',
              'Locarno Film Festival',
              'BFI London Film Festival'
            ].map((festival, index) => (
              <div
                key={festival}
                className="p-3 bg-gray-50 rounded-lg text-sm text-gray-700 font-medium"
              >
                {festival}
              </div>
            ))}
          </div>
        </motion.div>

        {/* Looking Ahead */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h3 className="text-2xl font-bold text-gray-900 mb-4">
            Looking <span className="text-gradient">Ahead</span>
          </h3>
          <p className="text-gray-600 max-w-2xl mx-auto mb-8">
            Our current projects are stepping stones to prepare us for higher-budget projects with more commercial appeal.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {futureProjects.map((project, index) => (
            <motion.div
              key={project.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.8 + index * 0.1 }}
              viewport={{ once: true }}
              className="bg-white rounded-xl p-6 shadow-sm border border-gray-100"
            >
              <div className="flex items-center mb-4">
                <PlayIcon className="w-5 h-5 text-secondary-600 mr-2" />
                <span className="text-sm font-medium text-secondary-600">{project.type}</span>
              </div>
              <h4 className="text-xl font-bold text-gray-900 mb-3">
                {project.name}
              </h4>
              <p className="text-gray-600 text-sm leading-relaxed">
                {project.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}