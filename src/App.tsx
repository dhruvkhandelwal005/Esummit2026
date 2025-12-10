import { useState } from "react";
import JapaneseGameIntro from "./components/JapaneseGameIntro";
import HomePage from "./components/HomePage";
import AboutPage from "./components/AboutPage";
import SponsorsSection from "./components/SponsorsSection";
import TeamCinematicPage from "./components/teams/TeamCinematicPage";
import Contact from "./components/Contact";

type AppState =
  | "game-intro"
  | "homepage"
  | "about"
  | "sponsors"
  | "team"
  | "contact";

export default function App() {
  const [appState, setAppState] = useState<AppState>("game-intro");

  const handleIntroComplete = () => {
    setAppState("homepage");
  };

  const skipToHomepage = () => {
    setAppState("homepage");
  };

  // Function to navigate to About page
  const navigateToAbout = () => {
    setAppState("about");
  };

  // Function to navigate to Home page
  const navigateToHome = () => {
    setAppState("homepage");
  };

  // Function to navigate to Sponsors page
  const navigateToSponsors = () => {
    setAppState("sponsors");
  };

  // Function to navigate to Team page
  const navigateToTeam = () => {
    setAppState("team");
  };

  // Function to navigate to Contact page
  const navigateToContact = () => {
    setAppState("contact");
  };

  return (
    <div className="min-h-screen w-full overflow-x-hidden relative">
      {/* Japanese Game Opening Animation */}
      {appState === "game-intro" && (
        <div className="fixed inset-0 z-50">
          <JapaneseGameIntro onComplete={handleIntroComplete} />
        </div>
      )}

      {/* Normal pages – no absolute, no weird scroll containers */}
      {appState === "homepage" && (
        <HomePage
          onNavigateToAbout={navigateToAbout}
          onNavigateToSponsors={navigateToSponsors}
          onNavigateToTeam={navigateToTeam}
          onNavigateToContact={navigateToContact}
        />
      )}

      {appState === "about" && (
        <AboutPage
          onNavigateToHome={navigateToHome}
          onNavigateToSponsors={navigateToSponsors}
          onNavigateToTeam={navigateToTeam}
          onNavigateToContact={navigateToContact}
        />
      )}

      {appState === "sponsors" && (
        <SponsorsSection
          onNavigateToHome={navigateToHome}
          onNavigateToAbout={navigateToAbout}
          onNavigateToTeam={navigateToTeam}
          onNavigateToContact={navigateToContact}
        />
      )}

      {appState === "team" && (
        <TeamCinematicPage
          onNavigateToHome={navigateToHome}
          onNavigateToAbout={navigateToAbout}
          onNavigateToSponsors={navigateToSponsors}
          onNavigateToContact={navigateToContact}
        />
      )}

      {appState === "contact" && (
        <Contact
          onNavigateToHome={navigateToHome}
          onNavigateToAbout={navigateToAbout}
          onNavigateToSponsors={navigateToSponsors}
          onNavigateToTeam={navigateToTeam}
        />
      )}
    </div>
  );
}
