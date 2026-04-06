import React, { useState } from 'react';

const ImageGallery = () => {
  // Array of image data (using placeholder images for demonstration)
  const images = [
    { id: 1, url: 'https://picsum.photos/id/10/600/400', thumb: 'https://picsum.photos/id/10/150/100', alt: 'Sea' },
    { id: 2, url: 'https://picsum.photos/id/20/600/400', thumb: 'https://picsum.photos/id/20/150/100', alt: 'Laptop' },
    { id: 3, url: 'https://picsum.photos/id/30/600/400', thumb: 'https://picsum.photos/id/30/150/100', alt: 'Coffee' },
    { id: 4, url: 'https://picsum.photos/id/40/600/400', thumb: 'https://picsum.photos/id/40/150/100', alt: 'Forest' }
  ];

  // State to track the currently selected image for preview
  const [selectedImage, setSelectedImage] = useState(images[0].url);

  // CSS Styles (Flexbox, Transitions, and Layout)
  const styles = {
    container: { textAlign: 'center', padding: '20px', fontFamily: 'Arial, sans-serif' },
    previewContainer: { marginBottom: '20px', transition: 'all 0.5s ease' },
    previewImg: { width: '100%', maxWidth: '600px', borderRadius: '10px', boxShadow: '0 8px 16px rgba(0,0,0,0.2)' },
    thumbnailGrid: { display: 'flex', justifyContent: 'center', gap: '15px', flexWrap: 'wrap' },
    thumbnail: { 
      cursor: 'pointer', 
      borderRadius: '5px', 
      border: '3px solid transparent', 
      transition: 'transform 0.3s, border-color 0.3s' 
    },
    activeThumbnail: { borderColor: '#61dafb', transform: 'scale(1.1)' }
  };

  return (
    <div style={styles.container}>
      <h2>Interactive Photo Gallery</h2>

      {/* Large Preview Area */}
      <div style={styles.previewContainer}>
        <img src={selectedImage} alt="Preview" style={styles.previewImg} />
      </div>

      {/* Thumbnail List using map() */}
      <div style={styles.thumbnailGrid}>
        {images.map((img) => (
          <img 
            key={img.id} // Essential for list rendering optimization
            src={img.thumb} 
            alt={img.alt}
            onClick={() => setSelectedImage(img.url)} // Event handling
            style={{
              ...styles.thumbnail,
              ...(selectedImage === img.url ? styles.activeThumbnail : {})
            }}
          />
        ))}
      </div>
    </div>
  );
};

export default ImageGallery;
