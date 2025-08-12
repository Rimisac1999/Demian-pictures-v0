'use client'

import { motion } from 'framer-motion'
import { 
  UserIcon, 
  AcademicCapIcon, 
  FilmIcon,
  StarIcon,
  BriefcaseIcon
} from '@heroicons/react/24/outline'

const foundingTeam = [
  {
    name: 'Masha de Bonneval',
    role: 'Chief Executive Officer',
    image: '/Masha.jpeg',
    background: 'Masha produced multiple short films while pursuing an MSc in Economic History at the London School of Economics. Her background includes strategic consulting, start-ups, and finance, equipping her with skills in managing dynamic, business-driven projects.',
    vision: 'Fascinated by the power of storytelling through motion pictures, Masha launched Demian Pictures Ltd. to develop a new kind of independent cinema. She is dedicated to collaborating with emerging talents and resonates as the voice of a new generation.',
    education: ['MSc Economic History - London School of Economics'],
    experience: ['Strategic Consulting', 'Start-ups', 'Finance', 'Film Production']
  },
  {
    name: 'Melville Simon',
    role: 'Chief Product Officer',
    image: '/Melville.jpeg',
    background: 'Melville is a boundary-pushing filmmaker studying at the London Film School for an MA in Practical Filmmaking and holds a BSc in Philosophy, Politics and Economics from the University of Exeter.',
    vision: 'Driven by a passion for daring cinema, he constantly pushes his creative boundaries to tell stories that challenge norms and spark discussion. His films, enriched by his studies of Humanities, aim to amplify underrepresented voices and themes often overlooked in today\'s media.',
    education: ['MA Practical Filmmaking - London Film School', 'BSc Philosophy, Politics and Economics - University of Exeter'],
    experience: ['Film Direction', 'Film Production', 'London Independent Film Festivals']
  }
]

export default function About() {
  return (
    <section id="about" className="section-padding bg-white">
      <div className="container-max">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            viewport={{ once: true }}
            className="inline-flex items-center px-4 py-2 rounded-full bg-primary-100 text-primary-800 text-sm font-medium mb-6"
          >
            <UserIcon className="w-4 h-4 mr-2" />
            Our Purpose
          </motion.div>
          
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-gray-900 mb-6 tracking-wide">
            The <span className="text-gradient">Founding Team</span>
          </h2>
          
          <div className="max-w-4xl mx-auto space-y-6 text-lg font-body text-secondary-600 leading-relaxed">
            <p>
              Demian Pictures is an emerging UK-based independent film production company. 
              The name 'Demian' is inspired by author Hermann Hesse's namesake work, to show our 
              commitment to storytelling that raises both self-awareness and collective understanding.
            </p>
            <p>
              We strive to achieve this through raw honesty in character introspection. 
              The heart of our ambition is to collaborate with the emerging talents of tomorrow, 
              and grow in presence in the Franco-British film industry.
            </p>
          </div>
        </motion.div>

        <div className="space-y-16">
          {foundingTeam.map((member, index) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true }}
              className={`grid lg:grid-cols-2 gap-12 items-center ${
                index % 2 === 1 ? 'lg:grid-flow-col-dense' : ''
              }`}
            >
              {/* Photo */}
              <div className={`${index % 2 === 1 ? 'lg:col-start-2' : ''}`}>
                <div className="relative">
                  <div className="aspect-[4/5] rounded-2xl overflow-hidden bg-gradient-to-br from-primary-100 to-secondary-100">
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-white rounded-full flex items-center justify-center shadow-lg">
                    <FilmIcon className="w-10 h-10 text-primary-600" />
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className={`space-y-6 ${index % 2 === 1 ? 'lg:col-start-1' : ''}`}>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">
                    {member.name}
                  </h3>
                  <p className="text-lg font-medium text-primary-600 mb-4">
                    {member.role}
                  </p>
                </div>

                <div className="space-y-4">
                  <p className="text-gray-600 leading-relaxed">
                    {member.background}
                  </p>
                  <p className="text-gray-600 leading-relaxed">
                    {member.vision}
                  </p>
                </div>

                {/* Education */}
                <div>
                  <h4 className="flex items-center text-sm font-semibold text-gray-900 mb-3">
                    <AcademicCapIcon className="w-4 h-4 mr-2 text-primary-600" />
                    Education
                  </h4>
                  <div className="space-y-2">
                    {member.education.map((edu, eduIndex) => (
                      <div key={eduIndex} className="flex items-center">
                        <StarIcon className="w-3 h-3 text-primary-500 mr-2 flex-shrink-0" />
                        <span className="text-sm text-gray-600">{edu}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Experience */}
                <div>
                  <h4 className="flex items-center text-sm font-semibold text-gray-900 mb-3">
                    <BriefcaseIcon className="w-4 h-4 mr-2 text-primary-600" />
                    Experience
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {member.experience.map((exp, expIndex) => (
                      <span
                        key={expIndex}
                        className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-xs font-medium"
                      >
                        {exp}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Vision Statement */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-20 bg-gradient-to-r from-primary-50 to-secondary-50 rounded-2xl p-8 text-center"
        >
          <h3 className="text-2xl font-bold text-gray-900 mb-4">
            Our Vision
          </h3>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Together, Masha and Melville bring a unique combination of business acumen and creative vision 
            to independent filmmaking. Their shared commitment to authentic storytelling and emerging talent 
            positions Demian Pictures as a fresh voice in contemporary cinema.
          </p>
        </motion.div>
      </div>
    </section>
  )
}