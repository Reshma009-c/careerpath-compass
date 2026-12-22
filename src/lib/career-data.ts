export type Course = { id: string; title: string; category: string; lessons: string[]; description: string };
export type Career = { id: string; title: string; field: string; description: string; skills: string[] };
export type Question = { id: string; text: string; options: string[]; answer: number };
export type Attempt = { title: string; score: number; date: string };
export type State = { name: string; courses: Course[]; careers: Career[]; questions: Question[]; completed: string[]; attempts: Attempt[]; saved: string[]; resume: { name: string; email: string; education: string; skills: string; experience: string }; interviews: string[] };
export const initialState: State = {
 name: 'Alex', completed: ['web-0','web-1','web-2','python-0','python-1'], attempts: [], saved: [], interviews: [],
 resume: { name: 'Alex Morgan', email: 'alex@example.com', education: 'B.Tech in Computer Science | 2024–2028', skills: 'JavaScript, React, Python, SQL', experience: 'Built a student task management application with React.' },
 courses: [
 { id:'web', title:'Full Stack Web Development', category:'Development', description:'Build for the web, from your first page to a complete application.', lessons:['HTML & CSS fundamentals','JavaScript essentials','React components','APIs and data fetching','Build your portfolio'] },
 { id:'python', title:'Python for Data Science', category:'Data Science', description:'Turn raw data into meaningful insights with Python.', lessons:['Python fundamentals','Working with lists','NumPy and pandas','Data visualization','Your first analysis'] },
 { id:'dsa', title:'Data Structures & Algorithms', category:'Placement', description:'Strengthen your problem-solving skills for technical interviews.', lessons:['Arrays and complexity','Linked lists and stacks','Trees and graphs','Sorting and searching','Practice interview problems'] },
 { id:'school', title:'Explore Your Future', category:'School', description:'Discover your strengths, choose a stream, and explore higher education.', lessons:['Identify your interests','Science, commerce or humanities','Explore degrees and diplomas','Entrance exam planning','Create an education plan'] }
 ],
 careers: [
 { id:'software',title:'Software Developer',field:'Technology',description:'Create applications that solve real-world problems. A degree in computer science or a project-led learning path can get you started.',skills:['JavaScript','Problem solving','System design'] },
 { id:'data',title:'Data Scientist',field:'Data & Analytics',description:'Discover patterns in data and help organizations make informed decisions. Explore a degree in statistics, mathematics or computer science.',skills:['Python','Statistics','Machine learning'] },
 { id:'design',title:'UI/UX Designer',field:'Design & Creativity',description:'Design intuitive digital experiences. Build a portfolio through a design degree or hands-on design projects.',skills:['Figma','User research','Visual design'] }
 ],
 questions:[
 {id:'q1',text:'What is the next number in the sequence: 2, 4, 8, 16, …?',options:['18','24','32','64'],answer:2},
 {id:'q2',text:'A train travels 120 km in 2 hours. What is its average speed?',options:['40 km/h','60 km/h','80 km/h','120 km/h'],answer:1},
 {id:'q3',text:'Which data structure follows the Last In, First Out principle?',options:['Queue','Array','Stack','Tree'],answer:2},
 {id:'q4',text:'If 20% of a number is 50, what is the number?',options:['100','200','250','500'],answer:2},
 {id:'q5',text:'Which is used to style a web page?',options:['SQL','CSS','Python','Git'],answer:1}
 ]
};
export function scoreAnswers(questions: Question[], answers: number[]) { return questions.length ? Math.round(questions.filter((q,i)=>q.answer===answers[i]).length/questions.length*100) : 0; }
export function courseProgress(course: Course, completed: string[]) { return course.lessons.length ? Math.round(course.lessons.filter((_,i)=>completed.includes(`${course.id}-${i}`)).length/course.lessons.length*100) : 0; }
export function readState(): State { try { const raw=localStorage.getItem('careerpath-v1'); return raw ? {...initialState,...JSON.parse(raw)} : initialState; } catch { return initialState; } }
export function writeState(state: State) { localStorage.setItem('careerpath-v1',JSON.stringify(state)); }
export function metadata(title: string) { const description=`${title} — explore your future, develop your skills and prepare for your next opportunity with CareerPath.`; return {meta:[{title:`${title} | CareerPath`},{name:'description',content:description},{property:'og:title',content:`${title} | CareerPath`},{property:'og:description',content:description},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary_large_image'}]}; }
