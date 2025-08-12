'use client'

import { motion } from 'framer-motion'
import { 
  CurrencyPoundIcon, 
  ClockIcon, 
  TrophyIcon,
  RocketLaunchIcon,
  ChartBarIcon,
  CheckCircleIcon
} from '@heroicons/react/24/outline'

const businessPlans = [
  {
    term: 'Short-term',
    subtitle: '(time-sensitive)',
    description: 'We are looking for investment to help us finance:',
    icon: ClockIcon,
    color: 'red',
    items: [
      {
        project: 'TESS',
        budget: '£6k',
        description: 'Short film project',
        status: 'DONE'
      },
      {
        project: 'SHIPS IN THE NIGHT',
        budget: '£300k',
        description: 'Feature film project',
        status: 'In Development'
      },
      {
        project: 'Development Fund',
        budget: '£15k',
        description: 'Operational expenses for Demian Pictures Ltd.',
        status: 'Seeking Investment'
      }
    ]
  },
  {
    term: 'Medium-term',
    description: 'Through the successful production of our first slate of projects, we seek to gain industry credibility with festival recognition to create momentum for our next major project on slate (DINER FRANÇAIS) and attract future collaborations.',
    icon: TrophyIcon,
    color: 'blue',
    goals: [
      'Industry credibility through festival recognition',
      'Create momentum for DINER FRANÇAIS',
      'Attract future collaborations',
      'Build audience and distributor relationships'
    ]
  },
  {
    term: 'Long-term',
    description: 'Ultimately, we strive to create a sustainable production company that reinvests profits into growing infrastructure, expanding operations through collaborations, and building a diverse portfolio of films.',
    icon: RocketLaunchIcon,
    color: 'green',
    goals: [
      'Sustainable production company',
      'Reinvest profits into infrastructure',
      'Expand operations through collaborations',
      'Build diverse film portfolio',
      'Establish Franco-British presence'
    ]
  }
]

export default function BusinessModel() {
  return (
    <section id="business" className="section-padding bg-gradient-to-br from-secondary-50 to-white">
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
            <ChartBarIcon className="w-4 h-4 mr-2" />
            Investment Strategy
          </motion.div>
          
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-gray-900 mb-4 tracking-wide">
            Business <span className="text-gradient">Model</span>
          </h2>
          
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Our strategic approach to building a sustainable independent film production company
          </p>
        </motion.div>

        <div className="space-y-12">
          {businessPlans.map((plan, index) => (
            <motion.div
              key={plan.term}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true }}
              className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100"
            >
              <div className="flex items-start space-x-6">
                <div className={`flex-shrink-0 w-12 h-12 bg-${plan.color}-100 rounded-xl flex items-center justify-center`}>
                  <plan.icon className={`w-6 h-6 text-${plan.color}-600`} />
                </div>
                
                <div className="flex-1">
                  <div className="mb-4">
                    <h3 className="text-xl font-bold text-gray-900 mb-1">
                      {plan.term} Plan {plan.subtitle && <span className="text-sm font-normal text-red-600">{plan.subtitle}</span>}
                    </h3>
                    <p className="text-gray-600 leading-relaxed">
                      {plan.description}
                    </p>
                  </div>

                  {/* Short-term specific items */}
                  {plan.items && (
                    <div className="grid md:grid-cols-3 gap-4">
                      {plan.items.map((item, itemIndex) => (
                        <div
                          key={item.project}
                          className="p-4 bg-gray-50 rounded-lg border border-gray-100"
                        >
                          <div className="flex items-center justify-between mb-2">
                            <h4 className="font-semibold text-gray-900">{item.project}</h4>
                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                              item.status === 'DONE' 
                                ? 'bg-green-100 text-green-800'
                                : item.status === 'In Development'
                                ? 'bg-blue-100 text-blue-800'
                                : 'bg-yellow-100 text-yellow-800'
                            }`}>
                              {item.status}
                            </span>
                          </div>
                          <p className="text-sm text-gray-600 mb-2">{item.description}</p>
                          <div className="flex items-center">
                            <CurrencyPoundIcon className="w-4 h-4 text-green-600 mr-1" />
                            <span className="font-semibold text-green-600">{item.budget}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Goals for medium and long-term */}
                  {plan.goals && (
                    <div className="grid md:grid-cols-2 gap-3">
                      {plan.goals.map((goal, goalIndex) => (
                        <motion.div
                          key={goalIndex}
                          initial={{ opacity: 0, x: -10 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.4, delay: 0.3 + goalIndex * 0.05 }}
                          viewport={{ once: true }}
                          className="flex items-center"
                        >
                          <CheckCircleIcon className={`w-4 h-4 text-${plan.color}-600 mr-3 flex-shrink-0`} />
                          <span className="text-sm text-gray-600">{goal}</span>
                        </motion.div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Investment Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          viewport={{ once: true }}
          className="mt-16 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-2xl p-8 text-center text-white"
        >
          <h3 className="text-2xl font-bold mb-4">
            Ready to Invest in Independent Cinema?
          </h3>
          <p className="text-lg text-primary-100 mb-6 max-w-2xl mx-auto">
            Join us in creating meaningful cinema that challenges perspectives and amplifies underrepresented voices. 
            Together, we can build a sustainable future for independent filmmaking.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="#contact"
              className="bg-white text-primary-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors inline-flex items-center justify-center"
            >
              Discuss Investment
            </a>
            <a
              href="#projects"
              className="border border-white text-white px-6 py-3 rounded-lg font-semibold hover:bg-white hover:text-primary-600 transition-colors inline-flex items-center justify-center"
            >
              View Our Projects
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
