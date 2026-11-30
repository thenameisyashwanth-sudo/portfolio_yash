import { useState } from 'react'
import { motion } from 'framer-motion'
import { ExternalLink, Github, ArrowUpRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent } from '@/components/ui/card'

const projects = [
  {
    title: 'UrbanShield - Smart City Safety & Traffic Intelligence Platform',
    description:
      'Full-stack smart-city platform unifying traffic monitoring, emergency response, and citizen safety with real-time WebSocket updates, Silent SOS, and Safe Travel escalation workflows.',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&h=600&fit=crop',
    tags: ['React', 'FastAPI', 'WebSockets', 'Firebase', 'SQLAlchemy', 'Leaflet', 'OpenStreetMap'],
    github: 'https://github.com/thenameisyashwanth-sudo/portfolio_yash.git',
    live: 'https://urbansheild.vercel.app',
  },
  {
    title: 'SnackFlow - Order-to-Audit ERP for Food Manufacturing',
    description:
      'Order-to-Audit ERP for food manufacturing unifying offline mobile field sales, two-layer BOM batch production, double-entry StockLedger inventory, WAC costing, GST billing, and statutory audit exports.',
    image: '/snackflow-cover.jpg',
    tags: ['React', 'TypeScript', 'TailwindCSS', 'Node.js', 'Express', 'Prisma', 'PostgreSQL'],
    github: 'https://github.com/thenameisyashwanth-sudo/snackflow-order-to-audit',
    live: 'https://snackflow-order-to-audit.vercel.app/',
  },
  {
    title: 'QuForge - Hybrid Quantum-Classical Brain MRI Classifier',
    description:
      'Hybrid Quantum-Classical CNN (QCQ-CNN) for Brain MRI classification with a vectorized PyTorch 4-qubit filter, correlated Pauli-Z VQC readout (88.90% ROC-AUC), NISQ noise simulation, and live diagnostic workbench.',
    image: '/quforge-cover.jpg',
    tags: ['PyTorch', 'PennyLane', 'Python', 'Streamlit', 'PySide6', 'Scikit-Learn', 'Pytest'],
    github: 'https://github.com/thenameisyashwanth-sudo/My-QuForge',
    live: 'https://quforge-mri.streamlit.app/',
  },
  {
    title: 'FareSplit - AI-Powered Expense Splitting Platform',
    description:
      'Full-stack group expense platform for shared trips with Google auth, real-time balances, optimized debt settlements, and extensible AI workflows for OCR, voice input, and categorization.',
    image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=800&h=600&fit=crop',
    tags: ['React', 'Vite', 'TailwindCSS', 'Firebase', 'Node.js', 'Express', 'Framer Motion', 'Recharts'],
    github: 'https://github.com/thenameisyashwanth-sudo/faresplit',
    live: 'https://faresplit-rose.vercel.app',
  },
  {
    title: 'MovieHunt',
    description: 'Movie discovery web app built using React and APIs. Browse and explore movies with a clean, responsive interface.',
    image: 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=800&h=600&fit=crop',
    tags: ['React', 'APIs'],
    github: 'https://github.com/thenameisyashwanth-sudo',
    live: 'https://moviehunt-theta.vercel.app/',
  },
]

export default function Projects() {
  const [hoveredId, setHoveredId] = useState<string | null>(null)
  const [showAll, setShowAll] = useState(false)
  const visibleProjects = showAll ? projects : projects.slice(0, 3)

  return (
    <section id="projects" className="bg-slate-950 py-32 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <p className="text-orange-500 font-medium mb-2">Portfolio</p>
          <h2 className="text-4xl md:text-5xl font-bold text-white">
            Featured Projects
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {visibleProjects.map((project, i) => (
            <motion.article
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i < 3 ? i * 0.1 : (i - 3) * 0.1 }}
              onMouseEnter={() => setHoveredId(project.title)}
              onMouseLeave={() => setHoveredId(null)}
              className="group"
            >
              <Card className="bg-slate-900 rounded-3xl border border-slate-800 hover:border-orange-500/50 transition-colors overflow-hidden h-full">
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent" />
                  <div className="absolute top-4 right-4 flex gap-2">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 rounded-lg bg-slate-800/90 text-white hover:bg-orange-500 transition-colors"
                      aria-label="GitHub"
                    >
                      <Github className="w-5 h-5" />
                    </a>
                    {project.live && (
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 rounded-lg bg-slate-800/90 text-white hover:bg-orange-500 transition-colors"
                        aria-label="Live demo"
                      >
                        <ExternalLink className="w-5 h-5" />
                      </a>
                    )}
                  </div>
                </div>
                <CardContent className="p-6">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="text-xl font-semibold text-white group-hover:text-orange-500 transition-colors">
                      {project.title}
                    </h3>
                    <ArrowUpRight
                      className={`w-5 h-5 text-slate-400 flex-shrink-0 transition-transform ${
                        hoveredId === project.title ? 'translate-x-1 -translate-y-1' : ''
                      }`}
                    />
                  </div>
                  <p className="text-slate-400 text-sm mt-2 mb-4">{project.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <Badge
                        key={tag}
                        variant="outline"
                        className="border-slate-700 text-slate-400"
                      >
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.article>
          ))}
        </div>

        {projects.length > 3 && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-12 text-center"
          >
            <Button
              type="button"
              variant="outline"
              onClick={() => setShowAll((prev) => !prev)}
              className="border-slate-500 bg-transparent text-white hover:bg-slate-800 hover:text-white rounded-full px-8"
            >
              {showAll ? 'Show Less' : 'View All Projects'}
            </Button>
          </motion.div>
        )}
      </div>
    </section>
  )
}
