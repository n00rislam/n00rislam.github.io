import { Briefcase, Calendar } from "lucide-react";

const experiences = [
  {
    id: 1,
    role: "VP Operations",
    organization: "Nexus GIKI",
    duration: "May 2025 — Present",
    achievements: [
      "Co-founded and led Nexus GIKI, a pioneering technical society, demonstrating initiative, vision, and high-level organizational leadership.",
      "Facilitated technical skills development and awareness by organizing hands-on workshops and bootcamps in collaboration with industry leaders (e.g., AWS, FIA), managing all planning and execution.",
      "Directed the society's marketing and outreach, significantly enhancing engagement and building an inclusive community around technical education."
    ]
  },
  {
    id: 2,
    role: "Director Publications",
    organization: "Project Topi – Welfare Society, GIKI",
    duration: "May 2025 — Present",
    achievements: [
      "Coordinated a large-scale service-learning project (blood donation drive) in partnership with the Pakistan Red Crescent, demonstrating exceptional logistics and operations management (collecting 330+ blood bags).",
      "Led and executed community-focused projects (planting over 100 trees), fostering awareness of environmental sustainability."
    ]
  },
  {
    id: 3,
    role: "Marketing Head",
    organization: "Google Developer Group on Campus (GDG)",
    duration: "Jan 2024 — Present",
    achievements: [
      "Led and facilitated high-engagement activities including hackathons and ideathons, fostering innovation and team building among participants.",
      "Managed and mentored a team of 13 members, coordinating all promotional and outreach activities for a large, diverse campus organization.",
      "Utilized media arts and design skills to create engaging social media content, enhancing group engagement and project visibility."
    ]
  },
  {
    id: 4,
    role: "Team Member – OGT, Finance, and MXP Teams",
    organization: "AIESEC GIKI, Topi, Pakistan",
    duration: "Jan 2022 — March 2024",
    achievements: [
      "Supported cross-cultural exchange programs for international participants, managing detailed logistics and application processes to ensure seamless global experiences.",
      "Provided personalized guidance and support to participants navigating new environments and cultural contexts during their programs, enhancing overall satisfaction and program efficacy."
    ]
  },
  {
    id: 5,
    role: "Assistant Girls Guide Leader",
    organization: "Pakistan Girls Guide Association, Pakistan",
    duration: "2021 – 2022",
    achievements: [
      "Mentored and supervised a cohort of 40+ youth, fostering leadership, strong communication, and teamwork skills.",
      "Designed and facilitated year-long workshops and community service projects, actively promoting personal growth and social responsibility."
    ]
  },
  {
    id: 6,
    role: "Learning Facilitator",
    organization: "AKDN ITREB",
    duration: "2018 - 2022",
    achievements: [
      "Developed and implemented engaging educational content for learning programs in collaboration with subject matter experts, guaranteeing high-quality educational experiences.",
      "Organized and facilitated high-impact workshops and seminars, managing all logistics and coordinating speakers to ensure smooth program execution."
    ]
  }
];

export function VolunteerExperience() {
  return (
    <section id="volunteer" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold text-white mb-4">
            Volunteer Experience
          </h2>
          <p className="text-xl text-gray-200 max-w-2xl mx-auto">
            Making a difference through leadership, community engagement, and service
          </p>
        </div>

        <div className="space-y-6">
          {experiences.map((experience) => (
            <div
              key={experience.id}
              className="group bg-[#412653]/30 backdrop-blur-xl border border-[#D174D2]/20 rounded-3xl p-8 shadow-2xl hover:shadow-[#E0563F]/20 transition-all hover:-translate-y-1"
            >
              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-6">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="p-2 bg-[#E0563F]/50 backdrop-blur-sm rounded-xl border border-[#D174D2]/30">
                      <Briefcase size={20} className="text-gray-100" />
                    </div>
                    <h3 className="text-2xl font-bold text-white">
                      {experience.role}
                    </h3>
                  </div>
                  <p className="text-lg text-[#D174D2] mb-2">
                    {experience.organization}
                  </p>
                </div>
                <div className="flex items-center gap-2 bg-[#3F567F]/40 backdrop-blur-sm text-gray-100 px-5 py-2 rounded-full border border-[#D174D2]/30 whitespace-nowrap h-fit">
                  <Calendar size={16} />
                  <span className="text-sm">{experience.duration}</span>
                </div>
              </div>

              <ul className="space-y-3">
                {experience.achievements.map((achievement, index) => (
                  <li key={index} className="flex gap-3 text-gray-200">
                    <span className="text-[#E0563F] mt-1.5 flex-shrink-0">•</span>
                    <span className="text-base leading-relaxed">{achievement}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-16 bg-gradient-to-r from-[#3F567F] to-[#412653] rounded-3xl p-8 md:p-12 text-white shadow-2xl border border-[#D174D2]/30">
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div className="bg-[#412653]/40 backdrop-blur-sm rounded-2xl p-6 border border-[#D174D2]/20">
              <p className="text-5xl font-bold mb-2">6+</p>
              <p className="text-gray-200">Leadership Roles</p>
            </div>
            <div className="bg-[#412653]/40 backdrop-blur-sm rounded-2xl p-6 border border-[#D174D2]/20">
              <p className="text-5xl font-bold mb-2">330+</p>
              <p className="text-gray-200">Blood Bags Collected</p>
            </div>
            <div className="bg-[#412653]/40 backdrop-blur-sm rounded-2xl p-6 border border-[#D174D2]/20">
              <p className="text-5xl font-bold mb-2">4+</p>
              <p className="text-gray-200">Years of Service</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
