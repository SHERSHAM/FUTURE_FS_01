import React from 'react';
import { motion } from 'framer-motion';
import '../styles/Timeline.css';

const Timeline = () => {
  const timelineEvents = [
    {
      year: '2023',
      title: 'Higher Secondary Education',
      description: 'Completed higher secondary education with excellent grades',
    },
    {
      year: '2024',
      title: 'Joined SRM Institute',
      description: 'Started B.Tech in Computer Science and Engineering',
    },
    {
      year: '2025',
      title: 'Projects & Recognition',
      description: 'Developed MarineX AI Platform, ESP32 Patient Monitoring System, and recognized at SRM TechKnow',
    },
    {
      year: '2026',
      title: 'Design Registration',
      description: 'Obtained UK Design Registration for Waste Segregation Robot. Expanded expertise in AI, ML, SQL',
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.7 },
    },
  };

  return (
    <section className="timeline-section">
      <div className="timeline-container">
        <motion.h2 
          className="section-title"
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          Career Timeline
        </motion.h2>

        <motion.div 
          className="timeline-vertical"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {timelineEvents.map((event, index) => (
            <motion.div 
              key={index}
              className="timeline-event"
              variants={itemVariants}
              whileHover={{ scale: 1.02 }}
            >
              <div className="timeline-dot"></div>
              <motion.div 
                className="timeline-event-content"
                whileHover={{ 
                  boxShadow: '0 15px 40px rgba(100, 150, 255, 0.3)',
                }}
              >
                <span className="timeline-year">{event.year}</span>
                <h3 className="timeline-event-title">{event.title}</h3>
                <p className="timeline-event-description">{event.description}</p>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Timeline;
