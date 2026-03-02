import { X, Heart, Eye, User, Calendar, Layers, Target, Lightbulb, CheckCircle } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface PortfolioItem {
  id: number;
  title: string;
  designer: string;
  category: string;
  image: string;
  views: number;
  likes: number;
  description: string;
}

interface ProjectDetailProps {
  project: PortfolioItem;
  onClose: () => void;
  onLike: (id: number) => void;
  isLiked: boolean;
}

// Extended project details (in a real app, this would come from the database)
const getProjectDetails = (id: number) => {
  const details: Record<number, any> = {
    1: {
      timeline: "3 months",
      tools: ["Figma", "Adobe XD", "Sketch", "Principle"],
      challenge: "The main challenge was creating a dashboard that could handle complex data visualization while maintaining simplicity and ease of use for non-technical users.",
      solution: "We implemented a modular card system with progressive disclosure, allowing users to see high-level metrics at a glance while drilling down into detailed analytics when needed.",
      outcomes: ["40% increase in user engagement", "Reduced learning curve by 60%", "Improved data accessibility"],
      images: [
        "https://images.unsplash.com/photo-1551288049-bebda4e38f71?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkYXNoYm9hcmQlMjBhbmFseXRpY3N8ZW58MXx8fHwxNzY3ODgyMzU3fDA&ixlib=rb-4.1.0&q=80&w=1080",
        "https://images.unsplash.com/photo-1460925895917-afdab827c52f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkYXRhJTIwdmlzdWFsaXphdGlvbnxlbnwxfHx8fDE3Njc4ODIzNTd8MA&ixlib=rb-4.1.0&q=80&w=1080"
      ]
    },
    2: {
      timeline: "4 months",
      tools: ["Figma", "Framer", "Illustrator"],
      challenge: "Designing a mobile banking interface that users could trust while making complex financial operations feel simple and intuitive.",
      solution: "We focused on clear visual hierarchy, consistent iconography, and biometric authentication to build trust. Each transaction flow was reduced to essential steps with clear confirmation screens.",
      outcomes: ["95% user satisfaction rate", "50% faster transaction completion", "Enhanced security features"],
      images: [
        "https://images.unsplash.com/photo-1563986768609-322da13575f3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2JpbGUlMjBiYW5raW5nfGVufDF8fHx8MTc2Nzg2NjUyMnww&ixlib=rb-4.1.0&q=80&w=1080",
        "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaW5hbmNlJTIwYXBwfGVufDF8fHx8MTc2Nzg2NjUyMnww&ixlib=rb-4.1.0&q=80&w=1080"
      ]
    },
    3: {
      timeline: "5 months",
      tools: ["Figma", "Adobe XD", "InVision", "Miro"],
      challenge: "Redesigning a legacy B2B SaaS platform without disrupting existing user workflows while modernizing the entire experience.",
      solution: "We conducted extensive user research, created a comprehensive design system, and implemented a phased rollout strategy. The new design maintained familiar patterns while introducing modern UI elements.",
      outcomes: ["35% reduction in support tickets", "Increased user retention by 28%", "Positive feedback from 92% of users"],
      images: [
        "https://images.unsplash.com/photo-1557804506-669a67965ba0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzYWFzJTIwcGxhdGZvcm18ZW58MXx8fHwxNzY3ODU5MDEyfDA&ixlib=rb-4.1.0&q=80&w=1080",
        "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWFtJTIwY29sbGFib3JhdGlvbnxlbnwxfHx8fDE3Njc4NTkwMTJ8MA&ixlib=rb-4.1.0&q=80&w=1080"
      ]
    },
    4: {
      timeline: "2 months",
      tools: ["Figma", "Whimsical", "Sketch"],
      challenge: "Creating a wireframe collection that could serve multiple use cases while maintaining consistency and professional quality.",
      solution: "Developed a modular system with reusable components and templates. Each wireframe follows responsive design principles and includes annotations for developer handoff.",
      outcomes: ["Used by 500+ designers", "50% faster prototyping time", "Standardized design workflow"],
      images: [
        "https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3aXJlZnJhbWUlMjBkZXNpZ258ZW58MXx8fHwxNzY3ODkwOTQ5fDA&ixlib=rb-4.1.0&q=80&w=1080",
        "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm90b3R5cGUlMjBkZXNpZ258ZW58MXx8fHwxNzY3ODkwOTQ5fDA&ixlib=rb-4.1.0&q=80&w=1080"
      ]
    },
    5: {
      timeline: "6 months",
      tools: ["Figma", "Storybook", "Zeroheight"],
      challenge: "Building a comprehensive design system that could scale across multiple products while maintaining consistency and allowing flexibility for different use cases.",
      solution: "Created a token-based system with clear documentation, interactive components, and governance guidelines. Included accessibility standards and responsive patterns.",
      outcomes: ["Adopted across 15 products", "80% faster design-to-development time", "Improved design consistency"],
      images: [
        "https://images.unsplash.com/photo-1558655146-364adaf1fcc9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkZXNpZ24lMjBzeXN0ZW18ZW58MXx8fHwxNzY3OTM3NTk3fDA&ixlib=rb-4.1.0&q=80&w=1080",
        "https://images.unsplash.com/photo-1522071820081-009f0129c71c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb21wb25lbnRzJTIwZGVzaWdufGVufDF8fHx8MTc2NzkzNzU5N3ww&ixlib=rb-4.1.0&q=80&w=1080"
      ]
    },
    6: {
      timeline: "4 months",
      tools: ["Adobe Illustrator", "Adobe InDesign", "Figma"],
      challenge: "Developing comprehensive brand guidelines that could be understood and implemented consistently across different teams and mediums.",
      solution: "Created a visual-first guideline system with clear examples, do's and don'ts, and templates for common use cases. Included both print and digital specifications.",
      outcomes: ["100% brand consistency across channels", "Reduced brand review time by 70%", "Positive brand recognition increase"],
      images: [
        "https://images.unsplash.com/photo-1561070791-2526d30994b5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxicmFuZCUyMGlkZW50aXR5fGVufDF8fHx8MTc2Nzg5MDgxM3ww&ixlib=rb-4.1.0&q=80&w=1080",
        "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxicmFuZGluZyUyMGd1aWRlfGVufDF8fHx8MTc2Nzg5MDgxM3ww&ixlib=rb-4.1.0&q=80&w=1080"
      ]
    }
  };

  return details[id] || details[1];
};

