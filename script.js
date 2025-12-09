document.addEventListener('DOMContentLoaded', () => {
    // Dark mode
    document.getElementById('dark-mode').addEventListener('change', () => {
        document.body.classList.toggle('dark-mode');
    });

    // Mobile menu
    document.querySelector('.hamburger').addEventListener('click', () => {
        document.querySelector('.nav-links').classList.toggle('active');
    });

    // Smooth scroll
    document.querySelectorAll('a[href^="#"]').forEach(link => {
        link.addEventListener('click', e => {
            e.preventDefault();
            document.querySelector(link.getAttribute('href')).scrollIntoView({ behavior: 'smooth' });
            document.querySelector('.nav-links').classList.remove('active');
        });
    });

    // Parallax
    window.addEventListener('scroll', () => {
        document.querySelector('.parallax-bg').style.transform = `translateY(${window.pageYOffset * 0.5}px)`;
    });

    const skills = [
        { name: "HTML/CSS", level: 95, description: "Expert in responsive, pixel-perfect designs." },
        { name: "JavaScript", level: 90, description: "Modern ES6+, DOM mastery, and clean code." },
        { name: "React", level: 85, description: "Hooks, state management, and performance." },
        { name: "Python", level: 88, description: "Automation, data analysis, and backend." },
        { name: "UI/UX Design", level: 82, description: "Figma, user flows, and beautiful interfaces." },
        { name: "Git & GitHub", level: 90, description: "Version control, branching, collaboration." }
    ];

    const skillsGrid = document.querySelector('.skills-grid');
    skills.forEach(skill => {
        const card = document.createElement('div');
        card.className = 'skill-card';
        card.innerHTML = `
            <h3>${skill.name}</h3>
            <div class="skill-bar"><div class="skill-progress"></div></div>
            <p class="skill-description">${skill.description}</p>
        `;
        skillsGrid.appendChild(card);


        const observer = new IntersectionObserver(entries => {
            if (entries[0].isIntersecting) {
                card.querySelector('.skill-progress').style.width = skill.level + '%';
            }
        }, { threshold: 0.5 });
        observer.observe(card);

        card.addEventListener('click', () => {
            card.classList.toggle('active');
        });
    });

const contactForm = document.getElementById('contactForm');
const successMessage = document.getElementById('successMessage');

contactForm.addEventListener('submit', async function(e) {
    e.preventDefault();
    
    const submitBtn = contactForm.querySelector('button');
    const originalText = submitBtn.textContent;
    submitBtn.disabled = true;
    submitBtn.textContent = 'Sending...';

    const formData = new FormData(contactForm);

    try {
        const response = await fetch('https://formsubmit.co/jacksonmurphy0721@gmail.com', {
            method: 'POST',
            body: formData
        });

        if (response.ok) {
            contactForm.reset();
            successMessage.style.display = 'block';
            submitBtn.textContent = 'Sent!';
            setTimeout(() => {
                successMessage.style.display = 'none';
                submitBtn.disabled = false;
                submitBtn.textContent = originalText;
            }, 5000);
        } else {
            throw new Error('Failed');
        }
    } catch (error) {
        alert('Something went wrong. Please email me directly at jacksonmurphy0721@gmail.com');
        submitBtn.disabled = false;
        submitBtn.textContent = originalText;
    }
});
});