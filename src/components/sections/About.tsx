import { motion } from 'framer-motion';
import { Target, Lightbulb, Users } from 'lucide-react';

const values = [
  {
    icon: Target,
    title: 'Mission',
    description:
      'To cultivate a community of tech enthusiasts by providing a platform for practical learning, innovation, and collaboration. We bridge the gap between theoretical knowledge and real-world application, empowering students to develop technical and professional skills.',
  },
  {
    icon: Lightbulb,
    title: 'Vision',
    description:
      'To be the premier student-led technology community that connects students with industry leaders, alumni innovators, and like-minded peers — creating a network where knowledge meets opportunity and passion meets purpose.',
  },
  {
    icon: Users,
    title: 'Community',
    description:
      'Student-led, builder-first, and product-minded. We build ecosystems where tomorrow\'s thinkers become today\'s builders — through hackathons, coding sprints, workshops, and live projects.',
  },
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export function About() {
  return (
    <section id="about" className="section-padding relative overflow-hidden">
      {/* Background */}
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

      <div className="section-container">
        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-block px-3 py-1 rounded-full border border-white/10 bg-white/5 text-white/50 text-xs font-medium mb-4">
            About Us
          </span>
          <h2 className="text-4xl sm:text-5xl font-black text-white tracking-tight mb-5">
            Empowering Innovation.<br className="hidden sm:block" />{' '}
            <span className="gradient-text">Engineering the Future.</span>
          </h2>
          <p className="text-white/55 max-w-2xl mx-auto text-base leading-relaxed text-balance">
            The Student Developers Cell (SDC) is a student-driven tech community built on curiosity,
            creativity, and collaboration — turning ideas into innovation through hackathons,
            workshops, and live projects.
          </p>
        </motion.div>

        {/* Values grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-5"
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
        >
          {values.map(({ icon: Icon, title, description }) => (
            <motion.div key={title} variants={item}>
              <div className="h-full p-6 rounded-2xl border border-white/[0.08] bg-white/[0.03] hover:border-white/20 hover:bg-white/[0.05] transition-all duration-300 group">
                <div className="w-10 h-10 rounded-xl bg-accent-600/20 flex items-center justify-center mb-4 group-hover:bg-accent-600/30 transition-colors duration-300">
                  <Icon size={18} className="text-accent-400" />
                </div>
                <h3 className="text-white font-semibold text-lg mb-3">{title}</h3>
                <p className="text-white/55 text-sm leading-relaxed">{description}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Staff advisors section */}
        <motion.div
          className="mt-16 p-6 sm:p-8 rounded-2xl border border-accent-500/20 bg-accent-600/5"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
            <div className="flex-1">
              <h3 className="text-white font-semibold text-lg mb-2">Staff Advisors</h3>
              <p className="text-white/55 text-sm leading-relaxed">
                Our faculty advisors bring experience, vision, and unwavering support to SDC.
                Their guidance fuels our innovation, strengthens our initiatives, and ensures every
                student has the mentorship and direction needed to grow in today's fast-moving tech world.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
