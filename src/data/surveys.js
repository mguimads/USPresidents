// Labels for the two published expert surveys. Full provenance: sources/surveys.json
export const APSA = { short: 'Expert survey 2024', name: 'Presidential Greatness Project 2024', of: 45 };
export const CSPAN = { short: 'C-SPAN 2021', name: 'C-SPAN Historians Survey 2021', of: 44 };
export const CSPAN_CATEGORIES = [
  ['publicPersuasion', 'Public persuasion'],
  ['crisisLeadership', 'Crisis leadership'],
  ['economicManagement', 'Economic management'],
  ['moralAuthority', 'Moral authority'],
  ['internationalRelations', 'International relations'],
  ['administrativeSkills', 'Administrative skills'],
  ['relationsWithCongress', 'Relations with Congress'],
  ['visionAgenda', 'Vision and agenda'],
  ['equalJustice', 'Pursued equal justice'],
  ['contextOfTimes', 'Performance in context'],
];
export const STANDINGS = ['Top quarter', 'Second quarter', 'Third quarter', 'Bottom quarter', 'Not yet rated'];
export const STANDING_STYLE = {
  'Top quarter': 'text-emerald-800 bg-emerald-50 border-emerald-200',
  'Second quarter': 'text-blue-800 bg-blue-50 border-blue-200',
  'Third quarter': 'text-amber-800 bg-amber-50 border-amber-200',
  'Bottom quarter': 'text-red-800 bg-red-50 border-red-200',
  'Not yet rated': 'text-gray-600 bg-gray-50 border-gray-200',
};
