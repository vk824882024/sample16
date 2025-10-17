import React, { useRef, useState } from 'react';

/**
 * A reusable component for a roulette-style spinner animation.
 */
const SpinnerWheel = () => {
  // 1. useRef for the DOM element (the spinner)
  const spinnerRef = useRef(null);
  
  // 2. useState for the animation object, so we can control it later
  const [animation, setAnimation] = useState(null);

  const handleSpin = () => {
    const spinnerElement = spinnerRef.current;

    if (!spinnerElement) return; // Exit if the ref isn't attached yet

    // 3. Stop any existing animation
    if (animation) {
      animation.cancel();
      // Important: don't setAnimation(null) yet, as we reuse the variable for the new animation.
    }

    // 4. Calculate the spin amount (multiple rotations + random landing spot)
    const randomDegrees = Math.random() * 360 + 1800;

    // 5. Start the animation using the Web Animations API
    const newAnimation = spinnerElement.animate(
      [
        { transform: 'rotate(0deg)' },
        { transform: `rotate(${randomDegrees}deg)` }
      ],
      {
        duration: 4000,
        // The bouncy/overshoot easing function
        easing: 'cubic-bezier(0.440, -0.205, 0.000, 1.130)',
        fill: 'forwards'
      }
    );
    
    // 6. Store the new animation object in state
    setAnimation(newAnimation);
  };

  return (
    <div>
      {/* The element to be animated. Attach the ref here. */}
      <div 
        className="spinner" 
        ref={spinnerRef} 
        style={{ /* Add base styling here, e.g., border, size */ }}
      >
        {/* Spinner content goes here */}
        🎯
      </div>

      {/* The button that triggers the spin. */}
      <button 
        id="spin-button" 
        onClick={handleSpin}
      >
        Spin Wheel!
      </button>
    </div>
  );
};

export default SpinnerWheel;