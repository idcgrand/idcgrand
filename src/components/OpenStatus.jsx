import './OpenStatus.css';

// Opening hours: 7:00 AM – 10:30 PM every day
const OpenStatus = () => {
  const now = new Date();
  const hours = now.getHours();
  const minutes = now.getMinutes();
  const totalMinutes = hours * 60 + minutes;

  // 7:00 AM = 420 mins, 10:30 PM = 1350 mins
  const isOpen = totalMinutes >= 420 && totalMinutes < 1350;

  return (
    <span className={`open-status-badge ${isOpen ? 'open' : 'closed'}`}>
      <span className="status-dot" />
      {isOpen ? 'Open Now · 7 AM – 10:30 PM' : 'Closed · Opens at 7 AM'}
    </span>
  );
};

export default OpenStatus;
