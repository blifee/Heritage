import React, { useState } from 'react';

const styles = `
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }

  body {
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen', 'Ubuntu', 'Cantarell', sans-serif;
  }

  .find-cooler-section {
    padding: 3rem 1rem;
    background:"src/images/last.png"
  }

  .container {
    max-width: 1400px;
    margin: 0 auto;
  }

  .section-title {
    text-align: center;
    font-size: 2.5rem;
    font-weight: 700;
    color: #1f2937;
    margin-bottom: 2rem;
  }

  .shop-container {
    background: linear-gradient(135deg, #dbeafe 0%, #bfdbfe 100%);
    border-radius: 1.5rem;
    padding: 3rem;
    position: relative;
    overflow: hidden;
  }

  .shop-header {
    font-size: 2rem;
    font-weight: 700;
    color: #1f2937;
    margin-bottom: 2.5rem;
  }

  .selection-row {
    display: flex;
    align-items: center;
    gap: 1.5rem;
    margin-bottom: 2rem;
  }

  .step-number {
    width: 3rem;
    height: 3rem;
    background: #3b82f6;
    color: white;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 1.5rem;
    font-weight: 700;
    flex-shrink: 0;
  }

  .selection-label {
    min-width: 200px;
  }

  .label-text {
    font-size: 0.875rem;
    color: #4b5563;
    margin-bottom: 0.25rem;
  }

  .label-title {
    font-size: 1.5rem;
    font-weight: 700;
    color: #1f2937;
  }

  .options-container {
    display: flex;
    gap: 1rem;
    flex-wrap: wrap;
    flex: 1;
  }

  .option-button {
    padding: 1.25rem 2rem;
    background: white;
    border: 2px solid transparent;
    border-radius: 0.75rem;
    font-size: 1.125rem;
    font-weight: 600;
    color: #1f2937;
    cursor: pointer;
    transition: all 0.3s ease;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
  }

  .option-button:hover {
    border-color: #3b82f6;
    transform: translateY(-2px);
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
  }

  .option-button.active {
    background: white;
    border-color: #2563eb;
    color: #2563eb;
    box-shadow: 0 4px 12px rgba(37, 99, 235, 0.2);
  }

  .option-button.disabled {
    background: #f3f4f6;
    color: #d1d5db;
    cursor: not-allowed;
    border-color: transparent;
  }

  .option-button.disabled:hover {
    transform: none;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
  }

  .submit-row {
    display: flex;
    align-items: center;
    gap: 1.5rem;
  }

  .find-button {
    padding: 1rem 3rem;
    background: #2563eb;
    color: white;
    border: none;
    border-radius: 0.5rem;
    font-size: 1.125rem;
    font-weight: 700;
    cursor: pointer;
    transition: all 0.3s ease;
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  }

  .find-button:hover {
    background: #1d4ed8;
    transform: translateY(-2px);
    box-shadow: 0 6px 12px rgba(0, 0, 0, 0.15);
  }

  .background-image {
    position: absolute;
    right: 0;
    bottom: 0;
    width: 45%;
    height: 100%;
    // background-image: url('https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&q=80');
    background-size: cover;
    background-position: center;
    opacity: 0.9;
    border-radius: 0 1.5rem 1.5rem 0;
  }



  .cooler-unit {
    background: linear-gradient(to bottom, #1f2937 0%, #111827 100%);
    border-radius: 1rem 1rem 0.5rem 0.5rem;
    box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.5);
    overflow: hidden;
  }

  .cooler-top {
    padding: 1rem;
    display: flex;
    justify-content: center;
    gap: 1rem;
    background: #374151;
  }

  .cooler-control {
    width: 2rem;
    height: 2rem;
    background: #1f2937;
    border-radius: 50%;
    border: 2px solid #4b5563;
    box-shadow: inset 0 2px 4px rgba(0, 0, 0, 0.3);
  }

  .cooler-display {
    background: #1f2937;
    padding: 1rem;
    margin: 0.75rem;
    border-radius: 0.5rem;
    display: flex;
    justify-content: center;
    align-items: center;
  }

  .cooler-grille {
    display: grid;
    grid-template-columns: repeat(8, 1fr);
    gap: 0.25rem;
    width: 100%;
  }

  .grille-line {
    width: 100%;
    height: 2.5rem;
    background: linear-gradient(to bottom, #6b7280 0%, #9ca3af 50%, #6b7280 100%);
    border-radius: 1px;
  }

  .cooler-base {
    background: linear-gradient(to bottom, #d1d5db 0%, #9ca3af 100%);
    padding: 0.75rem 1rem;
  }

  .base-panel {
    display: flex;
    justify-content: space-around;
    gap: 0.5rem;
  }

  .base-button {
    width: 2.5rem;
    height: 1rem;
    background: #4b5563;
    border-radius: 0.25rem;
    box-shadow: inset 0 2px 4px rgba(0, 0, 0, 0.3);
  }

  .cooler-stand {
    background: linear-gradient(to bottom, #e5e7eb 0%, #d1d5db 100%);
    height: 1.5rem;
    border-radius: 0 0 0.5rem 0.5rem;
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.2);
  }

  @media (max-width: 1024px) {
    .background-image {
      opacity: 0.4;
    }

    .cooler-product-overlay {
      display: none;
    }

    .selection-row {
      flex-wrap: wrap;
    }
  }

  @media (max-width: 768px) {
    .shop-container {
      padding: 2rem 1.5rem;
    }

    .section-title {
      font-size: 2rem;
    }

    .shop-header {
      font-size: 1.5rem;
    }

    .selection-label {
      min-width: auto;
    }

    .label-title {
      font-size: 1.25rem;
    }

    .option-button {
      padding: 1rem 1.5rem;
      font-size: 1rem;
    }

    .background-image {
      width: 100%;
      opacity: 0.2;
    }
  }
`;

