import { Instagram, ExternalLink } from "lucide-react";
import urogPoster1 from "figma:asset/48ed4af3e3ffd2c267e3f6a8e469ea39d133d7da.png";
import urogPoster2 from "figma:asset/b1c7aaa357fd08925785a3614cb784fc72a6a86f.png";

const campaigns = [
  {
    id: 1,
    title: "UROG - Marketing Head",
    role: "Marketing Head",
    organization: "Undergraduate Research Office Giki (UROG)",
    description: "Leading marketing initiatives for UROG, creating engaging visual content and social media campaigns to promote research opportunities and events. Designed professional posters and promotional materials using Canva to increase student engagement and participation in research programs.",
    posters: [
      {
        image: urogPoster1,
        title: "Core Team Induction Campaign",
        instagramLink: "https://www.instagram.com/p/DRNUu4FE-VS/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==",
      },
      {
        image: urogPoster2,
        title: "MITACS Info Session",
        instagramLink: "https://www.instagram.com/p/DRNUu4FE-VS/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==",
      },
    ],
  },
];

export function MarketingWork() {
  return (
    <section id="marketing" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold text-white mb-4">
            Marketing Work
          </h2>
          <p className="text-xl text-gray-200 max-w-2xl mx-auto">
            Creating impactful campaigns that drive engagement and results
          </p>
        </div>

        <div className="space-y-16">
          {campaigns.map((campaign) => (
            <div key={campaign.id}>
              <div className="bg-[#412653]/30 backdrop-blur-xl border border-[#D174D2]/20 rounded-3xl p-8 mb-8 shadow-2xl">
                <div className="flex items-center gap-3 mb-4">
                  <h3 className="text-3xl font-bold text-white">
                    {campaign.title}
                  </h3>
                  <span className="bg-gradient-to-r from-[#E0563F] to-[#D174D2] text-white text-sm px-5 py-2 rounded-full shadow-lg">
                    {campaign.role}
                  </span>
                </div>
                <p className="text-xl text-[#D174D2] mb-4">
                  {campaign.organization}
                </p>
                <p className="text-gray-100 text-lg max-w-4xl">
                  {campaign.description}
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-8">
                {campaign.posters.map((poster, index) => (
                  <div
                    key={index}
                    className="group bg-[#412653]/30 backdrop-blur-xl rounded-3xl overflow-hidden shadow-2xl hover:shadow-[#E0563F]/20 transition-all hover:-translate-y-2 border border-[#D174D2]/20"
                  >
                    <div className="relative overflow-hidden">
                      <img
                        src={poster.image}
                        alt={poster.title}
                        className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#412653]/90 via-[#412653]/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                      <div className="absolute bottom-0 left-0 right-0 p-6 transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                        <h4 className="text-white font-bold text-xl mb-3">
                          {poster.title}
                        </h4>
                        <div className="flex gap-3">
                          <a
                            href={poster.instagramLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-2 bg-gradient-to-r from-[#E0563F] to-[#D174D2] text-white px-5 py-2 rounded-full hover:from-[#D174D2] hover:to-[#E0563F] transition-all text-sm font-medium shadow-lg"
                          >
                            <Instagram size={16} />
                            <span>View on Instagram</span>
                          </a>
                        </div>
                      </div>
                    </div>
                    <div className="p-6">
                      <h4 className="font-bold text-white mb-2">
                        {poster.title}
                      </h4>
                      <a
                        href={poster.instagramLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-[#D174D2] hover:text-[#E0563F] transition-colors text-sm"
                      >
                        <Instagram size={16} />
                        <span>View Post</span>
                        <ExternalLink size={12} />
                      </a>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-12 bg-gradient-to-r from-[#3F567F] to-[#412653] rounded-3xl p-8 md:p-12 text-white shadow-2xl border border-[#D174D2]/30">
                <div className="grid md:grid-cols-3 gap-8 text-center">
                  <div className="bg-[#412653]/40 backdrop-blur-sm rounded-2xl p-6 border border-[#D174D2]/20">
                    <p className="text-5xl font-bold mb-2">50+</p>
                    <p className="text-gray-200">Designs Created</p>
                  </div>
                  <div className="bg-[#412653]/40 backdrop-blur-sm rounded-2xl p-6 border border-[#D174D2]/20">
                    <p className="text-5xl font-bold mb-2">5K+</p>
                    <p className="text-gray-200">Social Media Reach</p>
                  </div>
                  <div className="bg-[#412653]/40 backdrop-blur-sm rounded-2xl p-6 border border-[#D174D2]/20">
                    <p className="text-5xl font-bold mb-2">10+</p>
                    <p className="text-gray-200">Campaigns Launched</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
