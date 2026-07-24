// Matrix Background
const canvas = document.getElementById('matrix-bg');
const ctx = canvas.getContext('2d');

let width, height;
function resizeCanvas() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%^&*()_+-=[]{}|;:,.<>/?アィゥェォ';
const fontSize = 16;
const columns = width / fontSize;
const drops = Array(Math.floor(columns)).fill(1);

function drawMatrix() {
    ctx.fillStyle = 'rgba(15, 23, 42, 0.12)';
    ctx.fillRect(0, 0, width, height);
    ctx.fillStyle = '#38bdf8';
    ctx.font = `${fontSize}px monospace`;
    for (let i = 0; i < drops.length; i++) {
        const text = chars[Math.floor(Math.random() * chars.length)];
        ctx.fillText(text, i * fontSize, drops[i] * fontSize);
        if (drops[i] * fontSize > height && Math.random() > 0.975) drops[i] = 0;
        drops[i]++;
    }
}
setInterval(drawMatrix, 35);

// Theme Toggle
const themeToggle = document.getElementById('theme-toggle');
if (localStorage.getItem('theme') === 'light') {
    document.body.classList.add('light');
    themeToggle.classList.replace('fa-moon', 'fa-sun');
}
themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('light');
    if (document.body.classList.contains('light')) {
        themeToggle.classList.replace('fa-moon', 'fa-sun');
        localStorage.setItem('theme', 'light');
    } else {
        themeToggle.classList.replace('fa-sun', 'fa-moon');
        localStorage.setItem('theme', 'dark');
    }
});

// Typing Effect
const texts = [
    "Full-Stack JavaScript ",
    "React & Node.js",
    "UI/UX Enthusiast"
];
let count = 0, index = 0;
function type() {
    const current = texts[count];
    document.getElementById('typing').textContent = current.slice(0, ++index);
    if (index === current.length) {
        count = (count + 1) % texts.length;
        index = 0;
        setTimeout(type, 1800);
    } else {
        setTimeout(type, 70);
    }
}
type();

// Projects Data
const projects = [
    {title:"Dental Clinic System", category:["fullstack"], img:"images/dental.png", link:"https://clinic-system-pied.vercel.app/"},
    {title:"MoaazStore E-commerce", category:["fullstack"], img:"images/store.png", link:"https://moaaz-store-1866.vercel.app/"},
    {title:"Apple Website Clone", category:["frontend"], img:"images/apple.png", link:"https://apple-project-weld.vercel.app/"},
    {title:"Natgas Complaints System", category:["fullstack"], img:"images/natgas.png", link:"https://natgas-project.vercel.app/"},
    {title:"MoaazVerse", category:["fullstack"], img:"images/moaazverse.png", link:"https://moaaz-verse-kl4j.vercel.app/"},
    {title:"Salary Sheet - GAS Serve", category:["backend"], img:"images/gasServe.png", link:"https://gas-serve-kodh.vercel.app/"},
    {title:"MoaazChat", category:["fullstack"], img:"images/moaazchat.png", link:"https://moaaz-chat.vercel.app/"},
    {title:"Khedmaty - Services Platform", category:["fullstack"], img:"images/khedmaty.png", link:"https://khadamaty-kappa.vercel.app/"}
];

function renderProjects(filter = 'all') {
    const container = document.getElementById('projects-container');
    container.innerHTML = '';
    const filtered = filter === 'all' ? projects : projects.filter(p => p.category.includes(filter));
    filtered.forEach(p => {
        const card = document.createElement('div');
        card.className = 'card';
        card.innerHTML = `
            <img src="${p.img}" alt="${p.title}">
            <div class="card-content" style="padding:25px;">
                <h3>${p.title}</h3>
                <p>Professional ${p.category.join(' & ')} project</p>
                <a href="${p.link}" target="_blank" class="btn" style="margin-top:15px;display:inline-block;">Live Demo</a>
            </div>
        `;
        container.appendChild(card);
    });
}
renderProjects();

// Filter Buttons
document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        renderProjects(btn.dataset.filter);
    });
});

// Mobile Menu
document.getElementById('hamburger').addEventListener('click', () => {
    document.getElementById('nav-menu').classList.toggle('active');
});

// Language Toggle
const translations = {
    en:{about:'About',education:'Education',experience:'Experience',projects:'Projects',skills:'Skills',contact:'Contact'},
    ar:{about:'من أنا',education:'التعليم',experience:'الخبرات',projects:'المشاريع',skills:'المهارات',contact:'التواصل'}
};
document.getElementById('lang-toggle').addEventListener('click', () => {
    const isAr = document.documentElement.lang === 'ar';
    document.documentElement.lang = isAr ? 'en' : 'ar';
    document.getElementById('lang-toggle').textContent = isAr ? 'AR' : 'EN';
});

// Scroll Fade-In
const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('show');
        }
    });
}, { threshold: 0.15 });

document.querySelectorAll('.fade').forEach(el => observer.observe(el));

// =====================================================
// Skills Marquee - two rows, icons via devicon / font-awesome
// Edit this list any time you add/remove a skill.
// type: "devicon" uses devicon.min.css classes, "fa" uses font-awesome
// =====================================================
const skillsRow1 = [
    { name: "React",        icon: "devicon-react-original colored",       type: "devicon" },
    { name: "Vite",         icon: "devicon-vitejs-plain colored",         type: "devicon" },
    { name: "Axios",        icon: "fa-solid fa-arrow-right-arrow-left",   type: "fa" },
    { name: "React Router", icon: "devicon-react-original colored",       type: "devicon" },
    { name: "HTML5",        icon: "devicon-html5-plain colored",          type: "devicon" },
    { name: "CSS3",         icon: "devicon-css3-plain colored",           type: "devicon" },
    { name: "JavaScript",   icon: "devicon-javascript-plain colored",     type: "devicon" },
];

const skillsRow2 = [
    { name: "Node.js",      icon: "devicon-nodejs-plain colored",         type: "devicon" },
    { name: "Express",      icon: "devicon-express-original",             type: "devicon" },
    { name: "SQLite",       icon: "devicon-sqlite-plain colored",         type: "devicon" },
    { name: "SQL",          icon: "fa-solid fa-database",                 type: "fa" },
    { name: "Firebase",     icon: "devicon-firebase-plain colored",       type: "devicon" },
    { name: "VS Code",      icon: "devicon-vscode-plain colored",         type: "devicon" },
    { name: "Postman",      icon: "devicon-postman-plain colored",        type: "devicon" },
    { name: "Git",          icon: "devicon-git-plain colored",            type: "devicon" },
];

function buildSkillChip(skill) {
    const chip = document.createElement('div');
    chip.className = 'skill-chip';
    const iconEl = skill.type === 'fa'
        ? `<i class="${skill.icon}"></i>`
        : `<span class="devicon-wrap"><i class="${skill.icon}"></i></span>`;
    chip.innerHTML = `${iconEl}<span>${skill.name}</span>`;
    return chip;
}

function renderSkillsTrack(trackId, skillsList) {
    const track = document.getElementById(trackId);
    if (!track) return;
    // Duplicate the list so the marquee loops seamlessly (translateX -50%)
    const doubled = [...skillsList, ...skillsList];
    doubled.forEach(skill => track.appendChild(buildSkillChip(skill)));
}

renderSkillsTrack('skills-track-1', skillsRow1);
renderSkillsTrack('skills-track-2', skillsRow2);
