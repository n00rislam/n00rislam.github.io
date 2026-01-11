import { Github, ExternalLink } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

const projects = [
  {
    id: 1,
    title: "DocuDino",
    description: "AI-powered identity & document verification system utilizing advanced machine learning algorithms for secure authentication and fraud detection.",
    image: "https://images.unsplash.com/photo-1666875753105-c63a6f3bdc86?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkYXRhJTIwYW5hbHlzaXMlMjBncmFwaHxlbnwxfHx8fDE3Njc5MDEyNjR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "AI/ML",
    technologies: ["Python", "TensorFlow", "OpenCV", "Flask", "MongoDB"],
    githubLink: "https://github.com/n00rislam",
  },
  {
    id: 2,
    title: "Explainable AI for Malware Detection",
    description: "An advanced framework for detecting malware in encrypted network traffic using explainable AI techniques, providing transparency in security decisions.",
    image: "https://images.unsplash.com/photo-1709715357549-f2d587846ee1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYXJrZXRpbmclMjBzdHJhdGVneSUyMHRlYW18ZW58MXx8fHwxNzY3ODU3NzE4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "Research",
    technologies: ["Python", "Machine Learning", "Network Security", "SHAP", "PyTorch"],
    githubLink: "",
  },
  {
    id: 3,
    title: "Decentralized Identity Management System – DIMS Using Blockchain",
    description: "Built a blockchain-based decentralized identity system for secure SIM registration. Implemented DIDs, verifiable credentials, and smart contracts for privacy-preserving verification and SIM limit enforcement. Integrated biometric verification, MFA, and immutable ledger records to prevent fraud and ensure auditability.",
    image: "https://images.unsplash.com/photo-1594027554094-99c00129af63?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhY2FkZW1pYyUyMHVuaXZlcnNpdHklMjBzdHVkeXxlbnwxfHx8fDE3Njc5MDEyNjN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "Blockchain",
    technologies: ["Blockchain", "Smart Contracts", "DIDs", "Biometric Auth", "Solidity"],
    githubLink: "https://github.com/ayeshakashif-ak/Decentralized-Sim-Registration-System-Using-Blockchain-Technology.git",
  },
];

export function AcademicProjects() {
  return (
    <section id="academic" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold text-white mb-4">
            Academic Projects
          </h2>
          <p className="text-xl text-gray-200 max-w-2xl mx-auto">
            Innovative research and development in AI, blockchain, and security
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <div
              key={project.id}
              className="group bg-[#412653]/30 backdrop-blur-xl border border-[#D174D2]/20 rounded-3xl overflow-hidden shadow-2xl hover:shadow-[#E0563F]/20 transition-all hover:-translate-y-2"
            >
              <div className="relative h-48 overflow-hidden">
                <ImageWithFallback
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#412653]/80 to-transparent" />
                <div className="absolute top-4 right-4 bg-[#E0563F]/90 backdrop-blur-sm text-white text-xs px-4 py-2 rounded-full border border-[#D174D2]/30">
                  {project.category}
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-white mb-3">
                  {project.title}
                </h3>
                <p className="text-gray-200 mb-4 text-sm line-clamp-3">{project.description}</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="bg-[#3F567F]/40 backdrop-blur-sm text-gray-100 text-xs px-3 py-1 rounded-full border border-[#D174D2]/30"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="flex gap-3">
                  {project.githubLink && (
                    <a
                      href={project.githubLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 bg-[#E0563F]/50 backdrop-blur-sm text-white px-4 py-2 rounded-full hover:bg-[#E0563F] transition-all text-sm border border-[#D174D2]/30"
                    >
                      <Github size={16} />
                      <span>Code</span>
                    </a>
                  )}
                  {!project.githubLink && (
                    <button className="flex items-center gap-2 bg-[#3F567F]/40 backdrop-blur-sm text-gray-300 px-4 py-2 rounded-full text-sm border border-[#D174D2]/30">
                      <Github size={16} />
                      <span>Code</span>
                    </button>
                  )}
                  <button className="flex items-center gap-2 bg-[#E0563F]/50 backdrop-blur-sm text-white px-4 py-2 rounded-full hover:bg-[#E0563F] transition-all text-sm border border-[#D174D2]/30">
                    <ExternalLink size={16} />
                    <span>Demo</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
