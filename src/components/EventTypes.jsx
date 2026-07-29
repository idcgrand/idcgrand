import { motion } from 'framer-motion';
import './EventTypes.css';

const events = [
  { icon: '🎂', label: 'Birthday Parties', desc: 'Make your birthday unforgettable with our premium hall and catering.' },
  { icon: '💍', label: 'Engagements', desc: 'A beautiful, elegant space to celebrate your new beginning.' },
  { icon: '👶', label: 'Baby Showers', desc: 'Welcome the little one in a warm, joyful setting.' },
  { icon: '👗', label: 'Half Saree Ceremony', desc: "A traditional and grand celebration for your daughter's milestone." },
  { icon: '🎀', label: 'Naming Ceremonies', desc: 'Bless and welcome your newborn with a beautiful traditional ceremony.' },
  { icon: '🥂', label: 'Anniversaries', desc: 'Celebrate years of togetherness in an elegant and festive atmosphere.' },
  { icon: '🏢', label: 'Corporate Events', desc: 'Professional ambiance with excellent dining for your team.' },
  { icon: '🎓', label: 'Graduations', desc: 'Celebrate academic achievements with family and friends.' },
  { icon: '🎉', label: 'Family Gatherings', desc: 'Reunite and feast together in our spacious banquet hall.' },
];

const EventTypes = () => (
  <section className="event-types-section">
    <div className="container">
      <motion.h2
        className="section-title"
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        We Host Every Occasion
      </motion.h2>
      <div className="events-grid">
        {events.map((e, i) => (
          <motion.div
            key={i}
            className="event-card"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: i * 0.08 }}
            whileHover={{ y: -8 }}
          >
            <div className="event-icon">{e.icon}</div>
            <h3>{e.label}</h3>
            <p>{e.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default EventTypes;
