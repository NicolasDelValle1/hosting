document.addEventListener('DOMContentLoaded', () => {
    const user = JSON.parse(localStorage.getItem('currentUser'));

    if (!user) {
        window.location.href = '../index/index.html';
        return;
    }

    // Asegurarse de que el historial de peso existe
    if (!user.weightHistory) {
        user.weightHistory = [];
    }

    const weightHistory = user.weightHistory;
    
    // Referencia a los elementos del DOM
    const ctx = document.getElementById('weight-chart').getContext('2d');
    const addWeightBtn = document.getElementById('add-weight-btn');
    const newWeightInput = document.getElementById('new-weight');

    let myChart = null; // Variable para la instancia del gráfico

    // Función para renderizar la gráfica
    function renderChart() {
        if (myChart) {
            myChart.destroy(); // Destruye el gráfico anterior si existe
        }
        
        const labels = weightHistory.map(entry => entry.date);
        const data = weightHistory.map(entry => entry.weight);
        
        myChart = new Chart(ctx, {
            type: 'line',
            data: {
                labels: labels,
                datasets: [{
                    label: 'Peso (kg)',
                    data: data,
                    borderColor: '#00ffcc',
                    backgroundColor: 'rgba(0, 255, 204, 0.2)',
                    borderWidth: 2
                }]
            },
            options: {
                scales: {
                    y: {
                        beginAtZero: false,
                        grid: {
                            color: 'rgba(255, 255, 255, 0.2)'
                        },
                        ticks: {
                            color: '#fff'
                        }
                    },
                    x: {
                        grid: {
                            color: 'rgba(255, 255, 255, 0.2)'
                        },
                        ticks: {
                            color: '#fff'
                        }
                    }
                }
            }
        });
    }

    // Manejar el clic del botón para agregar peso
    addWeightBtn.addEventListener('click', () => {
        const newWeight = parseFloat(newWeightInput.value);
        if (newWeight && newWeight > 0) {
            const newEntry = {
                date: new Date().toLocaleDateString(),
                weight: newWeight
            };
            weightHistory.push(newEntry);
            user.weightHistory = weightHistory;
            localStorage.setItem('currentUser', JSON.stringify(user));
            newWeightInput.value = ''; // Limpia el input
            renderChart(); // Vuelve a renderizar la gráfica con los nuevos datos
        } else {
            alert('Por favor, ingresa un peso válido.');
        }
    });

    renderChart(); // Llama a la función al inicio para mostrar la gráfica inicial

    // Lógica para mostrar rutinas completadas (puedes ajustar esto)
    const totalRoutines = 10;
    const weeklyRoutines = 3;
    document.getElementById('total-routines').textContent = totalRoutines;
    document.getElementById('weekly-routines').textContent = weeklyRoutines;
});