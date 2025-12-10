import { motion, useInView, AnimatePresence } from 'motion/react';
import { useRef, useState, useEffect } from 'react';
import Navbar from './Navbar';
import Footer from './Footer';
import { Sparkles, Users, Award, Lightbulb } from 'lucide-react';
import TimelineSection from './TimelineSection';

// Japanese-themed Loader
function AboutLoader({ onComplete }: { onComplete: () => void }) {
  const ref = useRef(null);
  const isInView = useInView(ref);

  useEffect(() => {
    const timer = setTimeout(() => {
      onComplete();
    }, 1500);
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <motion.div
      ref={ref}
      className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden"
      style={{
        background: 'linear-gradient(135deg, #0a0a0a 0%, #1a1614 50%, #0f0c0a 100%)',
      }}
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8 }}
    >
      {/* Beautiful Japanese Background Image */}
      <motion.div 
        className="absolute inset-0"
        initial={{ opacity: 0, scale: 1.1 }}
        animate={{ opacity: 0.3, scale: 1 }}
        transition={{ duration: 1 }}
      >
        <img 
          src="https://images.unsplash.com/photo-1528164344705-47542687000d?q=80&w=2069&auto=format&fit=crop"
          alt="Japanese Temple"
          className="w-full h-full object-cover"
          style={{ objectPosition: 'center' }}
        />
        <div 
          className="absolute inset-0"
          style={{
            background: 'linear-gradient(135deg, rgba(10,10,10,0.85) 0%, rgba(26,22,20,0.8) 50%, rgba(15,12,10,0.85) 100%)',
          }}
        />
      </motion.div>

      {/* Soft Center Glow */}
      <motion.div
        className="absolute inset-0"
        style={{
          background: 'radial-gradient(circle at center, rgba(139,92,79,0.12) 0%, transparent 70%)',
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
              background: 'linear-gradient(135deg, rgba(139,92,79,0.85) 0%, rgba(120,75,60,0.9) 100%)',
              border: '3px solid rgba(160,120,100,0.8)',
              boxShadow: '0 0 50px rgba(139,92,79,0.4), inset 0 0 30px rgba(255,255,255,0.08)',
            }}
          >
            {/* Animated glow */}
            <motion.div
              className="absolute inset-0"
              style={{
                background: 'radial-gradient(circle, rgba(255,255,255,0.2) 0%, transparent 70%)',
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
                <div className="text-4xl tracking-wider">About</div>
                <div className="text-sm mt-2 tracking-widest opacity-90">E-SUMMIT</div>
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
              fontSize: 'clamp(1.5rem, 4vw, 2.5rem)',
              fontWeight: 300,
              letterSpacing: '0.2em',
              textShadow: '0 0 30px rgba(139,92,79,0.3)',
            }}
          >
            ABOUT E-SUMMIT 2026
          </motion.h2>
          
          <motion.p
            className="text-stone-300/60 tracking-widest"
            style={{ fontSize: '0.9rem' }}
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 1, 0] }}
            transition={{ delay: 0.8, duration: 2, repeat: Infinity }}
          >
            アバウト • Loading...
          </motion.p>
        </motion.div>

        {/* Animated line */}
        <motion.div
          className="mt-8 h-0.5 mx-auto"
          style={{
            background: 'linear-gradient(90deg, transparent, rgba(160,120,100,0.6), transparent)',
          }}
          initial={{ width: 0 }}
          animate={{ width: '200px' }}
          transition={{ delay: 0.7, duration: 1, ease: "easeInOut" }}
        />
      </div>

      {/* Corner decorations */}
      <motion.div
        className="absolute top-8 left-8 w-16 h-16"
        initial={{ opacity: 0, rotate: -90 }}
        animate={{ opacity: 0.3, rotate: 0 }}
        transition={{ delay: 0.3, duration: 0.8 }}
      >
        <svg viewBox="0 0 100 100">
          <circle cx="50" cy="50" r="40" fill="none" stroke="#a07864" strokeWidth="0.5"/>
          <circle cx="50" cy="50" r="30" fill="none" stroke="#8b5c4f" strokeWidth="0.5"/>
        </svg>
      </motion.div>

      <motion.div
        className="absolute bottom-8 right-8 w-16 h-16"
        initial={{ opacity: 0, rotate: 90 }}
        animate={{ opacity: 0.3, rotate: 0 }}
        transition={{ delay: 0.3, duration: 0.8 }}
      >
        <svg viewBox="0 0 100 100">
          <circle cx="50" cy="50" r="40" fill="none" stroke="#8b5c4f" strokeWidth="0.5"/>
          <circle cx="50" cy="50" r="30" fill="none" stroke="#a07864" strokeWidth="0.5"/>
        </svg>
      </motion.div>
    </motion.div>
  );
}

