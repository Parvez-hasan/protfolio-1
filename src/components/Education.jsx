
import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';

const Education = () => {
  const icon1Ref = useRef(null);
  const icon2Ref = useRef(null);

  useEffect(() => {
    // GSAP continuous rotation for icons
    gsap.to(icon1Ref.current, {
      rotation: 360,
      duration: 20,
      repeat: -1,
      ease: 'linear'
    });

    gsap.to(icon2Ref.current, {
      rotation: -360,
      duration: 20,
      repeat: -1,
      ease: 'linear'
    });
  }, []);

  const educationData = [
    {
      icon: 'school',
      iconBg: 'bg-blue-500',
      title: 'Bachelor of Science in Geography and Environment',
      institution: 'Gurudayal Government College',
      institutionColor: 'text-primary',
      location: 'Kishoreganj, Bangladesh',
      period: '2023 - Present',
      iconRef: icon1Ref
    },
    {
      icon: 'bookmark',
      iconBg: 'bg-purple-500',
      title: 'Complete Web Development Course',
      institution: 'Programming Hero',
      institutionColor: 'text-purple-400',
      location: 'Online',
      period: 'Jul 2024 - Dec 2024',
      description: 'Comprehensive web development training covering HTML, CSS, JavaScript, React.js, Node.js, Express.js, MongoDB, and modern web technologies.',
      iconRef: icon2Ref
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, x: -50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.6, ease: 'easeOut' }
    }
  };

  return (
    <section className="space-y-12" id="education">
      <motion.div
        className="text-center max-w-2xl mx-auto"
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="text-3xl font-bold text-gray-900 dark:text-white">Education & Certification</h2>
        <p className="mt-4 text-gray-600 dark:text-gray-400">My academic background and professional training.</p>
      </motion.div>

      <motion.div
        className="space-y-8 max-w-4xl mx-auto"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        {educationData.map((edu, index) => (
          <motion.div
            key={index}
            className="bg-white dark:bg-slate-800/50 p-6 rounded-lg shadow-lg flex flex-col sm:flex-row gap-6 overflow-hidden relative group"
            variants={cardVariants}
            whileHover={{
              scale: 1.02,
              boxShadow: '0 20px 40px rgba(0,0,0,0.15)',
              transition: { duration: 0.3 }
            }}
          >
            {/* Multiple glitch layers */}
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-red-500/10 to-blue-500/10"
              initial={{ x: '-100%', opacity: 0 }}
              whileHover={{ 
                x: ['100%', '-100%', '100%'],
                opacity: [0, 0.3, 0]
              }}
              transition={{ duration: 0.8, ease: 'linear' }}
            />
            <motion.div
              className="absolute inset-0 bg-gradient-to-l from-green-500/10 to-purple-500/10"
              initial={{ x: '100%', opacity: 0 }}
              whileHover={{ 
                x: ['-100%', '100%', '-100%'],
                opacity: [0, 0.3, 0]
              }}
              transition={{ duration: 0.6, ease: 'linear', delay: 0.1 }}
            />
            {/* Scanline effect */}
            <motion.div
              className="absolute inset-0 opacity-0 group-hover:opacity-100"
              style={{
                backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.03) 2px, rgba(0,0,0,0.03) 4px)'
              }}
              animate={{
                y: ['-100%', '100%']
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: 'linear'
              }}
            />

            <div className="flex-shrink-0 relative z-10">
              <motion.div
                className={`w-14 h-14 ${edu.iconBg} rounded-full flex items-center justify-center text-white relative overflow-hidden`}
                whileHover={{
                  scale: [1, 1.2, 0.9, 1.1, 1],
                  rotate: [0, 10, -10, 5, 0],
                  boxShadow: [
                    '0 0 0 0 rgba(59, 130, 246, 0)',
                    '0 0 0 10px rgba(59, 130, 246, 0.1)',
                    '0 0 0 20px rgba(59, 130, 246, 0)',
                  ],
                  filter: [
                    'brightness(1)',
                    'brightness(1.5)',
                    'brightness(0.8)',
                    'brightness(1.2)',
                    'brightness(1)'
                  ]
                }}
                transition={{ duration: 0.6 }}
              >
                {/* Glitch overlay on icon */}
                <motion.div
                  className="absolute inset-0 bg-white mix-blend-overlay"
                  initial={{ x: '-100%' }}
                  whileHover={{
                    x: ['100%', '-100%', '100%'],
                    opacity: [0, 0.5, 0]
                  }}
                  transition={{ duration: 0.4, repeat: 3 }}
                />
                <span ref={edu.iconRef} className="material-symbols-outlined text-3xl relative z-10">
                  {edu.icon}
                </span>
              </motion.div>
            </div>

            <div className="flex-grow relative z-10">
              <motion.h3
                className="text-xl font-bold text-gray-900 dark:text-white relative"
                whileHover={{
                  x: [0, -3, 3, -3, 3, -2, 2, 0],
                  textShadow: [
                    '0 0 0 transparent',
                    '2px 0 0 #ff0000, -2px 0 0 #00ff00',
                    '-2px 0 0 #ff0000, 2px 0 0 #00ff00',
                    '2px 0 0 #ff0000, -2px 0 0 #00ff00',
                    '0 0 0 transparent'
                  ],
                  transition: { duration: 0.5, repeat: 2 }
                }}
              >
                {edu.title}
              </motion.h3>
              
              <motion.p
                className={`${edu.institutionColor} font-medium mt-1 relative`}
                whileHover={{ 
                  scale: 1.05, 
                  x: [0, 2, -2, 2, 0],
                  filter: [
                    'hue-rotate(0deg)',
                    'hue-rotate(90deg)',
                    'hue-rotate(-90deg)',
                    'hue-rotate(0deg)'
                  ]
                }}
                transition={{ duration: 0.4 }}
              >
                {edu.institution}
              </motion.p>

              <div className="flex flex-wrap gap-x-6 gap-y-2 mt-2 text-sm text-gray-500 dark:text-gray-400">
                <motion.span
                  className="flex items-center gap-2"
                  whileHover={{ scale: 1.1, color: '#2563EB' }}
                  transition={{ type: 'spring', stiffness: 400 }}
                >
                  <span className="material-symbols-outlined text-base">
                    {edu.location === 'Online' ? 'public' : 'location_on'}
                  </span>
                  {edu.location}
                </motion.span>
                <motion.span
                  className="flex items-center gap-2"
                  whileHover={{ scale: 1.1, color: '#2563EB' }}
                  transition={{ type: 'spring', stiffness: 400 }}
                >
                  <span className="material-symbols-outlined text-base">calendar_month</span>
                  {edu.period}
                </motion.span>
              </div>

              {edu.description && (
                <motion.p
                  className="mt-4 text-gray-600 dark:text-gray-400"
                  initial={{ opacity: 0.8 }}
                  whileHover={{ opacity: 1, x: 5 }}
                  transition={{ duration: 0.3 }}
                >
                  {edu.description}
                </motion.p>
              )}
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
};

export default Education;