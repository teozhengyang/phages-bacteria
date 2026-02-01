'use client';

import { useState } from 'react';
import BacteriaForm from '../components/BacteriaForm';
import PhageResults from '../components/PhageResults';
import WeightCustomizer from '../components/WeightCustomizer';
import { calculatePhageMatches } from '../utils/matchingAlgorithm';
import { defaultCategories } from '../data/phageData';
import { Categories, BacteriaProfile, PhageMatch } from '../types';

export default function Home() {
  const [results, setResults] = useState<PhageMatch[] | null>(null);
  const [categories, setCategories] = useState<Categories>(defaultCategories);
  const [showWeightCustomizer, setShowWeightCustomizer] = useState(false);

  const handleFormSubmit = (bacteriaProfile: BacteriaProfile) => {
    const matches = calculatePhageMatches(bacteriaProfile, categories);
    setResults(matches);
  };

  const handleWeightChange = (categoryKey: string, newWeight: number) => {
    setCategories(prev => ({
      ...prev,
      [categoryKey]: {
        ...prev[categoryKey],
        weight: newWeight
      }
    }));
  };

  const handleResetWeights = () => {
    setCategories(defaultCategories);
  };

  return (
    <div className="container">
      <div className="header">
        <h1>Bacteria-Phages Detector</h1>
        <p>Predict which phages are most likely to affect your bacteria</p>
      </div>
      
      <div className="content">
        <button 
          onClick={() => setShowWeightCustomizer(!showWeightCustomizer)}
          className="toggle-weights-button"
        >
          {showWeightCustomizer ? 'Hide' : 'Customise'} Category Weights
        </button>

        {showWeightCustomizer && (
          <WeightCustomizer
            categories={categories}
            onWeightChange={handleWeightChange}
            onReset={handleResetWeights}
          />
        )}

        <BacteriaForm categories={categories} onSubmit={handleFormSubmit} />
        {results && <PhageResults results={results} />}
      </div>
    </div>
  );
}