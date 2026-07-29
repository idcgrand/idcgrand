import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import { X } from 'lucide-react';
import { FastAverageColor } from 'fast-average-color';
import AnimatedPage from '../components/AnimatedPage';
import { galleryImages } from '../data/galleryData';
import './GalleryPage.css';

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};



const GalleryItem = ({ img, onClick }) => {
  const [loaded, setLoaded] = useState(false);

  return (
    <motion.div
      className="gallery-item"
      variants={fadeUp}
      onClick={onClick}
    >
      <div className="img-container">
        {!loaded && <div className="img-skeleton" />}
        <motion.img
          layoutId={`img-${img.src}`}
          src={img.src}
          alt={img.alt}
          loading="lazy"
          onLoad={() => setLoaded(true)}
          style={{ opacity: loaded ? 1 : 0, transition: 'opacity 0.4s ease' }}
        />
        <div className="img-overlay">
          <span>{img.category}</span>
        </div>
      </div>
    </motion.div>
  );
};

const GalleryPage = () => {
  const [selectedImage, setSelectedImage] = useState(null);
  const [dominantColor, setDominantColor] = useState('rgba(18, 18, 18, 0.85)');

  const openLightbox = (img) => {
    setSelectedImage(img);
    document.body.style.overflow = 'hidden';

    // Extract dominant color
    const fac = new FastAverageColor();
    const imageElement = new Image();
    imageElement.crossOrigin = "Anonymous";
    imageElement.src = img.src;
    imageElement.onload = () => {
      fac.getColorAsync(imageElement)
        .then(color => {
          setDominantColor(`rgba(${color.value[0]}, ${color.value[1]}, ${color.value[2]}, 0.85)`);
        })
        .catch(e => {
          console.error(e);
        });
    };
  };

  const closeLightbox = () => {
    setSelectedImage(null);
    document.body.style.overflow = 'auto';
    setTimeout(() => setDominantColor('rgba(18, 18, 18, 0.85)'), 300); // reset after exit animation
  };

  return (
    <AnimatedPage>
      <Helmet>
        <title>Gallery | IDC Grand</title>
        <meta name="description" content="Take a virtual tour of IDC Grand. Explore our beautiful restaurant interiors and elegant banquet hall setups." />
        <meta property="og:title" content="Gallery | IDC Grand" />
        <meta property="og:description" content="Take a virtual tour of IDC Grand. Explore our beautiful restaurant interiors and elegant banquet hall setups." />
        <meta property="og:image" content="https://idcgrand.in/images/idc-main-board/20260724_162411.jpg" />
        <meta property="og:type" content="website" />
      </Helmet>

      <header className="page-header gallery-bg">
        <motion.div 
          className="header-content"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
        >
          <h1>Photo Gallery</h1>
          <p>Take a visual tour of our restaurant and banquet hall.</p>
        </motion.div>
      </header>

      <section className="gallery-section">
        <div className="container">
          <motion.div 
            className="gallery-grid"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {galleryImages.map((img, index) => (
              <GalleryItem key={index} img={img} onClick={() => openLightbox(img)} />
            ))}
          </motion.div>
        </div>
      </section>

      <AnimatePresence>
        {selectedImage && (
          <motion.div 
            className="lightbox"
            style={{ backgroundColor: dominantColor, transition: 'background-color 0.5s ease' }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeLightbox}
          >
            <button className="lightbox-close" onClick={closeLightbox}>
              <X size={32} />
            </button>
            <motion.img 
              layoutId={`img-${selectedImage.src}`}
              src={selectedImage.src} 
              alt={selectedImage.alt}
              onClick={(e) => e.stopPropagation()}
            />
            <div className="lightbox-caption">
              {selectedImage.alt}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </AnimatedPage>
  );
};

export default GalleryPage;
