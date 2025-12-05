// src/components/BackToTop.jsx
import React, { useEffect, useState } from 'react';
import './backToTop.css'

const BackToTop = () => {
  const [visible, setVisible] = useState(false);

  // Show button after scrolling down
  useEffect(() => {
    const toggleVisibility = () => {
      if (window.pageYOffset > 300) {
        setVisible(true);
      } else {
        setVisible(false);
      }
    };

    window.addEventListener('scroll', toggleVisibility);
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  // Scroll to top on click
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <button
    onClick={scrollToTop}
    className={`back-to-top ${visible ? 'show' : ''}`}
  >
    <span className="back-to-top-arrow">↑</span>
    <span className="back-to-top-label">
  <span>T</span>
  <span>O</span>
  <span>P</span>
</span>
  </button>
  );
};

export default BackToTop;
