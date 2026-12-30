export const skillCategories = [
  {
    name: 'Languages',
    items: ['C', 'Java', 'JavaScript', 'TypeScript'],
  },
  {
    name: 'Frontend',
    items: ['HTML5', 'CSS3', 'React.js', 'Next.js'],
  },
  {
    name: 'Backend',
    items: ['Spring Boot', 'Node.js', 'Express.js'],
  },
  {
    name: 'Databases',
    items: ['MySQL', 'MongoDB', 'PostgreSQL'],
  },
  {
    name: 'Cloud & DevOps',
    items: ['AWS', 'Docker', 'Kubernetes'],
  },
  {
    name: 'Tools',
    items: ['Git', 'GitHub', 'Figma', 'Photoshop', 'Blender', 'WordPress', 'Sketchup', 'Illustrator', 'Proteus'],
  },
]

export const allSkills = skillCategories.flatMap(cat =>
  cat.items.map(name => ({ name, cat: cat.name }))
)
