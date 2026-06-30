// Replace this URL with your live deployed backend URL later
const BACKEND_URL = "http://localhost:5000/api/projects";

async function fetchProjects() {
    const container = document.getElementById('projects-container');
    try {
        const response = await fetch(BACKEND_URL);
        const projects = await response.json();
        
        if(projects.length === 0) {
            container.innerHTML = "<p>No projects found in database. Add some documents via MongoDB Atlas!</p>";
            return;
        }

        container.innerHTML = ""; // Clear loader
        projects.forEach(project => {
            const card = document.createElement('div');
            card.className = 'project-card';
            card.innerHTML = `
                <h3>${project.title}</h3>
                <p>${project.description}</p>
                <div class="tags">${project.technologies.map(tech => `<span>${tech}</span>`).join('')}</div>
                <div class="links">
                    <a href="${project.liveLink}" target="_blank">Live Demo</a>
                    <a href="${project.githubLink}" target="_blank">GitHub</a>
                </div>
            `;
            container.appendChild(card);
        });
    } catch (error) {
        console.error("Error connecting to backend:", error);
        container.innerHTML = "<p>Failed to load projects from server.</p>";
    }
}

window.onload = fetchProjects;