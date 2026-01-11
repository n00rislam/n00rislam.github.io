import { Github, Linkedin, Mail, Twitter } from "lucide-react";

export function Footer() {
  return (
    <footer id="contact" className="py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="bg-[#412653]/30 backdrop-blur-xl border border-[#D174D2]/20 rounded-3xl p-12 shadow-2xl">
          <div className="grid md:grid-cols-3 gap-12 mb-12">
            <div>
              <h3 className="text-3xl font-bold mb-4 text-white">Get In Touch</h3>
              <p className="text-gray-200 mb-6">
                I'm always open to discussing new projects, creative ideas, or opportunities to be part of your vision.
              </p>
              <div className="flex gap-4">
                <a
                  href="https://github.com/n00rislam"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 bg-[#3F567F]/50 backdrop-blur-sm rounded-2xl hover:bg-[#E0563F]/50 transition-all text-gray-100 hover:text-white border border-[#D174D2]/30"
                >
                  <Github size={20} />
                </a>
                <a
                  href="https://www.linkedin.com/in/noor-ul-ain19/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 bg-[#3F567F]/50 backdrop-blur-sm rounded-2xl hover:bg-[#E0563F]/50 transition-all text-gray-100 hover:text-white border border-[#D174D2]/30"
                >
                  <Linkedin size={20} />
                </a>
                <a
                  href="https://twitter.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 bg-[#3F567F]/50 backdrop-blur-sm rounded-2xl hover:bg-[#E0563F]/50 transition-all text-gray-100 hover:text-white border border-[#D174D2]/30"
                >
                  <Twitter size={20} />
                </a>
                <a
                  href="mailto:noorulain.islam1@gmail.com"
                  className="p-3 bg-[#3F567F]/50 backdrop-blur-sm rounded-2xl hover:bg-[#E0563F]/50 transition-all text-gray-100 hover:text-white border border-[#D174D2]/30"
                >
                  <Mail size={20} />
                </a>
              </div>
            </div>

            <div>
              <h3 className="text-xl font-bold mb-4 text-white">Quick Links</h3>
              <ul className="space-y-3">
                <li>
                  <a href="#about" className="text-gray-200 hover:text-white transition-colors">
                    About
                  </a>
                </li>
                <li>
                  <a href="#academic" className="text-gray-200 hover:text-white transition-colors">
                    Academic Projects
                  </a>
                </li>
                <li>
                  <a href="#marketing" className="text-gray-200 hover:text-white transition-colors">
                    Marketing Work
                  </a>
                </li>
                <li>
                  <a href="#volunteer" className="text-gray-200 hover:text-white transition-colors">
                    Volunteer Experience
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-xl font-bold mb-4 text-white">Contact Information</h3>
              <ul className="space-y-3 text-gray-200">
                <li className="flex items-center gap-2">
                  <Mail size={16} />
                  <span>noorulain.islam1@gmail.com</span>
                </li>
                <li>
                  <span>Available for freelance work and collaboration</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-[#D174D2]/20 pt-8 text-center text-gray-200">
            <p>&copy; 2026 Noor ul ain. All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
