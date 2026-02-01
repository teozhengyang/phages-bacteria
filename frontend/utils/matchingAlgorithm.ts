import { phageData } from '../data/phageData';
import { BacteriaProfile, PhageMatch, Categories, CategoryKey } from '../types';

export function calculatePhageMatches(
  bacteriaProfile: BacteriaProfile,
  categories: Categories
): PhageMatch[] {
  const results: PhageMatch[] = [];

  // Iterate through each phage
  Object.keys(phageData).forEach(phageName => {
    const phage = phageData[phageName];
    let totalScore = 0;
    const matchedCategories: PhageMatch['matchedCategories'] = [];

    // Check each category
    Object.keys(categories).forEach(categoryKey => {
      const key = categoryKey as CategoryKey;
      const categoryWeight = categories[key].weight;
      const bacteriaValues = bacteriaProfile[key] || [];
      const phageValues = phage[key] || [];

      // Count matches
      let matches = 0;
      bacteriaValues.forEach(bacteriaValue => {
        if (phageValues.includes(bacteriaValue)) {
          matches++;
        }
      });

      if (matches > 0) {
        const categoryScore = matches * categoryWeight;
        totalScore += categoryScore;
        matchedCategories.push({
          category: categories[key].name,
          matchCount: matches,
          score: categoryScore,
          weight: categoryWeight,
          matched: bacteriaValues.filter(v => phageValues.includes(v))
        });
      }
    });

    if (totalScore > 0) {
      results.push({
        name: phageName,
        score: totalScore,
        matchedCategories
      });
    }
  });

  // Sort by score (descending)
  results.sort((a, b) => b.score - a.score);

  return results;
}