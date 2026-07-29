import './MarqueeBanner.css';

const MarqueeBanner = () => {
  const marqueeItems = [
    "✦ 100% PURE VEGETARIAN",
    "✦ PREMIUM BANQUET HALL",
    "✦ SOUTH INDIAN DELICACIES",
    "✦ CELEBRATE IN STYLE"
  ];

  // We duplicate the items to create a seamless infinite scroll effect
  const repeatedItems = [...marqueeItems, ...marqueeItems, ...marqueeItems, ...marqueeItems];

  return (
    <div className="marquee-container">
      <div className="marquee-content">
        {repeatedItems.map((item, index) => (
          <span key={index}>{item}</span>
        ))}
      </div>
    </div>
  );
};

export default MarqueeBanner;
