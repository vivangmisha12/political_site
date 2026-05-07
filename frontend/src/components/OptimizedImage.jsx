import React, { useState } from 'react';

const OptimizedImage = ({ src, alt, className = "", ...props }) => {
    const [isLoaded, setIsLoaded] = useState(false);

    return (
        <div className={`optimized-image-container ${isLoaded ? 'is-loaded' : 'is-loading'}`} 
             style={{ 
                 position: 'relative', 
                 overflow: 'hidden',
                 backgroundColor: '#f0f0f0'
             }}>
            
            {/* Blur Placeholder */}
            {!isLoaded && (
                <div className="image-placeholder" style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    width: '100%',
                    height: '100%',
                    filter: 'blur(20px)',
                    transform: 'scale(1.1)',
                    backgroundColor: '#e0e0e0',
                    zIndex: 1
                }} />
            )}

            <img
                src={src}
                alt={alt}
                className={`${className}`}
                onLoad={() => setIsLoaded(true)}
                loading="lazy"
                style={{
                    display: 'block',
                    width: '100%',
                    height: 'auto',
                    opacity: isLoaded ? 1 : 0,
                    transition: 'opacity 0.6s ease-in-out',
                    zIndex: 2,
                    position: 'relative'
                }}
                {...props}
            />
        </div>
    );
};

export default OptimizedImage;
