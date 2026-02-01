'use client';

import { useState } from 'react';
import { Categories, BacteriaProfile, CategoryKey } from '../types';

interface BacteriaFormProps {
  categories: Categories;
  onSubmit: (profile: BacteriaProfile) => void;
}

export default function BacteriaForm({ categories, onSubmit }: BacteriaFormProps) {
  const [formData, setFormData] = useState<BacteriaProfile>({
    morphotype: [],
    lyticAbility: [],
    subspecies: [],
    strains: [],
    infectivityCoverage: []
  });

  const handleCheckboxChange = (category: CategoryKey, value: string) => {
    setFormData(prev => {
      const currentValues = prev[category];
      const newValues = currentValues.includes(value)
        ? currentValues.filter(v => v !== value)
        : [...currentValues, value];
      
      return {
        ...prev,
        [category]: newValues
      };
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="form-section">
      <h2>Bacteria Characteristics</h2>
      <p style={{ marginBottom: '30px', color: '#666' }}>
        Select the characteristics of your bacteria. You can select multiple options for each category.
      </p>

      {Object.keys(categories).map(categoryKey => {
        const key = categoryKey as CategoryKey;
        const category = categories[key];
        return (
          <div key={key} className="category-group">
            <label>
              {category.name}
              <span className="weight-indicator">Weight: {category.weight}</span>
            </label>
            <div className="checkbox-group">
              {category.options.map(option => (
                <label key={option} className="checkbox-item">
                  <input
                    type="checkbox"
                    checked={formData[key].includes(option)}
                    onChange={() => handleCheckboxChange(key, option)}
                  />
                  <span>{option}</span>
                </label>
              ))}
            </div>
          </div>
        );
      })}

      <button type="submit" className="submit-button">
        Find Matching Phages
      </button>
    </form>
  );
}