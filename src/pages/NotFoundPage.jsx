import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import AnimatedPage from '../components/AnimatedPage';
import './NotFoundPage.css';

const NotFoundPage = () => {
  const [position, setPosition] = useState({ x: '50%', y: '50%' });

  useEffect(() => {
    const handleMouseMove = (e) => {
      setPosition({ x: `${e.clientX}px`, y: `${e.clientY}px` });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <AnimatedPage>
      <Helmet>
        <title>Page Not Found | IDC Grand</title>
        <meta name="description" content="The page you are looking for does not exist." />
      </Helmet>

      <div 
        className="not-found-container"
        style={{ '--x': position.x, '--y': position.y }}
      >
        {/* Background shadow layer (dark text on dark bg) */}
        <div className="not-found-text">
          <h1>404</h1>
          <p>Looks like you wandered into the dark.</p>
        </div>

        {/* The Spotlight (darkness overlay with a transparent hole) */}
        <div className="spotlight"></div>

        {/* The Glow layer (reveals text only where the spotlight shines) */}
        <div className="glow-layer">
          <h1>404</h1>
          <p>Looks like you wandered into the dark.</p>
          <Link to="/" className="home-link-404" style={{ pointerEvents: 'auto' }}>
            Return to the light
          </Link>
        </div>
      </div>
    </AnimatedPage>
  );
};

export default NotFoundPage;
