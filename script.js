/* =============================================
   RAFIQ ANDE RAMA — Interactive Portfolio Engine
   ============================================= */

document.addEventListener('DOMContentLoaded', () => {

    // ─────────────────────────────────────
    // 1. CURSOR GLOW
    // ─────────────────────────────────────
    const cursorGlow = document.getElementById('cursorGlow');
    let mouseX = 0, mouseY = 0;

    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        cursorGlow.style.left = mouseX + 'px';
        cursorGlow.style.top = mouseY + 'px';
    });

    // ─────────────────────────────────────
    // 2. NAVIGATION
    // ─────────────────────────────────────
    const nav = document.getElementById('nav');
    const navToggle = document.getElementById('navToggle');
    const navLinks = document.getElementById('navLinks');
    const allNavLinks = document.querySelectorAll('.nav__link');

    // Scroll detection
    let lastScroll = 0;
    window.addEventListener('scroll', () => {
        const currentScroll = window.scrollY;
        nav.classList.toggle('nav--scrolled', currentScroll > 60);
        lastScroll = currentScroll;

        // Update active nav link
        const sections = document.querySelectorAll('.section, .hero');
        let current = '';
        sections.forEach(section => {
            const rect = section.getBoundingClientRect();
            if (rect.top <= 200) current = section.id;
        });
        allNavLinks.forEach(link => {
            link.classList.toggle('active', link.getAttribute('href') === '#' + current);
        });
    });

    // Mobile menu toggle
    navToggle.addEventListener('click', () => {
        navToggle.classList.toggle('active');
        navLinks.classList.toggle('active');
    });

    // Close menu on link click
    allNavLinks.forEach(link => {
        link.addEventListener('click', () => {
            navToggle.classList.remove('active');
            navLinks.classList.remove('active');
        });
    });

    // ─────────────────────────────────────
    // 3. HERO GREETING TYPING EFFECT
    // ─────────────────────────────────────
    const greetingEl = document.getElementById('heroGreeting');
    const greetings = [
        'Halo! Saya Rafiq Ande Rama.',
        'Fullstack Developer & AI Engineer.',
        'Building the future with code & AI.',
        'Welcome to my digital workspace.',
    ];
    let greetingIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    function typeGreeting() {
        const current = greetings[greetingIndex];

        if (!isDeleting) {
            greetingEl.textContent = current.substring(0, charIndex + 1);
            charIndex++;
            if (charIndex === current.length) {
                isDeleting = true;
                setTimeout(typeGreeting, 2500);
                return;
            }
        } else {
            greetingEl.textContent = current.substring(0, charIndex - 1);
            charIndex--;
            if (charIndex === 0) {
                isDeleting = false;
                greetingIndex = (greetingIndex + 1) % greetings.length;
            }
        }

        const speed = isDeleting ? 30 : 60;
        setTimeout(typeGreeting, speed);
    }

    typeGreeting();

    // ─────────────────────────────────────
    // 4. HERO CANVAS — NEURAL PARTICLE SYSTEM
    // ─────────────────────────────────────
    const canvas = document.getElementById('heroCanvas');
    const ctx = canvas.getContext('2d');
    let particles = [];
    let animFrame;

    function resizeCanvas() {
        canvas.width = canvas.offsetWidth * window.devicePixelRatio;
        canvas.height = canvas.offsetHeight * window.devicePixelRatio;
        ctx.scale(window.devicePixelRatio, window.devicePixelRatio);
    }
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    class Particle {
        constructor() {
            this.reset();
        }
        reset() {
            this.x = Math.random() * canvas.offsetWidth;
            this.y = Math.random() * canvas.offsetHeight;
            this.size = Math.random() * 2 + 0.5;
            this.speedX = (Math.random() - 0.5) * 0.4;
            this.speedY = (Math.random() - 0.5) * 0.4;
            this.opacity = Math.random() * 0.5 + 0.1;
            this.hue = Math.random() > 0.5 ? 180 : 270; // cyan or purple
            this.pulseSpeed = Math.random() * 0.02 + 0.005;
            this.pulsePhase = Math.random() * Math.PI * 2;
        }
        update() {
            this.x += this.speedX;
            this.y += this.speedY;
            this.pulsePhase += this.pulseSpeed;

            // Mouse repulsion
            const dx = this.x - mouseX;
            const dy = this.y - mouseY;
            const dist = Math.sqrt(dx * dx + dy * dy);
            if (dist < 150) {
                const force = (150 - dist) / 150 * 0.8;
                this.x += (dx / dist) * force;
                this.y += (dy / dist) * force;
            }

            // Wrap around
            const w = canvas.offsetWidth;
            const h = canvas.offsetHeight;
            if (this.x < -10) this.x = w + 10;
            if (this.x > w + 10) this.x = -10;
            if (this.y < -10) this.y = h + 10;
            if (this.y > h + 10) this.y = -10;
        }
        draw() {
            const pulse = Math.sin(this.pulsePhase) * 0.3 + 0.7;
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size * pulse, 0, Math.PI * 2);
            ctx.fillStyle = `hsla(${this.hue}, 100%, 70%, ${this.opacity * pulse})`;
            ctx.fill();
        }
    }

    // Init particles
    const particleCount = Math.min(Math.floor((canvas.offsetWidth * canvas.offsetHeight) / 6000), 200);
    for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle());
    }

    function drawConnections() {
        const maxDist = 120;
        for (let i = 0; i < particles.length; i++) {
            for (let j = i + 1; j < particles.length; j++) {
                const dx = particles[i].x - particles[j].x;
                const dy = particles[i].y - particles[j].y;
                const dist = Math.sqrt(dx * dx + dy * dy);
                if (dist < maxDist) {
                    const opacity = (1 - dist / maxDist) * 0.15;
                    ctx.beginPath();
                    ctx.moveTo(particles[i].x, particles[i].y);
                    ctx.lineTo(particles[j].x, particles[j].y);
                    ctx.strokeStyle = `rgba(0, 240, 255, ${opacity})`;
                    ctx.lineWidth = 0.5;
                    ctx.stroke();
                }
            }
        }
    }

    function animateParticles() {
        ctx.clearRect(0, 0, canvas.offsetWidth, canvas.offsetHeight);
        drawConnections();
        particles.forEach(p => {
            p.update();
            p.draw();
        });
        animFrame = requestAnimationFrame(animateParticles);
    }
    animateParticles();

    // ─────────────────────────────────────
    // 5. SCROLL REVEAL ANIMATIONS
    // ─────────────────────────────────────
    const revealElements = document.querySelectorAll('.reveal-up');

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.classList.add('revealed');
                }, index * 100);
                revealObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

    revealElements.forEach(el => revealObserver.observe(el));

    // ─────────────────────────────────────
    // 6. STAT COUNTERS
    // ─────────────────────────────────────
    const statCards = document.querySelectorAll('.stat-card');

    const statObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animated');
                const numEl = entry.target.querySelector('.stat-card__number');
                if (numEl) {
                    const target = parseInt(numEl.dataset.count);
                    animateCounter(numEl, target);
                }
                statObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    statCards.forEach(card => statObserver.observe(card));

    function animateCounter(el, target) {
        const duration = 1500;
        const start = performance.now();

        function tick(now) {
            const elapsed = now - start;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(2, -10 * progress);
            const current = Math.round(eased * target);
            el.textContent = current >= 1000 ? (current / 1000).toFixed(1) + 'k' : current + '+';
            if (progress < 1) requestAnimationFrame(tick);
        }
        requestAnimationFrame(tick);
    }

    // ─────────────────────────────────────
    // 7. SKILL RING ANIMATIONS
    // ─────────────────────────────────────
    const skillNodes = document.querySelectorAll('.skill-node');

    const skillObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const level = entry.target.dataset.level;
                entry.target.style.setProperty('--level', level);
                entry.target.classList.add('animated');
                skillObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.3 });

    skillNodes.forEach(node => skillObserver.observe(node));

    // ─────────────────────────────────────
    // 8. PROJECT FILTER
    // ─────────────────────────────────────
    const filterBtns = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filter = btn.dataset.filter;

            projectCards.forEach(card => {
                if (filter === 'all' || card.dataset.category === filter) {
                    card.classList.remove('hidden');
                    card.style.animation = 'fadeIn 0.4s ease forwards';
                } else {
                    card.classList.add('hidden');
                }
            });
        });
    });

    // ─────────────────────────────────────
    // 9. CONTACT FORM
    // ─────────────────────────────────────
    const contactForm = document.getElementById('contactForm');
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const btn = contactForm.querySelector('.btn');
        const originalText = btn.querySelector('.btn__text').textContent;
        btn.querySelector('.btn__text').textContent = '✓ Message Sent!';
        btn.style.background = 'linear-gradient(135deg, #27c93f, #00f0ff)';

        setTimeout(() => {
            btn.querySelector('.btn__text').textContent = originalText;
            btn.style.background = '';
            contactForm.reset();
        }, 3000);
    });

    // ─────────────────────────────────────
    // 10. TERMINAL ENGINE
    // ─────────────────────────────────────
    const terminal = document.getElementById('terminal');
    const terminalToggle = document.getElementById('terminalToggle');
    const terminalClose = document.getElementById('terminalClose');
    const terminalInput = document.getElementById('terminalInput');
    const terminalOutput = document.getElementById('terminalOutput');
    const terminalBody = document.getElementById('terminalBody');

    let commandHistory = [];
    let historyIndex = -1;

    function openTerminal() {
        terminal.classList.add('active');
        document.body.style.overflow = 'hidden';
        terminalInput.focus();
        if (terminalOutput.innerHTML === '') {
            typeTerminalOutput(getWelcomeMessage());
        }
    }

    function closeTerminal() {
        terminal.classList.remove('active');
        document.body.style.overflow = '';
    }

    terminalToggle.addEventListener('click', openTerminal);
    terminalClose.addEventListener('click', closeTerminal);

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && terminal.classList.contains('active')) {
            closeTerminal();
        }
        if (e.key === '`' && e.ctrlKey) {
            e.preventDefault();
            if (terminal.classList.contains('active')) closeTerminal();
            else openTerminal();
        }
    });

    terminalInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
            const cmd = terminalInput.value.trim();
            if (cmd) {
                commandHistory.push(cmd);
                historyIndex = commandHistory.length;
                appendTerminal(`<span class="cmd-input">visitor@rafiq-dev:~$ ${escapeHtml(cmd)}</span>\n`);
                processCommand(cmd.toLowerCase());
                terminalInput.value = '';
            }
        }
        if (e.key === 'ArrowUp') {
            e.preventDefault();
            if (historyIndex > 0) {
                historyIndex--;
                terminalInput.value = commandHistory[historyIndex];
            }
        }
        if (e.key === 'ArrowDown') {
            e.preventDefault();
            if (historyIndex < commandHistory.length - 1) {
                historyIndex++;
                terminalInput.value = commandHistory[historyIndex];
            } else {
                historyIndex = commandHistory.length;
                terminalInput.value = '';
            }
        }
    });

    terminalBody.addEventListener('click', () => terminalInput.focus());

    function escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }

    function appendTerminal(html) {
        terminalOutput.innerHTML += html;
        terminalBody.scrollTop = terminalBody.scrollHeight;
    }

    function typeTerminalOutput(html) {
        appendTerminal(html);
    }

    function getWelcomeMessage() {
        return `<span class="cmd-header">
╔══════════════════════════════════════════════════╗
║       🧠  RAFIQ ANDE RAMA — TERMINAL  🧠        ║
║         Interactive Portfolio Explorer           ║
╚══════════════════════════════════════════════════╝</span>

<span class="cmd-output">Welcome, visitor! This is an interactive terminal.</span>
<span class="cmd-output">Type </span><span class="cmd-accent">help</span><span class="cmd-output"> to see available commands.</span>
<span class="cmd-output">Press </span><span class="cmd-accent">ESC</span><span class="cmd-output"> or click ✕ to exit.</span>

`;
    }

    function processCommand(cmd) {
        const commands = {
            help: () => `
<span class="cmd-header">📋 Available Commands:</span>

  <span class="cmd-accent">about</span>      <span class="cmd-output">— Siapa Rafiq Ande Rama?</span>
  <span class="cmd-accent">skills</span>     <span class="cmd-output">— My tech stack</span>
  <span class="cmd-accent">projects</span>   <span class="cmd-output">— Featured projects</span>
  <span class="cmd-accent">experience</span> <span class="cmd-output">— Work experience</span>
  <span class="cmd-accent">contact</span>    <span class="cmd-output">— Get in touch</span>
  <span class="cmd-accent">education</span>  <span class="cmd-output">— Academic background</span>
  <span class="cmd-accent">github</span>     <span class="cmd-output">— Open GitHub profile</span>
  <span class="cmd-accent">matrix</span>     <span class="cmd-output">— 🔴 Enter the matrix</span>
  <span class="cmd-accent">neofetch</span>   <span class="cmd-output">— System info</span>
  <span class="cmd-accent">ascii</span>      <span class="cmd-output">— ASCII art surprise</span>
  <span class="cmd-accent">clear</span>      <span class="cmd-output">— Clear terminal</span>
  <span class="cmd-accent">exit</span>       <span class="cmd-output">— Close terminal</span>

`,

            about: () => `
<span class="cmd-header">👤 About Me</span>
<span class="cmd-output">━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━</span>

<span class="cmd-accent">Name:</span>        <span class="cmd-output">Rafiq Ande Rama</span>
<span class="cmd-accent">Role:</span>        <span class="cmd-output">Fullstack Developer, AI Engineer, Game Dev</span>
<span class="cmd-accent">Education:</span>   <span class="cmd-output">S1 Sistem Informasi — Univ. Dharma Andalas</span>
<span class="cmd-accent">Location:</span>    <span class="cmd-output">Indonesia 🇮🇩</span>
<span class="cmd-accent">GitHub:</span>      <span class="cmd-output">github.com/RAR27DEV (22+ repos)</span>

<span class="cmd-output">Passionate about building modern web apps,</span>
<span class="cmd-output">AI-powered tools, and interactive games.</span>
<span class="cmd-output">Currently exploring LLMs, Chrome Extensions,</span>
<span class="cmd-output">Unity, Roblox & fullstack architectures.</span>

`,

            skills: () => `
<span class="cmd-header">🛠️ Tech Stack</span>
<span class="cmd-output">━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━</span>

<span class="cmd-accent">Frontend:</span>
  <span class="cmd-success">█████████░</span> HTML/CSS     90%
  <span class="cmd-success">████████░░</span> JavaScript   88%
  <span class="cmd-success">████████░░</span> React.js     85%
  <span class="cmd-success">████████░░</span> Three.js     80%

<span class="cmd-accent">Backend:</span>
  <span class="cmd-success">████████░░</span> Node.js      85%
  <span class="cmd-success">████████░░</span> Python       85%
  <span class="cmd-success">████████░░</span> Laravel      82%
  <span class="cmd-success">████████░░</span> Java         80%
  <span class="cmd-success">███████░░░</span> MongoDB      78%

<span class="cmd-accent">AI / ML:</span>
  <span class="cmd-success">████████░░</span> Gemini API   85%
  <span class="cmd-success">████████░░</span> OpenAI API   82%
  <span class="cmd-success">████████░░</span> NLP          80%
  <span class="cmd-success">███████░░░</span> LLM Integ.   78%

<span class="cmd-accent">Game Dev & Tools:</span>
  <span class="cmd-success">████████░░</span> Unity        85%
  <span class="cmd-success">████████░░</span> Roblox       82%
  <span class="cmd-success">████████░░</span> Adobe Flash  80%
  <span class="cmd-success">████████░░</span> Git          88%
  <span class="cmd-success">████████░░</span> Docker       82%

`,

            projects: () => `
<span class="cmd-header">🚀 Featured Projects (22+ repos)</span>
<span class="cmd-output">━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━</span>

<span class="cmd-accent">1. 🌙 Luna AI — 3D AI Assistant</span>
   <span class="cmd-output">Interactive 3D AI assistant with web frontend</span>
   <span class="cmd-warning">Stack: HTML, Python, AI, 3D</span>

<span class="cmd-accent">2. 🤖 Rika AI — Local PC Assistant</span>
   <span class="cmd-output">AI assistant running locally without cloud</span>
   <span class="cmd-warning">Stack: Python, AI, Local LLM</span>

<span class="cmd-accent">3. 🧩 AI Quiz Generator Extension</span>
   <span class="cmd-output">Chrome ext. with Gemini AI, Google Classroom sync</span>
   <span class="cmd-warning">Stack: JavaScript, Gemini API, MongoDB</span>

<span class="cmd-accent">4. 🔗 Block Nexus</span>
   <span class="cmd-output">Fullstack web app with Docker deployment</span>
   <span class="cmd-warning">Stack: JavaScript, CSS, HTML, Docker</span>

<span class="cmd-accent">5. 🛒 Undaily Store</span>
   <span class="cmd-output">E-commerce app built with React.js</span>
   <span class="cmd-warning">Stack: React.js, JavaScript, CSS</span>

<span class="cmd-accent">6. 🎮 Game Platform Education</span>
   <span class="cmd-output">Gamified learning platform</span>
   <span class="cmd-warning">Stack: Web, JavaScript, Education</span>

<span class="cmd-accent">7. 📥 Video Downloader</span>
   <span class="cmd-output">Fullstack social media video downloader</span>
   <span class="cmd-warning">Stack: Node.js, React, REST API</span>

<span class="cmd-accent">8. 🖥️ Web Store Aneka PC</span>
   <span class="cmd-output">PC store e-commerce website</span>
   <span class="cmd-warning">Stack: Web, JavaScript, E-Commerce</span>

<span class="cmd-success">▶ See all: github.com/RAR27DEV</span>

`,

            experience: () => `
<span class="cmd-header">💼 Experience Timeline</span>
<span class="cmd-output">━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━</span>

<span class="cmd-accent">2025 — 2026</span>    │ <span class="cmd-output">Asisten Dosen PBO 1 & 2</span>
                  │ <span class="cmd-warning">Universitas Dharma Andalas</span>
                  │ <span class="cmd-output">Mengajar Java OOP, 2 semester</span>

<span class="cmd-accent">2024 — Present</span> │ <span class="cmd-output">Junior Programmer (Intern)</span>
                  │ <span class="cmd-warning">KBMDG Studio</span>
                  │ <span class="cmd-output">Game & virtual lab edukatif</span>
                  │ <span class="cmd-output">Adobe Flash, Web, Java</span>

<span class="cmd-accent">Ongoing</span>        │ <span class="cmd-output">Fullstack Dev & AI Explorer</span>
                  │ <span class="cmd-warning">Freelance & Open Source</span>
                  │ <span class="cmd-output">22+ GitHub repositories</span>

<span class="cmd-accent">Present</span>        │ <span class="cmd-output">Mahasiswa S1 Sistem Informasi</span>
                  │ <span class="cmd-warning">Universitas Dharma Andalas</span>
                  │ <span class="cmd-output">Fullstack, AI, Game Dev</span>

`,

            contact: () => `
<span class="cmd-header">📬 Contact Info</span>
<span class="cmd-output">━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━</span>

<span class="cmd-accent">Email:</span>      <span class="cmd-output">rafiqanderama1@gmail.com</span>
<span class="cmd-accent">GitHub:</span>     <span class="cmd-output">github.com/RAR27DEV</span>
<span class="cmd-accent">LinkedIn:</span>   <span class="cmd-output">linkedin.com/in/rafiq-ande-rama-742204267</span>
<span class="cmd-accent">Instagram:</span>  <span class="cmd-output">@rafiq_ande_rama</span>

<span class="cmd-success">💡 Tip: Type 'exit' to close terminal and</span>
<span class="cmd-success">   use the contact form on the website!</span>

`,

            education: () => `
<span class="cmd-header">🎓 Education</span>
<span class="cmd-output">━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━</span>

<span class="cmd-accent">Degree:</span>      <span class="cmd-output">S1 — Sistem Informasi</span>
<span class="cmd-accent">University:</span>  <span class="cmd-output">Universitas Dharma Andalas</span>
<span class="cmd-accent">Status:</span>      <span class="cmd-output">Active student</span>
<span class="cmd-accent">Focus:</span>       <span class="cmd-output">Fullstack Web, AI Engineering, Game Dev</span>

<span class="cmd-accent">Activities:</span>
  <span class="cmd-output">• Asisten Dosen PBO 1 & 2 (2 semester)</span>
  <span class="cmd-output">• 22+ GitHub repositories</span>
  <span class="cmd-output">• Active in AI & Web Dev projects</span>

<span class="cmd-accent">Focus Areas:</span>
  <span class="cmd-output">• Fullstack Web Development</span>
  <span class="cmd-output">• Artificial Intelligence & LLM</span>
  <span class="cmd-output">• Game Development (Unity, Roblox)</span>
  <span class="cmd-output">• Chrome Extension Development</span>
  <span class="cmd-output">• Mobile & Desktop Applications</span>

`,

            github: () => {
                window.open('https://github.com/RAR27DEV', '_blank');
                return `<span class="cmd-success">🐙 Opening GitHub profile...</span>\n<span class="cmd-output">→ github.com/RAR27DEV</span>\n\n`;
            },

            neofetch: () => `
<span class="cmd-cyan">        ██████╗  █████╗ ██████╗ </span>     <span class="cmd-accent">rafiq</span>@<span class="cmd-accent">portfolio</span>
<span class="cmd-cyan">        ██╔══██╗██╔══██╗██╔══██╗</span>     ──────────────────────
<span class="cmd-cyan">        ██████╔╝███████║██████╔╝</span>     <span class="cmd-accent">OS:</span>      <span class="cmd-output">RafiqDev Portfolio v2.0</span>
<span class="cmd-cyan">        ██╔══██╗██╔══██║██╔══██╗</span>     <span class="cmd-accent">Host:</span>    <span class="cmd-output">Universitas Dharma Andalas</span>
<span class="cmd-cyan">        ██║  ██║██║  ██║██║  ██║</span>     <span class="cmd-accent">Kernel:</span>  <span class="cmd-output">Vanilla JS + Python + Java</span>
<span class="cmd-cyan">        ╚═╝  ╚═╝╚═╝  ╚═╝╚═╝  ╚═╝</span>     <span class="cmd-accent">Shell:</span>   <span class="cmd-output">Neural Terminal v2.0</span>
<span class="cmd-cyan">                                 </span>     <span class="cmd-accent">DE:</span>      <span class="cmd-output">Bioluminescent Dark</span>
<span class="cmd-cyan">        Rafiq Ande Rama          </span>     <span class="cmd-accent">Theme:</span>   <span class="cmd-output">Cyan/Purple/Magenta</span>
<span class="cmd-cyan">        @RAR27DEV                </span>     <span class="cmd-accent">Repos:</span>   <span class="cmd-output">22+ on GitHub</span>
<span class="cmd-cyan">                                 </span>     <span class="cmd-accent">CPU:</span>     <span class="cmd-output">Fullstack Engine + AI Core™</span>
<span class="cmd-cyan">                                 </span>     <span class="cmd-accent">GPU:</span>     <span class="cmd-output">Game & 3D Processing Unit™</span>

`,

            ascii: () => `
<span class="cmd-accent">
    ╔══════════════════════════════════════╗
    ║                                      ║
    ║   ██████╗  █████╗ ███████╗██╗ ██████╗║
    ║   ██╔══██╗██╔══██╗██╔════╝██║██╔═══██║
    ║   ██████╔╝███████║█████╗  ██║██║   ██║
    ║   ██╔══██╗██╔══██║██╔══╝  ██║██║▄▄ ██║
    ║   ██║  ██║██║  ██║██║     ██║╚██████╔║
    ║   ╚═╝  ╚═╝╚═╝  ╚═╝╚═╝     ╚═╝ ╚═════╝║
    ║                                      ║
    ║  [ Fullstack · AI · Game Developer ] ║
    ║                                      ║
    ╚══════════════════════════════════════╝
</span>
`,

            clear: () => {
                terminalOutput.innerHTML = '';
                return '';
            },

            exit: () => {
                closeTerminal();
                return '';
            },

            matrix: () => {
                startMatrixEffect();
                return `<span class="cmd-success">🔴 Entering the Matrix...</span>\n<span class="cmd-output">Press any key to exit matrix mode.</span>\n\n`;
            },
        };

        const response = commands[cmd];
        if (response) {
            const result = response();
            if (result) typeTerminalOutput(result);
        } else {
            typeTerminalOutput(`<span class="cmd-warning">Command not found: '${escapeHtml(cmd)}'</span>\n<span class="cmd-output">Type </span><span class="cmd-accent">help</span><span class="cmd-output"> for available commands.</span>\n\n`);
        }
    }

    // ─────────────────────────────────────
    // 11. MATRIX RAIN EFFECT
    // ─────────────────────────────────────
    let matrixActive = false;
    let matrixCanvas = null;

    function startMatrixEffect() {
        if (matrixActive) return;
        matrixActive = true;

        matrixCanvas = document.createElement('canvas');
        matrixCanvas.style.cssText = 'position:fixed;inset:0;z-index:10000;pointer-events:all;background:#000;';
        document.body.appendChild(matrixCanvas);

        const mCtx = matrixCanvas.getContext('2d');
        matrixCanvas.width = window.innerWidth;
        matrixCanvas.height = window.innerHeight;

        const fontSize = 14;
        const columns = Math.floor(matrixCanvas.width / fontSize);
        const drops = Array(columns).fill(1);
        const chars = 'RAFIQANDERAMAABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%^&*<>{}[]';

        function matrixDraw() {
            if (!matrixActive) return;
            mCtx.fillStyle = 'rgba(0, 0, 0, 0.05)';
            mCtx.fillRect(0, 0, matrixCanvas.width, matrixCanvas.height);
            mCtx.font = fontSize + 'px JetBrains Mono, monospace';

            for (let i = 0; i < drops.length; i++) {
                const char = chars[Math.floor(Math.random() * chars.length)];
                const y = drops[i] * fontSize;
                mCtx.fillStyle = Math.random() > 0.95 ? '#fff' : (Math.random() > 0.5 ? '#00f0ff' : '#a855f7');
                mCtx.fillText(char, i * fontSize, y);
                if (y > matrixCanvas.height && Math.random() > 0.975) drops[i] = 0;
                drops[i]++;
            }
            requestAnimationFrame(matrixDraw);
        }
        matrixDraw();

        function exitMatrix() {
            matrixActive = false;
            if (matrixCanvas && matrixCanvas.parentNode) {
                matrixCanvas.parentNode.removeChild(matrixCanvas);
            }
            document.removeEventListener('keydown', exitMatrix);
            document.removeEventListener('click', exitMatrix);
        }

        setTimeout(() => {
            document.addEventListener('keydown', exitMatrix);
            document.addEventListener('click', exitMatrix);
        }, 500);
    }

    // ─────────────────────────────────────
    // 12. SMOOTH SCROLL
    // ─────────────────────────────────────
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', (e) => {
            e.preventDefault();
            const target = document.querySelector(anchor.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });

    // ─────────────────────────────────────
    // 13. FADE-IN ON LOAD
    // ─────────────────────────────────────
    const heroContent = document.querySelector('.hero__content');
    if (heroContent) {
        heroContent.style.opacity = '0';
        heroContent.style.transform = 'translateY(30px)';
        heroContent.style.transition = 'opacity 1s ease, transform 1s ease';

        setTimeout(() => {
            heroContent.style.opacity = '1';
            heroContent.style.transform = 'translateY(0)';
        }, 300);
    }

    // ─────────────────────────────────────
    // 14. TILT EFFECT ON PROJECT CARDS
    // ─────────────────────────────────────
    const cards = document.querySelectorAll('.project-card');
    cards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            const rotateX = (y - centerY) / centerY * -3;
            const rotateY = (x - centerX) / centerX * 3;
            card.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-6px)`;
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = '';
        });
    });

    // ─────────────────────────────────────
    // 15. CONSOLE EASTER EGG
    // ─────────────────────────────────────
    console.log('%c🧠 Rafiq Ande Rama — Portfolio Terminal', 'color: #00f0ff; font-size: 20px; font-weight: bold;');
    console.log('%cPress Ctrl+` to open the interactive terminal!', 'color: #a855f7; font-size: 14px;');
    console.log('%cGitHub: github.com/RAR27DEV', 'color: #39ff7f; font-size: 12px;');

});

// CSS animation keyframe injection
const styleSheet = document.createElement('style');
styleSheet.textContent = `
@keyframes fadeIn {
    from { opacity: 0; transform: translateY(20px); }
    to { opacity: 1; transform: translateY(0); }
}
.cmd-cyan { color: #00f0ff; }
`;
document.head.appendChild(styleSheet);
