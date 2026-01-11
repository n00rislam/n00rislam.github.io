import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { AcademicProjects } from "./components/AcademicProjects";
import { MarketingWork } from "./components/MarketingWork";
import { VolunteerExperience } from "./components/VolunteerExperience";
import { Footer } from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#412653] via-[#3F567F] to-[#412653]">
      <Header />
      <main>
        <Hero />
        <AcademicProjects />
        <MarketingWork />
        <VolunteerExperience />
      </main>
      <Footer />
    </div>
  );
}