const FindMyCooler = () => {
  const [roomSize, setRoomSize] = useState('Work from Home');
  const [priceRange, setPriceRange] = useState('All');
  const [resultCount, setResultCount] = useState(0);

  const handleFind = () => {
    // Simulate finding coolers
    setResultCount(Math.floor(Math.random() * 50) + 1);
  };

  return (
    <>
      <style>{styles}</style>
      <div className="find-cooler-section">
        <div className="container">
          <h2 className="section-title">Find My Cooler</h2>
          
          <div className="shop-container">
            <div className="background-image"></div>
            
            <h3 className="shop-header">Shop By Interest</h3>
            
            {/* Room Size Selection */}
            <div className="selection-row">
              <div className="step-number">1</div>
              <div className="selection-label">
                <div className="label-text">Select</div>
                <div className="label-title">Room Size</div>
              </div>
              <div className="options-container">
                <button 
                  className={`option-button ${roomSize === 'Work from Home' ? 'active' : ''}`}
                  onClick={() => setRoomSize('Work from Home')}
                >
                  Work from Home
                </button>
                <button 
                  className={`option-button ${roomSize === 'Bada Cooler' ? 'active' : ''}`}
                  onClick={() => setRoomSize('Bada Cooler')}
                >
                  Bada Cooler
                </button>
                <button 
                  className={`option-button ${roomSize === 'Industrial and Commercial' ? 'active' : ''}`}
                  onClick={() => setRoomSize('Industrial and Commercial')}
                >
                  Industrial and Commercial
                </button>
              </div>
            </div>

            {/* Price Range Selection */}
            <div className="selection-row">
              <div className="step-number">2</div>
              <div className="selection-label">
                <div className="label-text">Select</div>
                <div className="label-title">Price Range</div>
              </div>
              <div className="options-container">
                <button 
                  className={`option-button ${priceRange === 'All' ? 'active' : ''}`}
                  onClick={() => setPriceRange('All')}
                >
                  All
                </button>
                <button 
                  className={`option-button ${priceRange === 'Below ₹10,000' ? 'active' : ''}`}
                  onClick={() => setPriceRange('Below ₹10,000')}
                >
                  Below ₹10,000
                </button>
                <button 
                  className="option-button disabled"
                  disabled
                >
                  Above ₹10,000
                </button>
              </div>
            </div>

            {/* Find Button */}
            <div className="submit-row">
              <div className="step-number">3</div>
              <button className="find-button" onClick={handleFind}>
                Find My Cooler ({resultCount})
              </button>
            </div>

            
          </div>
        </div>
      </div>
    </>
  );
};

export default FindMyCooler;