'use client';

import { Categories } from '../types';
import { useState } from 'react';

interface WeightCustomizerProps {
  categories: Categories;
  onWeightChange: (categoryKey: string, newWeight: number) => void;
  onReset: () => void;
}

export default function WeightCustomizer({ 
  categories, 
  onWeightChange,
  onReset 
}: WeightCustomizerProps) {
  const [inputValues, setInputValues] = useState<{ [key: string]: string }>(() => {
    const initial: { [key: string]: string } = {};
    Object.keys(categories).forEach(key => {
      initial[key] = categories[key].weight.toString();
    });
    return initial;
  });

  const handleInputChange = (categoryKey: string, value: string) => {
    setInputValues(prev => ({
      ...prev,
      [categoryKey]: value
    }));
  };

  const handleInputBlur = (categoryKey: string, value: string) => {
    const numValue = parseFloat(value);
    
    if (isNaN(numValue) || numValue < 0) {
      // Reset to current category weight if invalid
      setInputValues(prev => ({
        ...prev,
        [categoryKey]: categories[categoryKey].weight.toString()
      }));
    } else {
      // Update the weight
      const clampedValue = Math.min(10, Math.max(0, numValue));
      onWeightChange(categoryKey, clampedValue);
      setInputValues(prev => ({
        ...prev,
        [categoryKey]: clampedValue.toString()
      }));
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>, categoryKey: string) => {
    if (e.key === 'Enter') {
      handleInputBlur(categoryKey, inputValues[categoryKey]);
    }
  };

  const handleReset = () => {
    onReset();
    // Update input values to reflect reset weights
    const resetValues: { [key: string]: string } = {};
    Object.keys(categories).forEach(key => {
      resetValues[key] = categories[key].weight.toString();
    });
    setInputValues(resetValues);
  };

  return (
    <div className="weight-customizer">
      <div className="weight-header">
        <h3>Customise Category Weights</h3>
        <button onClick={handleReset} className="reset-button">
          Reset to Default (3:2:1:1:1)
        </button>
      </div>
      <p className="weight-description">
        Adjust the importance of each category in the matching algorithm. Higher weights mean that category has more influence on the results. Enter values between 0 and 10.
      </p>
      
      <div className="weight-controls">
        {Object.keys(categories).map(categoryKey => {
          const category = categories[categoryKey];
          return (
            <div key={categoryKey} className="weight-control-item">
              <div className="weight-label">
                <span className="category-name">{category.name}</span>
                <div className="weight-input-container">
                  <label htmlFor={`weight-${categoryKey}`} className="input-label">
                    Weight:
                  </label>
                  <input
                    id={`weight-${categoryKey}`}
                    type="number"
                    min="0"
                    max="10"
                    step="0.5"
                    value={inputValues[categoryKey]}
                    onChange={(e) => handleInputChange(categoryKey, e.target.value)}
                    onBlur={(e) => handleInputBlur(categoryKey, e.target.value)}
                    onKeyPress={(e) => handleKeyPress(e, categoryKey)}
                    className="weight-input"
                  />
                </div>
              </div>
              <div className="weight-info">
                <span className="weight-hint">
                  Current: <strong>{category.weight}</strong> (Range: 0-10)
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}