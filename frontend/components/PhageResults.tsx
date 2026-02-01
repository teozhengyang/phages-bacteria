'use client';

import { PhageMatch } from '../types';

interface PhageResultsProps {
  results: PhageMatch[] | null;
}

export default function PhageResults({ results }: PhageResultsProps) {
  if (!results || results.length === 0) {
    return (
      <div className="results-section">
        <h2>Results</h2>
        <div className="no-results">
          No matching phages found. Try selecting different characteristics.
        </div>
      </div>
    );
  }

  return (
    <div className="results-section">
      <h2>Matching Phages (Ranked by Likelihood)</h2>
      <p style={{ marginBottom: '20px', color: '#666' }}>
        Found {results.length} phage{results.length !== 1 ? 's' : ''} that may affect this bacteria.
      </p>

      {results.map((result, index) => (
        <div key={result.name} className="phage-card">
          <div className="phage-header">
            <div className="phage-name">{result.name}</div>
            <div className="phage-rank">Rank #{index + 1}</div>
          </div>
          
          <div className="phage-score">
            Match Score: {result.score} points
          </div>

          <div className="match-details">
            <h4>Matching Categories:</h4>
            <ul>
              {result.matchedCategories.map((cat, idx) => (
                <li key={idx}>
                  <strong>{cat.category}</strong>: {cat.matchCount} match{cat.matchCount !== 1 ? 'es' : ''} 
                  ({cat.score} points, weight: {cat.weight}) - {cat.matched.join(', ')}
                </li>
              ))}
            </ul>
          </div>
        </div>
      ))}
    </div>
  );
}