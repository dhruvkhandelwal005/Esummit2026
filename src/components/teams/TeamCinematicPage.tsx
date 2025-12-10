import { React, useRef, useState, useEffect } from "react";
import { motion, useInView, AnimatePresence } from "motion/react";
import { CoreTeamSection } from "./sections/CoreTeamSection";
import { ChapterSection } from "./sections/ChapterSection";
import { useScrollTrigger } from "./utils/scrollTrigger";
import { ImageWithFallback } from '../figma/ImageWithFallback';
import Navbar from "../Navbar";
import Footer from "../Footer";
import "./styles/teams.css";

// Japanese art style background
const teamBgImage = 'https://images.unsplash.com/photo-1714334544511-ab731df0ff74?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxqYXBhbmVzZSUyMG1vdW50YWluJTIwbGFuZHNjYXBlJTIwYXJ0fGVufDF8fHx8MTc2NDk5Nzc4OXww&ixlib=rb-4.1.0&q=80&w=1080';

// Japanese-themed Loader for Team
function TeamLoader({ onComplete }: { onComplete: () => void }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onComplete();
    }, 1500);
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden"
      style={{
        background:
          "linear-gradient(135deg, #0a0a0a 0%, #1a1614 50%, #0f0c0a 100%)",
      }}
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8 }}
    >
      {/* Beautiful Japanese Background Image */}
      <motion.div
        className="absolute inset-0"
        initial={{ opacity: 0, scale: 1.1 }}
        animate={{ opacity: 0.25, scale: 1 }}
        transition={{ duration: 1 }}
      >
        <ImageWithFallback
          src={teamBgImage}
          alt="Japanese Mountain Art"
          className="w-full h-full object-cover"
          style={{ objectPosition: "center" }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(135deg, rgba(10,10,10,0.85) 0%, rgba(26,22,20,0.8) 50%, rgba(15,12,10,0.85) 100%)",
          }}
        />
      </motion.div>

      {/* Soft Center Glow */}
      <motion.div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at center, rgba(251,191,36,0.12) 0%, transparent 70%)",
        }}
        animate={{
          opacity: [0.5, 0.8, 0.5],
        }}
        transition={{ duration: 4, repeat: Infinity }}
      />

      {/* Main content */}
      <div className="relative z-10 text-center px-4">
        {/* Traditional seal animation */}
        <motion.div
          className="mb-8 inline-block"
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ duration: 0.8, ease: [0.34, 1.56, 0.64, 1] }}
        >
          <div
            className="w-32 h-32 rounded-2xl flex items-center justify-center relative overflow-hidden"
            style={{
              background:
                "linear-gradient(135deg, rgba(251,191,36,0.85) 0%, rgba(217,119,6,0.9) 100%)",
              border: "3px solid rgba(251,191,36,0.8)",
              boxShadow:
                "0 0 50px rgba(251,191,36,0.4), inset 0 0 30px rgba(255,255,255,0.08)",
            }}
          >
            {/* Animated glow */}
            <motion.div
              className="absolute inset-0"
              style={{
                background:
                  "radial-gradient(circle, rgba(255,255,255,0.2) 0%, transparent 70%)",
              }}
              animate={{
                scale: [1, 1.5, 1],
                opacity: [0.4, 0, 0.4],
              }}
              transition={{ duration: 3, repeat: Infinity }}
            />

            {/* Japanese characters */}
            <div className="relative z-10">
              <motion.div
                className="text-white text-center"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3, duration: 0.6 }}
              >
                <div className="text-4xl tracking-wider">峠谷</div>
                <div className="text-sm mt-2 tracking-widest opacity-90">
                  E-SUMMIT
                </div>
              </motion.div>
            </div>
          </div>
        </motion.div>

        {/* Loading text */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.6 }}
        >
          <motion.h2
            className="text-white mb-3"
            style={{
              fontSize: "clamp(1.5rem, 4vw, 2.5rem)",
              fontWeight: 300,
              letterSpacing: "0.2em",
              textShadow: "0 0 30px rgba(251,191,36,0.3)",
            }}
          >
            OUR TEAM
          </motion.h2>

          <motion.p
            className="text-amber-300/60 tracking-widest"
            style={{ fontSize: "0.9rem" }}
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 1, 0] }}
            transition={{ delay: 0.8, duration: 2, repeat: Infinity }}
          >
            チーム • Loading...
          </motion.p>
        </motion.div>

        {/* Animated line */}
        <motion.div
          className="mt-8 mx-auto bg-gradient-to-r from-transparent via-amber-500/60 to-transparent"
          style={{ height: "2px", width: "200px" }}
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ delay: 0.8, duration: 1 }}
        />
      </div>
    </motion.div>
  );
}

export default function TeamCinematicPage({
  onNavigateToHome,
  onNavigateToAbout,
  onNavigateToSponsors,
  onNavigateToContact,
}: {
  onNavigateToHome?: () => void;
  onNavigateToAbout?: () => void;
  onNavigateToSponsors?: () => void;
  onNavigateToContact?: () => void;
}) {
  useScrollTrigger();

  const [loading, setLoading] = useState(true);
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: false });

  const handleLoadingComplete = () => {
    setLoading(false);
  };

  return (
    <div className="team-cinematic-page">
      <AnimatePresence mode="wait">
        {loading && <TeamLoader onComplete={handleLoadingComplete} />}
      </AnimatePresence>

      {!loading && (
        <>
          <Navbar onNavigateToHome={onNavigateToHome} onNavigateToAbout={onNavigateToAbout} onNavigateToSponsors={onNavigateToSponsors} onNavigateToContact={onNavigateToContact} />

          {/* Chapter A - E-Cell Core (Hero) */}
          <CoreTeamSection />

          {/* Chapter B - Tech & Backbone */}
          <ChapterSection
            chapterId="chapter_b"
            title="Tech & Backbone"
            subtitle="Digital Infrastructure"
            kanji="網"
            texture="/textures/web_app.jpg"
            domainIds={["web_app", "stage_technical"]}
          />

          {/* Chapter C - Strategic Frontline */}
          <ChapterSection
            chapterId="chapter_c"
            title="Strategic Frontline"
            subtitle="Operations & Outreach"
            kanji="外"
            texture="/textures/eoc.jpg"
            domainIds={[
              "eoc",
              "corporate",
              "logistics",
              "hospitality",
              "marketing",
              "public_relations",
            ]}
          />

          {/* Chapter D - Creative Core */}
          <ChapterSection
            chapterId="chapter_d"
            title="Creative Core"
            subtitle="Design & Content"
            kanji="創"
            texture="/textures/photography.jpg"
            domainIds={[
              "multimedia",
              "decor",
              "design",
              "content_anchoring",
              "digital_outreach",
            ]}
          />

          <Footer />
        </>
      )}
    </div>
  );
}
