document.addEventListener('DOMContentLoaded', () => {
    const user = localStorage.getItem('currentUser');
    if (!user) {
        window.location.href = '../index/index.html'; // Redirige al login si no hay sesión
    }
});

document.addEventListener('DOMContentLoaded', () => {
  const user = JSON.parse(localStorage.getItem('currentUser'));

  if (!user) {
    window.location.href = '../index/index.html';
    return;
  }

  // Lógica para personalizar el plan de nutrición
  const dailyMenu = document.querySelector('.card ul');
  const userGoal = user.goal;

  if (userGoal === 'bajar_peso') {
    dailyMenu.innerHTML = `
      <li><strong>Desayuno:</strong> Huevos revueltos con aguacate</li>
      <li><strong>Almuerzo:</strong> Salmón al vapor con espárragos</li>
      <li><strong>Merienda:</strong> Manzana con mantequilla de almendras</li>
      <li><strong>Cena:</strong> Ensalada de pollo a la parrilla</li>
    `;
  } else if (userGoal === 'aumentar_masa') {
    dailyMenu.innerHTML = `
      <li><strong>Desayuno:</strong> Batido de proteína con plátano y avena</li>
      <li><strong>Almuerzo:</strong> Arroz integral con carne y brócoli</li>
      <li><strong>Merienda:</strong> Yogur griego con miel y nueces</li>
      <li><strong>Cena:</strong> Pechuga de pavo con batata al horno</li>
    `;
  } else {
    dailyMenu.innerHTML = `
      <li><strong>Desayuno:</strong> Avena con frutas y semillas</li>
      <li><strong>Almuerzo:</strong> Pechuga de pollo con ensalada y quinoa</li>
      <li><strong>Merienda:</strong> Yogurt griego con nueces</li>
      <li><strong>Cena:</strong> Sopa de verduras + tortilla de espinaca</li>
    `;
  }
});

function showAlternatives() {
  const alt = document.getElementById("alternatives");
  alt.classList.toggle("hidden");
}