export default function AboutPage({ onNavigateToHome, onNavigateToSponsors, onNavigateToTeam, onNavigateToContact }: { onNavigateToHome?: () => void; onNavigateToSponsors?: () => void; onNavigateToTeam?: () => void; onNavigateToContact?: () => void }) {
	const [loading, setLoading] = useState(true);
	const [hasLoaded, setHasLoaded] = useState(false);

	useEffect(() => {
		// Reset loading state when component mounts
		if (!hasLoaded) {
			setLoading(true);
		}
	}, [hasLoaded]);

	// Inject Google Fonts (Bungee Inline, RocknRoll One, Zen Dots, Monoton)
	useEffect(() => {
		const id = 'esummit-google-fonts';
		if (document.getElementById(id)) return;
		const link = document.createElement('link');
		link.id = id;
		link.rel = 'stylesheet';
		link.href = 'https://fonts.googleapis.com/css2?family=Bungee+Inline&family=RocknRoll+One&family=Zen+Dots&family=Monoton&display=swap';
		document.head.appendChild(link);
		// keep fonts for lifetime of app
	}, []);

	const handleLoadingComplete = () => {
		setLoading(false);
		setHasLoaded(true);
	};

	const features = [
		{
			// icon: '💡',
			title: 'Innovation Talks',
			titleJp: '革新講演',
			description: 'Learn from industry leaders and visionaries shaping the future of technology',
			color: 'from-orange-700/20 to-amber-700/20',
			borderColor: 'rgba(194,113,77,0.5)',
			iconColor: 'text-orange-300',
			// pattern: '🏮',
		},
		{
			// icon: '👥',
			title: 'Networking',
			titleJp: 'ネットワーク',
			description: 'Connect with entrepreneurs, investors, and like-minded innovators',
			color: 'from-red-800/20 to-orange-800/20',
			borderColor: 'rgba(185,88,53,0.5)',
			iconColor: 'text-red-300',
			// pattern: '🎌',
		},
		{
			// icon: '✈️',
			title: 'Startup Showcase',
			titleJp: 'スタートアップ',
			description: 'Discover groundbreaking startups and their innovative solutions',
			color: 'from-amber-800/20 to-yellow-800/20',
			borderColor: 'rgba(205,111,71,0.5)',
			iconColor: 'text-amber-300',
			// pattern: '⚡',
		},
		{
			// icon: '🏆',
			title: 'Awards & Recognition',
			titleJp: '表彰',
			description: 'Celebrate excellence in entrepreneurship and innovation',
			color: 'from-orange-600/20 to-red-700/20',
			borderColor: 'rgba(160,82,45,0.5)',
			iconColor: 'text-orange-400',
			// pattern: '🏆',
		},
	];

	return (
		<div className="w-full min-h-screen overflow-x-hidden relative bg-black">
			<AnimatePresence mode="wait">
				{loading && <AboutLoader onComplete={handleLoadingComplete} />}
			</AnimatePresence>

			{!loading && (
				<motion.div
					initial={{ opacity: 0 }}
					animate={{ opacity: 1 }}
					transition={{ duration: 0.8 }}
				>
					<Navbar onNavigateToHome={onNavigateToHome} onNavigateToSponsors={onNavigateToSponsors} onNavigateToTeam={onNavigateToTeam} onNavigateToContact={onNavigateToContact} />

					{/* Japanese Wave Pattern Background */}
					<div className="fixed inset-0 z-0 pointer-events-none">
						{/* Animated waves */}
						<svg className="absolute bottom-0 left-0 w-full h-64 opacity-10" viewBox="0 0 1440 320" preserveAspectRatio="none">
							<motion.path
								fill="#dc2626"
								d="M0,160L48,176C96,192,192,224,288,218.7C384,213,480,171,576,149.3C672,128,768,128,864,149.3C960,171,1056,213,1152,208C1248,203,1344,149,1392,122.7L1440,96L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"
								animate={{
									d: [
										"M0,160L48,176C96,192,192,224,288,218.7C384,213,480,171,576,149.3C672,128,768,128,864,149.3C960,171,1056,213,1152,208C1248,203,1344,149,1392,122.7L1440,96L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z",
										"M0,96L48,122.7C96,149,192,203,288,208C384,213,480,171,576,138.7C672,107,768,85,864,101.3C960,117,1056,171,1152,181.3C1248,192,1344,160,1392,144L1440,128L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z",
									]
								}}
								transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
							/>
						</svg>

						{/* Traditional pattern overlay */}
						<div 
							className="absolute inset-0 opacity-5"
							style={{
								backgroundImage: `url("data:image/svg+xml,%3Csvg width='80' height='80' viewBox='0 0 80 80' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23dc2626' fill-opacity='1'%3E%3Cpath d='M0 0h40v40H0V0zm40 40h40v40H40V40z'/%3E%3C/g%3E%3C/svg%3E")`,
							}}
						/>
					</div>

					{/* Hero Section with Traditional Japanese Design */}
					<section className="relative min-h-screen flex items-center justify-center pt-32 pb-20 px-4">
						<div className="relative z-10 max-w-7xl mx-auto w-full">
							
							{/* Traditional Japanese Header */}
							<motion.div
								className="text-center mb-20"
								initial={{ opacity: 0, y: 30 }}
								animate={{ opacity: 1, y: 0 }}
								transition={{ duration: 1, delay: 0.2 }}
							>
								{/* Red Sun Circle */}
								<motion.div
									className="mx-auto mb-8 relative"
									style={{ width: '120px', height: '120px' }}
									initial={{ scale: 0 }}
									animate={{ scale: 1 }}
									transition={{ duration: 1, delay: 0.3, ease: [0.34, 1.56, 0.64, 1] }}
								>
									<div 
										className="absolute inset-0 rounded-full"
										style={{
											background: 'radial-gradient(circle, #dc2626 0%, #991b1b 100%)',
											boxShadow: '0 0 80px rgba(220,38,38,0.8), inset 0 0 30px rgba(255,255,255,0.2)',
										}}
									/>
									<motion.div
										className="absolute inset-0 rounded-full"
										style={{
											background: 'radial-gradient(circle, rgba(255,255,255,0.4) 0%, transparent 70%)',
										}}
										animate={{
											scale: [1, 1.2, 1],
											opacity: [0.5, 0, 0.5],
										}}
										transition={{ duration: 3, repeat: Infinity }}
									/>
								</motion.div>

								{/* Vertical Japanese Text Style */}
								<motion.div
									className="mb-6"
									initial={{ opacity: 0 }}
									animate={{ opacity: 1 }}
									transition={{ delay: 0.5, duration: 1 }}
								>
									<h1 
										className="text-white mb-4"
										style={{
											fontSize: 'clamp(3rem, 8vw, 6rem)',
											fontWeight: 200,
											letterSpacing: '0.3em',
											textShadow: '0 0 40px rgba(220,38,38,0.5)',
										}}
									>
										About
									</h1>
									<div className="flex items-center justify-center gap-6 mb-4">
										<div className="h-px w-16 bg-gradient-to-r from-transparent to-red-500/60" />
										<p 
											className="text-red-200/90"
											style={{
												fontSize: 'clamp(1.2rem, 3vw, 2rem)',
												letterSpacing: '0.3em',
												fontWeight: 300,
											}}
										>
											E-SUMMIT 2026
										</p>
										<div className="h-px w-16 bg-gradient-to-l from-transparent to-red-500/60" />
									</div>
									<h2
										className="text-yellow-200/80"
										style={{
											fontSize: 'clamp(1.5rem, 4vw, 3rem)',
											fontWeight: 300,
											letterSpacing: '0.2em',
										}}
									>
									
									</h2>
								</motion.div>

								{/* Traditional border decoration */}
								<motion.div
									className="flex items-center justify-center gap-3 mt-8"
									initial={{ scaleX: 0 }}
									animate={{ scaleX: 1 }}
									transition={{ duration: 1, delay: 0.7 }}
								>
									
								</motion.div>
							</motion.div>

							{/* What to Expect - Traditional Scroll Style */}
							<motion.div
								className="mb-20"
								initial={{ opacity: 0, y: 30 }}
								animate={{ opacity: 1, y: 0 }}
								transition={{ duration: 1, delay: 0.9 }}
							>
								<div className="text-center mb-12">
									<div className="inline-block relative">
										<h2 
											className="text-white px-8 py-2 relative z-10"
											style={{
												fontSize: 'clamp(1.8rem, 4vw, 2.8rem)',
												fontWeight: 300,
												letterSpacing: '0.2em',
											}}
										>
											期待すること
										</h2>
										<div className="absolute inset-0 bg-gradient-to-r from-transparent via-red-900/30 to-transparent blur-xl" />
									</div>
									
									<p 
										className="text-white/70 max-w-3xl mx-auto mt-6"
										style={{
											fontSize: 'clamp(1rem, 2vw, 1.15rem)',
											fontWeight: 300,
											lineHeight: 2,
											letterSpacing: '0.1em',
										}}
									>
										Experience a transformative journey through innovation, entrepreneurship, and technology
									</p>
								</div>

								{/* Origami-style Feature Cards */}
								<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
									{features.map((feature, index) => (
										<motion.div
											key={feature.title}
											initial={{ opacity: 0, y: 10 }}
											whileInView={{ opacity: 1, y: 0 }}
											viewport={{ once: true }}
											transition={{ duration: 0.6, delay: 0.4 + index * 0.12 }}
										>
											<div
												className="h-full p-8 relative overflow-hidden"
												style={{
													background: 'linear-gradient(135deg, rgba(10,5,5,0.9) 0%, rgba(20,10,10,0.95) 100%)',
													border: `2px solid ${feature.borderColor}`,
													borderTop: `4px solid ${feature.borderColor}`,
													boxShadow: `0 10px 40px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.1), 0 0 20px ${feature.borderColor}`,
													clipPath: 'polygon(0 0, 100% 0, 100% 95%, 95% 100%, 0 100%)',
												}}
											>
												{/* Corner fold and decorative background retained */}
												<div 
													className="absolute bottom-0 right-0 w-12 h-12"
													style={{
														background: `linear-gradient(135deg, transparent 50%, ${feature.borderColor.replace('0.5', '0.3')} 50%)`,
													}}
												/>

												<div className={`absolute inset-0 bg-gradient-to-br ${feature.color} opacity-30`}/>
												<div 
													className="absolute top-0 left-0 right-0 h-1"
													style={{
														background: `linear-gradient(90deg, transparent, ${feature.borderColor}, transparent)`,
													}}
												/>

												{/* Content: removed icons/patterns, improved typographic hierarchy */}
												<div className="relative z-10">
													<h3 
														className="text-yellow-100 mb-2"
														style={{
															fontSize: '0.85rem',
															fontWeight: 500,
															letterSpacing: '0.16em',
															marginBottom: '0.25rem',
														}}
													>
														
													</h3>

													<h4 
														className="text-white mb-4"
														style={{
															fontSize: '1.5rem',
															fontWeight: 700,
															letterSpacing: '0.03em',
															lineHeight: 1.1,
														}}
													>
														{feature.title}
													</h4>

													<p 
														className="text-white/70"
														style={{
															fontSize: '1rem',
															fontWeight: 300,
															lineHeight: 1.6,
															marginTop: '0.25rem',
														}}
													>
														{feature.description}
													</p>
												</div>
											</div>
										</motion.div>
									))}
								</div>
							</motion.div>
						</div>
					</section>

					{/* Traditional Scroll Sections */}
					<section className="relative py-20 px-4">
						<div className="relative z-10 max-w-6xl mx-auto space-y-16">
							
							{/* About Esummit - Traditional Scroll Design */}
							<motion.div
								initial={{ opacity: 0, x: -50 }}
								whileInView={{ opacity: 1, x: 0 }}
								viewport={{ once: true }}
								transition={{ duration: 1 }}
							>
								<div className="relative">
									{/* Scroll rod decorations */}
									<div className="absolute -left-4 top-0 bottom-0 w-3 bg-gradient-to-b from-yellow-900 via-yellow-700 to-yellow-900 rounded-full shadow-lg" />
									<div className="absolute -right-4 top-0 bottom-0 w-3 bg-gradient-to-b from-yellow-900 via-yellow-700 to-yellow-900 rounded-full shadow-lg" />
									
									<div
										className="p-10 md:p-16 relative"
										style={{
											background: 'linear-gradient(135deg, rgba(40,20,10,0.95) 0%, rgba(30,15,10,0.98) 100%)',
											border: '3px solid rgba(251,191,36,0.4)',
											borderLeft: '8px solid rgba(251,191,36,0.6)',
											borderRight: '8px solid rgba(251,191,36,0.6)',
											boxShadow: '0 20px 60px rgba(0,0,0,0.6), inset 0 0 60px rgba(251,191,36,0.05)',
										}}
									>
										{/* Traditional wave pattern at top */}
										<svg className="absolute top-0 left-0 w-full h-8 opacity-20" viewBox="0 0 1200 40">
											<path fill="#fbbf24" d="M0,20 Q30,5 60,20 T120,20 T180,20 T240,20 T300,20 T360,20 T420,20 T480,20 T540,20 T600,20 T660,20 T720,20 T780,20 T840,20 T900,20 T960,20 T1020,20 T1080,20 T1140,20 T1200,20 L1200,0 L0,0 Z" />
										</svg>

										{/* Japanese stamp/seal */}
										<div className="absolute top-8 right-8 w-20 h-20 rounded-full flex items-center justify-center"
											style={{
												background: 'radial-gradient(circle, rgba(220,38,38,0.9) 0%, rgba(185,28,28,0.9) 100%)',
												border: '2px solid rgba(220,38,38,1)',
												boxShadow: '0 0 30px rgba(220,38,38,0.5)',
											}}
										>
											<span className="text-white text-2xl">壱</span>
										</div>

										<div className="relative z-10">
											<motion.div
												className="mb-6"
												initial={{ opacity: 0 }}
												whileInView={{ opacity: 1 }}
												viewport={{ once: true }}
												transition={{ delay: 0.3 }}
											>
												<p 
													className="text-red-300/80 mb-2"
													style={{ 
														fontSize: '0.75rem', 
														letterSpacing: '0.3em',
														fontWeight: 500,
														fontFamily: '"RocknRoll One", sans-serif',
													}}
												>
												IICについて
												</p>
												<h2
													style={{
														fontSize: 'clamp(2rem, 5vw, 3.5rem)',
														fontWeight: 400,
														letterSpacing: '0.15em',
														textShadow: '0 0 30px rgba(194,113,77,0.3)',
														color: 'rgba(245,222,179,0.95)',
														fontFamily: '"Bungee Inline", sans-serif',
													}}
												>
												About IIC
												</h2>
											</motion.div>

											<div className="h-px w-24 bg-gradient-to-r from-red-500/60 to-transparent mb-8" />

											<motion.p
												className="text-white/80 leading-loose"
												style={{
													fontSize: 'clamp(1rem, 2vw, 1.15rem)',
													fontWeight: 300,
													lineHeight: 2,
													letterSpacing: '0.05em',
													fontFamily: '"Zen Dots", sans-serif',
												}}
												initial={{ opacity: 0, y: 20 }}
												whileInView={{ opacity: 1, y: 0 }}
												viewport={{ once: true }}
												transition={{ delay: 0.5 }}
											>
											The Institute Innovation Council at IIIT Nagpur is dedicated to constructing a vibrant entrepreneurial ecosystem within the institution. Our mission revolves around nurturing human potential to contribute to nation-building, fostering entrepreneurship awareness, and cultivating an environment conducive to innovation. We aim to instill a culture of innovation-driven entrepreneurship among faculty and students, guiding them towards setting up enterprises for the development of indigenous products and services. Our goals include raising awareness among every individual at IIIT Nagpur, encouraging active participation from students, faculty, and alumni, organizing idea tanks and contests, exploring the entrepreneur world, visualizing products, and laying out plans for startup ventures.
											</motion.p>
										</div>

										{/* Traditional wave pattern at bottom */}
										<svg className="absolute bottom-0 left-0 w-full h-8 opacity-20" viewBox="0 0 1200 40">
											<path fill="#fbbf24" d="M0,20 Q30,35 60,20 T120,20 T180,20 T240,20 T300,20 T360,20 T420,20 T480,20 T540,20 T600,20 T660,20 T720,20 T780,20 T840,20 T900,20 T960,20 T1020,20 T1080,20 T1140,20 T1200,20 L1200,40 L0,40 Z" />
										</svg>
									</div>
								</div>
							</motion.div>

							{/* About Udyam */}
							<motion.div
								initial={{ opacity: 0, x: 50 }}
								whileInView={{ opacity: 1, x: 0 }}
								viewport={{ once: true }}
								transition={{ duration: 1 }}
							>
								<div className="relative">
									{/* Scroll rod decorations */}
									<div className="absolute -left-4 top-0 bottom-0 w-3 bg-gradient-to-b from-red-900 via-red-700 to-red-900 rounded-full shadow-lg" />
									<div className="absolute -right-4 top-0 bottom-0 w-3 bg-gradient-to-b from-red-900 via-red-700 to-red-900 rounded-full shadow-lg" />
									
									<div
										className="p-10 md:p-16 relative"
										style={{
											background: 'linear-gradient(135deg, rgba(30,10,10,0.95) 0%, rgba(40,15,15,0.98) 100%)',
											border: '3px solid rgba(220,38,38,0.4)',
											borderLeft: '8px solid rgba(220,38,38,0.6)',
											borderRight: '8px solid rgba(220,38,38,0.6)',
											boxShadow: '0 20px 60px rgba(0,0,0,0.6), inset 0 0 60px rgba(220,38,38,0.05)',
										}}
									>
										{/* Traditional pattern */}
										<svg className="absolute top-0 left-0 w-full h-8 opacity-20" viewBox="0 0 1200 40">
											<path fill="#dc2626" d="M0,20 Q30,5 60,20 T120,20 T180,20 T240,20 T300,20 T360,20 T420,20 T480,20 T540,20 T600,20 T660,20 T720,20 T780,20 T840,20 T900,20 T960,20 T1020,20 T1080,20 T1140,20 T1200,20 L1200,0 L0,0 Z" />
										</svg>

										{/* Japanese stamp */}
										<div className="absolute top-8 right-8 w-20 h-20 rounded-full flex items-center justify-center"
											style={{
												background: 'radial-gradient(circle, rgba(251,191,36,0.9) 0%, rgba(217,119,6,0.9) 100%)',
												border: '2px solid rgba(251,191,36,1)',
												boxShadow: '0 0 30px rgba(251,191,36,0.5)',
											}}
										>
											<span className="text-white text-2xl">弐</span>
										</div>

										<div className="relative z-10">
											<motion.div
												className="mb-6"
												initial={{ opacity: 0 }}
												whileInView={{ opacity: 1 }}
												viewport={{ once: true }}
												transition={{ delay: 0.3 }}
											>
												<p 
													style={{ 
													fontSize: '0.75rem', 
													letterSpacing: '0.3em',
													fontWeight: 500,
													color: 'rgba(218,160,109,0.85)',
													fontFamily: '"RocknRoll One", sans-serif',
													}}
												>
												ウディアム
												</p>
												<h2
													style={{
														fontSize: 'clamp(2rem, 5vw, 3.5rem)',
														fontWeight: 400,
														letterSpacing: '0.15em',
														textShadow: '0 0 30px rgba(205,111,71,0.3)',
														color: 'rgba(245,222,179,0.95)',
														fontFamily: '"Bungee Inline", sans-serif',
													}}
												>
												UDYAM 
												</h2>
											</motion.div>

											<div className="h-px w-24 bg-gradient-to-r from-yellow-500/60 to-transparent mb-8" />

											<motion.p
												className="text-white/80 leading-loose"
												style={{
													fontSize: 'clamp(1rem, 2vw, 1.15rem)',
													fontWeight: 300,
													lineHeight: 2,
													letterSpacing: '0.05em',
													fontFamily: '"Zen Dots", sans-serif',
												}}
												initial={{ opacity: 0, y: 20 }}
												whileInView={{ opacity: 1, y: 0 }}
												viewport={{ once: true }}
												transition={{ delay: 0.5 }}
											>
											Our Udyam Entrepreneurship Cell thrives as a dynamic hub for young visionaries committed to fostering entrepreneurship, innovation, and creativity. We're dedicated to equipping the next generation of entrepreneurs and trailblazers with essential tools resources, and pathways for realizing their aspirations. Our mission pulsates with the energy of shaping tomorrow's leaders, guiding the them towards success in an ever-evolving landscape. With a vibrant spirit and forward-thinking approach, we cultivate an environment where ideas flourish, collaborations blossom, and dreams transform into reality. Together, we ignite the spark of innovation and drive positive change, propelling our community towards boundless opportunities and growth. *
											</motion.p>
										</div>

										{/* Traditional wave pattern at bottom */}
										<svg className="absolute bottom-0 left-0 w-full h-8 opacity-20" viewBox="0 0 1200 40">
											<path fill="#dc2626" d="M0,20 Q30,35 60,20 T120,20 T180,20 T240,20 T300,20 T360,20 T420,20 T480,20 T540,20 T600,20 T660,20 T720,20 T780,20 T840,20 T900,20 T960,20 T1020,20 T1080,20 T1140,20 T1200,20 L1200,40 L0,40 Z" />
										</svg>
									</div>
								</div>
							</motion.div>

							{/* About IIIT Nagpur */}
							<motion.div
								initial={{ opacity: 0, x: -50 }}
								whileInView={{ opacity: 1, x: 0 }}
								viewport={{ once: true }}
								transition={{ duration: 1 }}
							>
								<div className="relative">
									{/* Scroll rod decorations */}
									<div className="absolute -left-4 top-0 bottom-0 w-3 bg-gradient-to-b from-blue-900 via-blue-700 to-blue-900 rounded-full shadow-lg" />
									<div className="absolute -right-4 top-0 bottom-0 w-3 bg-gradient-to-b from-blue-900 via-blue-700 to-blue-900 rounded-full shadow-lg" />
									
									<div
										className="p-10 md:p-16 relative"
										style={{
											background: 'linear-gradient(135deg, rgba(10,15,30,0.95) 0%, rgba(15,20,35,0.98) 100%)',
											border: '3px solid rgba(59,130,246,0.4)',
											borderLeft: '8px solid rgba(59,130,246,0.6)',
											borderRight: '8px solid rgba(59,130,246,0.6)',
											boxShadow: '0 20px 60px rgba(0,0,0,0.6), inset 0 0 60px rgba(59,130,246,0.05)',
										}}
									>
										<svg className="absolute top-0 left-0 w-full h-8 opacity-20" viewBox="0 0 1200 40">
											<path fill="#3b82f6" d="M0,20 Q30,5 60,20 T120,20 T180,20 T240,20 T300,20 T360,20 T420,20 T480,20 T540,20 T600,20 T660,20 T720,20 T780,20 T840,20 T900,20 T960,20 T1020,20 T1080,20 T1140,20 T1200,20 L1200,0 L0,0 Z" />
										</svg>

										{/* Japanese stamp */}
										<div className="absolute top-8 right-8 w-20 h-20 rounded-full flex items-center justify-center"
											style={{
												background: 'radial-gradient(circle, rgba(59,130,246,0.9) 0%, rgba(37,99,235,0.9) 100%)',
												border: '2px solid rgba(59,130,246,1)',
												boxShadow: '0 0 30px rgba(59,130,246,0.5)',
											}}
										>
											<span className="text-white text-2xl">参</span>
										</div>

										<div className="relative z-10">
											<motion.div
												className="mb-6"
												initial={{ opacity: 0 }}
												whileInView={{ opacity: 1 }}
												viewport={{ once: true }}
												transition={{ delay: 0.3 }}
											>
												<p 
													className="text-blue-300/80 mb-2"
													style={{ 
														fontSize: '0.75rem', 
														letterSpacing: '0.3em',
														fontWeight: 500,
														fontFamily: '"RocknRoll One", sans-serif',
													}}
												>
												E-サミット
												</p>
												<h2
													className="text-blue-100"
													style={{
														fontSize: 'clamp(2rem, 5vw, 3.5rem)',
														fontWeight: 400,
														letterSpacing: '0.15em',
														textShadow: '0 0 30px rgba(59,130,246,0.3)',
														fontFamily: '"Bungee Inline", sans-serif',
													}}
												>
												E-SUMMIT 
												</h2>
											</motion.div>

											<div className="h-px w-24 bg-gradient-to-r from-blue-500/60 to-transparent mb-8" />

											<motion.p
												className="text-white/80 leading-loose"
												style={{
													fontSize: 'clamp(1rem, 2vw, 1.15rem)',
													fontWeight: 300,
													lineHeight: 2,
													letterSpacing: '0.05em',
													fontFamily: '"Zen Dots", sans-serif',
												}}
												initial={{ opacity: 0, y: 20 }}
												whileInView={{ opacity: 1, y: 0 }}
												viewport={{ once: true }}
												transition={{ delay: 0.5 }}
											>
											E-Summit, the flagship event of IIIT Nagpur, symbolizes the collective ambition and dedication of E-Cell IIIT Nagpur and the esteemed Innovation Council Club. This annual gathering serves as a beacon of inspiration, igniting the flames of innovation and entrepreneurship among attendees. Through thought-provoking keynote speeches, interactive panel discussions, and hands-on workshops, participants are not only equipped with the tools and knowledge needed to navigate the dynamic landscape of entrepreneurship but are also encouraged to push boundaries, embrace failure as a stepping stone to success, and dream big. Moreover, E-Summit serves as a testament to our commitment to fostering an inclusive and diverse ecosystem where individuals from all backgrounds are empowered to pursue their entrepreneurial aspirations and contribute meaningfully to the advancement of society.
											</motion.p>
										</div>

										<svg className="absolute bottom-0 left-0 w-full h-8 opacity-20" viewBox="0 0 1200 40">
											<path fill="#3b82f6" d="M0,20 Q30,35 60,20 T120,20 T180,20 T240,20 T300,20 T360,20 T420,20 T480,20 T540,20 T600,20 T660,20 T720,20 T780,20 T840,20 T900,20 T960,20 T1020,20 T1080,20 T1140,20 T1200,20 L1200,40 L0,40 Z" />
										</svg>
									</div>
								</div>
							</motion.div>
						</div>
					</section>

					{/* Inserted Timeline - moved from Home */}
					<TimelineSection />
					
					 {/* Event in Numbers - Japanese Lantern Style */}
					 <section className="relative py-32 px-4">
						<div className="relative z-10 max-w-7xl mx-auto">
							
							{/* Traditional Title with Japanese Characters */}
							<motion.div
								className="text-center mb-20"
								initial={{ opacity: 0, y: 30 }}
								whileInView={{ opacity: 1, y: 0 }}
								viewport={{ once: true }}
								transition={{ duration: 1 }}
							>
								<div className="inline-block relative mb-6">
									<h2
										className="text-white relative z-10"
										style={{
											fontSize: 'clamp(2.5rem, 6vw, 4.5rem)',
											fontWeight: 200,
											letterSpacing: '0.3em',
											textShadow: '0 0 40px rgba(220,38,38,0.5)',
										}}
									>
										数字で見る
									</h2>
									<div className="absolute -inset-4 bg-gradient-to-r from-transparent via-red-900/20 to-transparent blur-2xl" />
								</div>
								
								<p 
									className="text-yellow-200/70 tracking-widest"
									style={{ fontSize: '1rem', letterSpacing: '0.3em' }}
								>
									EVENT IN NUMBERS
								</p>
							</motion.div>

							{/* Stats */}
							<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-10">
								{[
									{ number: '20+', label: 'SPEAKERS', labelJp: 'スピーカー', color: '#c2714d', glow: 'rgba(194,113,77,0.5)' },
									{ number: '3000+', label: 'ATTENDEES', labelJp: '参加者', color: '#d2691e', glow: 'rgba(210,105,30,0.5)' },
									{ number: '30+', label: 'STARTUPS', labelJp: 'スタートアップ', color: '#b85835', glow: 'rgba(184,88,53,0.5)' },
									{ number: '50+', label: 'WORKSHOPS', labelJp: 'ワークショップ', color: '#a0522d', glow: 'rgba(160,82,45,0.5)' },
								].map((stat, index) => (
									<motion.div
										key={stat.label}
										className="relative"
										initial={{ opacity: 0, y: 50 }}
										whileInView={{ opacity: 1, y: 0 }}
										viewport={{ once: true }}
										transition={{ duration: 0.8, delay: 0.2 + index * 0.15 }}
									>
										<div
											className="relative p-8 rounded-lg overflow-hidden"
					  						style={{
												background: 'linear-gradient(135deg, rgba(10,5,5,0.95) 0%, rgba(20,10,10,0.98) 100%)',
												border: `2px solid ${stat.color}`,
												boxShadow: `0 20px 60px rgba(0,0,0,0.6), 0 0 40px ${stat.glow}, inset 0 0 40px ${stat.glow.replace('0.5', '0.1')}`,
											}}
										>
											{/* Traditional pattern */}
											<div 
												className="absolute inset-0 opacity-5"
												style={{
													backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='${stat.color.replace('#', '%23')}' fill-opacity='1'%3E%3Cpath d='M0 20h20v20H0V20zm20 0h20v20H20V20z'/%3E%3C/g%3E%3C/svg%3E")`,
												}}
											/>

											{/* Content */}
											<div className="relative z-10 text-center">
												<motion.div
													className="text-white mb-2"
													style={{
														fontSize: 'clamp(3rem, 7vw, 5rem)',
														fontWeight: 400,
														letterSpacing: '0.1em',
														textShadow: `0 0 30px ${stat.glow}`,
														// fontFamily: '"Monoton", sans-serif',
													}}
													initial={{ scale: 0.5, opacity: 0 }}
													whileInView={{ scale: 1, opacity: 1 }}
													viewport={{ once: true }}
													transition={{ duration: 0.6, delay: 0.4 + index * 0.15 }}
												>
													{stat.number}
												</motion.div>
												
												<div 
													className="text-white/50 mb-1"
													style={{
														fontSize: '0.7rem',
														letterSpacing: '0.2em',
													}}
												>
													{stat.labelJp}
												</div>
												
												<div
													className="text-white/80"
													style={{
														fontSize: '0.9rem',
														fontWeight: 600,
														letterSpacing: '0.2em',
													}}
												>
													{stat.label}
												</div>
											</div>
										</div>
									</motion.div>
								))}
							</div>
						</div>
					</section>

					<Footer />
				</motion.div>
				)}
			</div>
		);
}