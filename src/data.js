import { createElement } from 'react'
import scedexa from './assets/scedexa.png'
import fixly from './assets/fixly.svg'
import { SiCloudflare, SiRender, SiNetlify, SiOpenjdk, SiFramer, SiPython, SiReact, SiVuedotjs, SiNextdotjs, SiNodedotjs, SiExpress, SiMongodb, SiJavascript, SiTailwindcss, SiFlask, SiPostgresql, SiRedis, SiExpo, SiScikitlearn, SiNpm, SiGit, SiGithub, SiHtml5, SiCss, SiSass, SiBootstrap, SiSqlite, SiMongoose, SiJsonwebtokens, SiVite, SiCelery, SiSocketdotio, SiWebrtc, SiJquery, SiNumpy, SiPandas, SiDocker, SiVercel, SiMui, SiChartdotjs, SiPassport, SiCloudinary, SiFastapi } from 'react-icons/si'

export const email = 'gayasal2196@gmail.com'
export const github = 'https://github.com/GayathriSalini'
export const linkedin = 'https://linkedin.com/in/gayathri-salini'
const repo = (name) => `${github}/${name}`

// your own product logos, used like the other icons
const logo = (src) => () => createElement('img', { src, alt: '' })

// [name, icon, brand colour]
export const stack = [
  ['Python', SiPython, '#4b8bbe'],
  ['Scedexa', logo(scedexa)],
  ['React', SiReact, '#61dafb'],
  ['Vue.js', SiVuedotjs, '#4fc08d'],
  ['Next.js', SiNextdotjs, '#faf9f5'],
  ['Node.js', SiNodedotjs, '#5fa04e'],
  ['Express', SiExpress, '#faf9f5'],
  ['MongoDB', SiMongodb, '#47a248'],
  ['JavaScript', SiJavascript, '#f7df1e'],
  ['Fixly', logo(fixly)],
  ['Tailwind CSS', SiTailwindcss, '#06b6d4'],
  ['Flask', SiFlask, '#faf9f5'],
  ['PostgreSQL', SiPostgresql, '#699eca'],
  ['Redis', SiRedis, '#ff4438'],
  ['Expo', SiExpo, '#faf9f5'],
  ['scikit-learn', SiScikitlearn, '#f7931e'],
  ['npm', SiNpm, '#e0484a'],
  ['Git', SiGit, '#f05032'],
  ['GitHub', SiGithub, '#faf9f5'],
  ['HTML5', SiHtml5, '#e34f26'],
  ['CSS', SiCss, '#8a6fd1'],
  ['Sass', SiSass, '#cc6699'],
  ['Bootstrap', SiBootstrap, '#8f5cf7'],
  ['SQLite', SiSqlite, '#5aa9e6'],
  ['Mongoose', SiMongoose, '#e0484a'],
  ['JWT', SiJsonwebtokens, '#faf9f5'],
  ['Vite', SiVite, '#9b7bff'],
  ['Celery', SiCelery, '#a5d76e'],
  ['Socket.IO', SiSocketdotio, '#faf9f5'],
  ['WebRTC', SiWebrtc, '#faf9f5'],
  ['jQuery', SiJquery, '#4aa3e0'],
  ['NumPy', SiNumpy, '#4dabcf'],
  ['pandas', SiPandas, '#8c7ae6'],
  ['Docker', SiDocker, '#2496ed'],
  ['Vercel', SiVercel, '#faf9f5'],
  ['Material UI', SiMui, '#2a9df4'],
  ['Chart.js', SiChartdotjs, '#ff6384'],
  ['Passport.js', SiPassport, '#34e27a'],
  ['Cloudinary', SiCloudinary, '#5b73e8'],
  ['FastAPI', SiFastapi, '#00b39f'],
  ['Cloudflare', SiCloudflare, '#f38020'],
  ['Render', SiRender, '#faf9f5'],
  ['Netlify', SiNetlify, '#00c7b7'],
  ['Java', SiOpenjdk, '#f89820'],
  ['Framer Motion', SiFramer, '#5b9dff'],
]

