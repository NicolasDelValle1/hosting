document.addEventListener('DOMContentLoaded', () => {
    const user = JSON.parse(localStorage.getItem('currentUser'));

    if (!user) {
        window.location.href = '../index/index.html'; // Redirige si no hay sesión
        return;
    }

    const routinesContainer = document.getElementById('routines-container');

    // Define las rutinas según los objetivos del usuario
    const routines = {
        bajar_peso: [
            {
                name: "Rutina Cardio y HIIT",
                exercises: [
                    "20 min trote ligero",
                    "15 min bicicleta",
                    "10 min cuerda",
                    "5 min estiramiento"
                ]
            },
            {
                name: "Rutina con Pesas Ligeras",
                exercises: [
                    "3x15 Sentadillas",
                    "3x12 Remo con mancuerna",
                    "3x15 Zancadas",
                    "3x15 Press de hombros"
                ]
            }
        ],
        aumentar_masa: [
            {
                name: "Rutina Full Body - Fuerza",
                exercises: [
                    "3x12 Sentadillas",
                    "3x10 Flexiones",
                    "3x12 Peso muerto",
                    "3x10 Press de hombros"
                ]
            },
            {
                name: "Rutina Hipertrofia",
                exercises: [
                    "4x8 Press de banca",
                    "4x8 Dominadas asistidas",
                    "4x10 Press militar",
                    "4x12 Curl de bíceps"
                ]
            }
        ],
        // Puedes añadir más objetivos aquí
        resistencia: [
            {
                name: "Rutina de Resistencia",
                exercises: [
                    "25 min de elíptica",
                    "3x15 Burpees",
                    "3x20 Abdominales",
                    "10 min de plancha"
                ]
            }
        ],
    };

    const userGoal = user.goal;
    const userRoutines = routines[userGoal] || [];

    // Genera el HTML de las rutinas dinámicamente
    userRoutines.forEach(routine => {
        const cardHTML = `
            <section class="card">
                <h2>${routine.name}</h2>
                <div class="progress-container">
                    <div class="progress-bar"></div>
                </div>
                <span class="progress-text">0%</span>
                <ul>
                    ${routine.exercises.map(exercise => `<li>${exercise}</li>`).join('')}
                </ul>
                <button class="reset-btn">Reiniciar rutina</button>
            </section>
        `;
        routinesContainer.innerHTML += cardHTML;
    });

    // Lógica para el funcionamiento de las rutinas (marcar, guardar, etc.)
    const cards = document.querySelectorAll(".card");
    cards.forEach(card => {
        const items = card.querySelectorAll("li");
        const bar = card.querySelector(".progress-bar");
        const text = card.querySelector(".progress-text");
        const title = card.querySelector("h2");
        const baseTitle = title.textContent;

        const routineName = card.querySelector('h2').textContent;
        const saved = JSON.parse(localStorage.getItem(`routine-${routineName}`)) || [];
        saved.forEach((done, i) => {
            if (done) items[i].classList.add("completed");
        });

        actualizar();

        items.forEach((item, i) => {
            item.addEventListener("click", () => {
                item.classList.toggle("completed");
                guardar();
                actualizar();
            });
        });

        card.querySelector(".reset-btn").addEventListener("click", () => {
            items.forEach(item => item.classList.remove("completed"));
            guardar();
            actualizar();
        });

        function guardar() {
            const estado = Array.from(items).map(li => li.classList.contains("completed"));
            localStorage.setItem(`routine-${routineName}`, JSON.stringify(estado));
        }

        function actualizar() {
            const total = items.length;
            const done = card.querySelectorAll("li.completed").length;
            const percent = Math.round((done / total) * 100);

            bar.style.width = percent + "%";
            if (percent < 40) bar.style.background = "#ff4b2b";
            else if (percent < 80) bar.style.background = "#ffc107";
            else bar.style.background = "#4caf50";

            text.textContent = percent + "%";
            title.textContent = percent > 0 ? `${baseTitle} — ${percent}% completado` : baseTitle;

            if (percent === 100) lanzarConfeti();
        }
    });

    // Función para el confeti
    function lanzarConfeti() {
        confetti({ particleCount: 200, spread: 100, origin: { y: 0.6 } });
        setTimeout(() => confetti({ particleCount: 150, spread: 120, origin: { y: 0.6 } }), 300);
        setTimeout(() => confetti({ particleCount: 100, spread: 140, origin: { y: 0.6 } }), 600);
    }

    // Funcionalidad del menú de hamburguesa
    function toggleMenu() {
        document.querySelector(".sidebar").classList.toggle("active");
        document.querySelector(".overlay").classList.toggle("active");
    }
});