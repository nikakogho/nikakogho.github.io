// Keep the supplied order within each year and category until finish dates are available.
// See READING-SOURCES.md for titles and bylines. Subjects determine spine colors only.
type Subject = 'fantasy' | 'scifi' | 'visionary' | 'reasoning' | 'ai' | 'technology' | 'history' | 'thriller' | 'neuroscience' | 'robotics' | 'biotech' | 'biology' | 'software'
type Shelf = {
  label: string
  titles: {title: string, author: string, subject: Subject, scifi?: boolean}[]
}

export const readingList: Shelf[] = [
  {
    label: 'Reading now',
    titles: [
      {title: 'Harry Potter and the Methods of Rationality', author: 'Eliezer Yudkowsky', subject: 'fantasy'},
      {title: 'The Infinite and The Divine', author: 'Robert Rath', subject: 'scifi', scifi: true},
      {title: 'The Three-Body Problem', author: 'Cixin Liu', subject: 'scifi', scifi: true},
    ],
  },
  {
    label: 'Books I read in 2026',
    titles: [
      {title: 'Reality+', author: 'David J. Chalmers', subject: 'visionary'},
      {title: 'Optimism One', author: 'F. M. Esfandiary', subject: 'visionary'},
      {title: 'Rationality: From AI to Zombies', author: 'Eliezer Yudkowsky', subject: 'reasoning'},
      {title: 'Life 3.0', author: 'Max Tegmark', subject: 'ai'},
      {title: 'The Master and Margarita', author: 'Mikhail Bulgakov', subject: 'fantasy'},
      {title: 'Mind Children', author: 'Hans Moravec', subject: 'visionary'},
      {title: 'Accelerando', author: 'Charles Stross', subject: 'scifi', scifi: true},
      {title: 'Fun Theory', author: 'Eliezer Yudkowsky', subject: 'visionary'},
      {title: 'Deep Utopia', author: 'Nick Bostrom', subject: 'visionary'},
      {title: 'More Everything Forever', author: 'Adam Becker', subject: 'technology'},
      {title: 'If Anyone Builds It, Everyone Dies', author: 'Eliezer Yudkowsky & Nate Soares', subject: 'ai'},
      {title: 'The Book of Why', author: 'Judea Pearl & Dana Mackenzie', subject: 'reasoning'},
      {title: 'Sapiens', author: 'Yuval Noah Harari', subject: 'history'},
      {title: 'Origin', author: 'Dan Brown', subject: 'scifi', scifi: true},
      {title: 'Permutation City', author: 'Greg Egan', subject: 'scifi', scifi: true},
      {title: 'Inadequate Equilibria', author: 'Eliezer Yudkowsky', subject: 'reasoning'},
    ],
  },
  {
    label: 'Books I read in 2025',
    titles: [
      {title: 'Frankenstein', author: 'Mary Shelley', subject: 'scifi', scifi: true},
      {title: 'The Hitchhiker’s Guide to the Galaxy', author: 'Douglas Adams', subject: 'scifi', scifi: true},
      {title: 'Do Androids Dream of Electric Sheep?', author: 'Philip K. Dick', subject: 'scifi', scifi: true},
      {title: 'Engines of Creation', author: 'K. Eric Drexler', subject: 'visionary'},
      {title: 'Radical Abundance', author: 'K. Eric Drexler', subject: 'visionary'},
      {title: 'The Singularity Is Nearer', author: 'Ray Kurzweil', subject: 'visionary'},
      {title: 'Superintelligence', author: 'Nick Bostrom', subject: 'visionary'},
      {title: 'Lifespan: Why We Age—and Why We Don’t Have To', author: 'David Sinclair & Matthew D. LaPlante', subject: 'visionary'},
      {title: 'Neuroscience: Exploring the Brain', author: 'Mark F. Bear, Barry W. Connors & Michael A. Paradiso', subject: 'neuroscience'},
      {title: 'Introduction to AI Robotics', author: 'Robin R. Murphy', subject: 'robotics'},
      {title: 'Principles of Building AI Agents', author: 'Sam Bhagwat', subject: 'ai'},
    ],
  },
  {
    label: 'Books I read before 2025',
    titles: [
      {title: 'The Genesis Machine: Our Quest to Rewrite Life in the Age of Synthetic Biology', author: 'Amy Webb & Andrew Hessel', subject: 'biotech'},
      {title: 'Regenesis', author: 'George M. Church & Edward Regis', subject: 'biotech'},
      {title: 'Genentech: The Beginnings of Biotech', author: 'Sally Smith Hughes', subject: 'biotech'},
      {title: 'The Emperor of All Maladies', author: 'Siddhartha Mukherjee', subject: 'biology'},
      {title: 'How to Clone a Mammoth', author: 'Beth Shapiro', subject: 'biology'},
      {title: 'Foundation series', author: 'Isaac Asimov', subject: 'scifi', scifi: true},
      {title: 'Homo Deus', author: 'Yuval Noah Harari', subject: 'visionary'},
      {title: 'Designing Data-Intensive Applications', author: 'Martin Kleppmann', subject: 'software'},
      {title: 'Clean Code', author: 'Robert C. Martin', subject: 'software'},
    ],
  },
]