export const filters = ['All', 'Full-stack', 'AI and ML', 'Web']

// colour is one of the CSS pastel variables
export const projects = [
  ['G3-GPT', 'AI and ML', 'sage', 'AI chat with streaming replies and a web-search agent that cites its sources.', 'React · Node.js · OpenAI API · MongoDB', 'https://g3-gpt.vercel.app', repo('G3-GPT')],
  ['Price Studio', 'AI and ML', 'lavender', 'Heavy equipment resale price model on 138,701 sales. Kaggle RMSLE improved from 0.1910 to 0.1839.', 'LightGBM · CatBoost · FastAPI · Next.js', 'https://equipment-price-studio.vercel.app'],
  ['ROE Maze Agent', 'AI and ML', 'peach', 'Agent toolkit for a multiplayer maze exam that allowed AI. Placed in the top 10% of the class.', 'Python · WebSocket · pytest', null, repo('roe')],
  ['HOLA', 'Full-stack', 'sage', 'Video meetings with screen sharing, in-call chat and meeting history.', 'WebRTC · Socket.IO · React · MongoDB', 'https://hola-six-xi.vercel.app', repo('hola')],
  ['Summit', 'Full-stack', 'lavender', 'Trek booking and management with role-based access, background jobs and caching.', 'Vue 3 · Flask · Celery · Redis'],
  ['NHS Hospital Manager', 'Full-stack', 'peach', 'Hospital workflow and management platform with logins, a database and charts.', 'Flask · SQLAlchemy · SQLite · Bootstrap · Chart.js', null, repo('NHS-Hospital_Management_System')],
  ['Salon MCP', 'AI and ML', 'peach', 'Salon booking website with an MCP server that lets AI assistants check live availability.', 'Next.js · Node.js · MCP SDK'],
  ['StockLook', 'Full-stack', 'sage', 'Trading platform with separate landing and dashboard apps, orders, holdings and charts.', 'React · Express · MongoDB · Chart.js', 'https://stock-look.vercel.app', repo('StockLook')],
  ['Wanderlust', 'Web', 'lavender', 'Vacation rental listings with reviews, image uploads and maps.', 'Express · EJS · Passport.js · Mapbox', null, repo('WanderLust')],
  ['Salon', 'Web', 'peach', 'Responsive salon site with a multi-step booking flow and live price calculation.', 'HTML · SCSS · JavaScript · jQuery', 'https://ssloan.netlify.app', repo('Salon')],
]

export const skills = [
  ['Languages', ['Python', 'JavaScript', 'SQL', 'HTML5, CSS, SCSS']],
  ['Frontend and mobile', ['React.js, Next.js, Vue.js', 'React Native, Expo', 'Tailwind CSS, Bootstrap 5', 'Material UI, Chart.js']],
  ['Backend', ['Node.js, Express.js', 'Flask, Celery', 'JWT, Passport.js', 'REST APIs']],
  ['Data', ['MongoDB, PostgreSQL, SQLite', 'Redis', 'NumPy, SciPy, Matplotlib', 'Machine learning']],
  ['Leadership', ['Business and project management', 'Communication', 'Event and operations management']],
  ['Spoken', ['Malayalam (mother tongue)', 'English', 'Hindi']],
]

export const education = [
  ['2024 – Current', 'BS Data Science and Applications', 'Indian Institute of Technology, Madras'],
  ['2023 – 2024', 'Class XII · GPA 9/10', 'Kendriya Vidyalaya, Chenneerkara. Served as CCA Captain.'],
  ['2021 – 2022', 'Class X · GPA 8.9/10', 'Kendriya Vidyalaya, Chenneerkara'],
  ['Certification', 'AI & Entrepreneurship: Building a Successful AI-First Startup', 'Wadhwani School of Data Science & AI, IIT Madras'],
]
