import { Github, Linkedin, Mail } from "lucide-react";
import profileImage from "figma:asset/0b7b77b836b22d8806aa678c82874de64332eb72.png";

export function Hero() {
  return (
    <section id="about" className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <div className="bg-[#412653]/30 backdrop-blur-xl rounded-3xl p-8 shadow-2xl border border-[#D174D2]/20">
              <h1 className="text-5xl font-bold text-white mb-4">
                Hello, I'm <span className="text-[#D174D2]">Noor ul ain</span>
              </h1>
              <p className="text-xl text-gray-100 mb-6">
                A passionate student showcasing academic excellence, marketing expertise, and community engagement.
              </p>
              <p className="text-gray-200 mb-8">
                I'm dedicated to creating impactful projects that bridge technology, business, and social responsibility. 
                My work spans from innovative academic research to dynamic marketing campaigns and meaningful community initiatives.
              </p>
              <div className="flex gap-4 mb-8">
                <a
                  href="#contact"
                  className="bg-[#E0563F] text-white px-8 py-3 rounded-full hover:bg-[#D174D2] transition-all shadow-lg hover:shadow-[#E0563F]/50"
                >
                  Get In Touch
                </a>
                <a
                  href="#academic"
                  className="bg-[#412653]/50 backdrop-blur-sm border border-[#D174D2]/30 text-white px-8 py-3 rounded-full hover:bg-[#3F567F]/50 transition-all"
                >
                  View Work
                </a>
              </div>
              <div className="flex gap-4">
                <a
                  href="https://github.com/n00rislam"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 bg-[#3F567F]/50 backdrop-blur-sm border border-[#D174D2]/30 text-gray-100 rounded-2xl hover:bg-[#E0563F]/50 hover:text-white transition-all"
                >
                  <Github size={20} />
                </a>
                <a
                  href="https://www.linkedin.com/in/noor-ul-ain19/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 bg-[#3F567F]/50 backdrop-blur-sm border border-[#D174D2]/30 text-gray-100 rounded-2xl hover:bg-[#E0563F]/50 hover:text-white transition-all"
                >
                  <Linkedin size={20} />
                </a>
                <a
                  href="mailto:noorulain.islam1@gmail.com"
                  className="p-3 bg-[#3F567F]/50 backdrop-blur-sm border border-[#D174D2]/30 text-gray-100 rounded-2xl hover:bg-[#E0563F]/50 hover:text-white transition-all"
                >
                  <Mail size={20} />
                </a>
              </div>
            </div>
          </div>
          <div className="relative">
            <div className="relative">
              <div className="aspect-square rounded-3xl overflow-hidden shadow-2xl border-4 border-[#D174D2]/20">
                <img
                  src={profileImage}
                  alt="Noor ul ain"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 bg-gradient-to-br from-[#E0563F] to-[#3F567F] text-white p-8 rounded-3xl shadow-2xl border border-[#D174D2]/30">
                <p className="text-4xl font-bold">3+</p>
                <p className="text-sm text-gray-100">Years Experience</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
