// All personal details are kept here.
// To update the website, change only this file.

export const profile = {
  name: 'Pranavi',
  roles: ['Computer Science Student', 'Web Developer', 'AI Enthusiast'],
  intro: 'I am passionate about Software Development and Artificial Intelligence.',
  photo: '',   // put your photo in "public" folder and write 'profile.jpg'
  resume: '',  // put your resume in "public" folder and write 'resume.pdf'
  email: 'yourname@example.com',
  github: 'https://github.com/your-username',
  linkedin: 'https://www.linkedin.com/in/your-username',
}

export const about =
  'I am a B.Tech CSE (AIML) student. I enjoy learning new technologies and ' +
  'building small projects that solve real problems. My goal is to become a ' +
  'software developer.'

export const education = [
  { course: 'B.Tech CSE (AIML)', place: 'Your College Name', year: '20XX - 20XX', score: 'CGPA: X.X' },
  { course: 'Intermediate (MPC)', place: 'Your Junior College Name', year: '20XX - 20XX', score: 'Marks: XX%' },
  { course: 'School (SSC)', place: 'Your School Name', year: '20XX', score: 'GPA: X.X' },
]

// Keep only the skills you really know
export const skills = [
  { group: 'Programming', items: ['Java', 'Python'] },
  { group: 'Web Development', items: ['HTML', 'CSS', 'JavaScript', 'React'] },
  { group: 'Database', items: ['MySQL'] },
  { group: 'Tools', items: ['VS Code', 'Git', 'GitHub'] },
]

// Keep only the projects you really built
export const projects = [
  {
    title: 'Personal Portfolio Website',
    type: 'Web',
    description: 'A responsive website that shows my education, skills and projects.',
    tech: ['React', 'CSS'],
    link: 'https://github.com/your-username',
  },
  {
    title: 'Smart Student Attendance System',
    type: 'Software',
    description: 'A system to record and track student attendance.',
    tech: ['Java', 'MySQL'],
    link: 'https://github.com/your-username',
  },
  {
    title: 'Smart Timetable',
    type: 'Software',
    description: 'An app that helps to plan and view class timetables.',
    tech: ['Python'],
    link: 'https://github.com/your-username',
  },
]

// Add your certificates here. The section stays hidden while this list is empty.
// Example: { title: 'Python Basics', from: 'Infosys Springboard', year: '2026' }
export const certificates = []