export function ProjectDetail({ project, onClose, onLike, isLiked }: ProjectDetailProps) {
  const details = getProjectDetails(project.id);

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/50 backdrop-blur-sm">
      <div className="min-h-screen px-4 py-8">
        <div className="max-w-5xl mx-auto bg-white rounded-2xl shadow-2xl">
          {/* Header with close button */}
          <div className="sticky top-0 z-10 bg-white border-b border-gray-200 px-6 py-4 rounded-t-2xl flex items-center justify-between">
            <div className="flex items-center space-x-2 text-sm text-gray-600">
              <span className="bg-blue-50 text-blue-600 px-3 py-1 rounded-full">
                {project.category}
              </span>
            </div>
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-100 rounded-full transition-colors"
              aria-label="Close"
            >
              <X className="w-6 h-6 text-gray-600" />
            </button>
          </div>

          {/* Hero Image */}
          <div className="relative aspect-video bg-gray-100 overflow-hidden">
            <ImageWithFallback
              src={project.image}
              alt={project.title}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Content */}
          <div className="px-6 py-8 md:px-10 md:py-12">
            {/* Title and Designer */}
            <div className="mb-8">
              <h1 className="text-4xl mb-4 text-gray-900">{project.title}</h1>
              
              <div className="flex items-center justify-between flex-wrap gap-4">
                <div className="flex items-center space-x-2 text-gray-600">
                  <User className="w-5 h-5" />
                  <span className="text-lg">{project.designer}</span>
                </div>

                <div className="flex items-center space-x-6">
                  <div className="flex items-center space-x-2 text-gray-600">
                    <Eye className="w-5 h-5" />
                    <span>{project.views.toLocaleString()} views</span>
                  </div>
                  
                  <div className="flex items-center space-x-2 text-gray-600">
                    <Heart className="w-5 h-5" />
                    <span>{project.likes} likes</span>
                  </div>

                  <button
                    onClick={() => onLike(project.id)}
                    className={`flex items-center space-x-2 px-5 py-2.5 rounded-lg transition-all ${
                      isLiked
                        ? 'bg-red-50 text-red-600'
                        : 'bg-gray-100 text-gray-600 hover:bg-red-50 hover:text-red-600'
                    }`}
                  >
                    <Heart className={`w-5 h-5 ${isLiked ? 'fill-current' : ''}`} />
                    <span>{isLiked ? 'Liked' : 'Like'}</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Project Overview */}
            <div className="mb-10">
              <h2 className="text-2xl mb-4 text-gray-900">Project Overview</h2>
              <p className="text-gray-700 text-lg leading-relaxed">{project.description}</p>
            </div>

            {/* Project Details Grid */}
            <div className="grid md:grid-cols-2 gap-6 mb-10">
              {/* Timeline */}
              <div className="bg-gray-50 rounded-xl p-6">
                <div className="flex items-center space-x-3 mb-3">
                  <Calendar className="w-6 h-6 text-blue-600" />
                  <h3 className="text-xl text-gray-900">Timeline</h3>
                </div>
                <p className="text-gray-700">{details.timeline}</p>
              </div>

              {/* Tools Used */}
              <div className="bg-gray-50 rounded-xl p-6">
                <div className="flex items-center space-x-3 mb-3">
                  <Layers className="w-6 h-6 text-blue-600" />
                  <h3 className="text-xl text-gray-900">Tools Used</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {details.tools.map((tool: string, index: number) => (
                    <span key={index} className="bg-white px-3 py-1 rounded-lg text-sm text-gray-700 border border-gray-200">
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Challenge */}
            <div className="mb-10">
              <div className="flex items-center space-x-3 mb-4">
                <Target className="w-6 h-6 text-red-600" />
                <h2 className="text-2xl text-gray-900">Challenge</h2>
              </div>
              <p className="text-gray-700 text-lg leading-relaxed">{details.challenge}</p>
            </div>

            {/* Solution */}
            <div className="mb-10">
              <div className="flex items-center space-x-3 mb-4">
                <Lightbulb className="w-6 h-6 text-yellow-600" />
                <h2 className="text-2xl text-gray-900">Solution</h2>
              </div>
              <p className="text-gray-700 text-lg leading-relaxed">{details.solution}</p>
            </div>

            {/* Additional Images */}
            <div className="mb-10">
              <h2 className="text-2xl mb-6 text-gray-900">Project Gallery</h2>
              <div className="grid md:grid-cols-2 gap-6">
                {details.images.map((image: string, index: number) => (
                  <div key={index} className="aspect-video bg-gray-100 rounded-xl overflow-hidden">
                    <ImageWithFallback
                      src={image}
                      alt={`${project.title} - Image ${index + 1}`}
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Outcomes */}
            <div>
              <div className="flex items-center space-x-3 mb-4">
                <CheckCircle className="w-6 h-6 text-green-600" />
                <h2 className="text-2xl text-gray-900">Key Outcomes</h2>
              </div>
              <ul className="space-y-3">
                {details.outcomes.map((outcome: string, index: number) => (
                  <li key={index} className="flex items-start space-x-3">
                    <CheckCircle className="w-5 h-5 text-green-600 mt-1 flex-shrink-0" />
                    <span className="text-gray-700 text-lg">{outcome}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
