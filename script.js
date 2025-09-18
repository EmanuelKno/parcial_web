function consumirApi() {
    fetch('https://rickandmortyapi.com/api/character')
    .then(response => response.json())
    .then(data => {
        const personajes = data.results;
        mostrarPersonajes(personajes);
    });
}

function mostrarPersonajes(personajes) {
    const contenedor = document.getElementById('personajes-container');
    contenedor.innerHTML = ''; // Limpia el contenedor antes de agregar nuevos
    personajes.forEach(personaje => {
        const card = document.createElement('div');
        card.classList.add('personaje-card');

    card.innerHTML = `
        <img src="${personaje.image}" alt="${personaje.name}">
        <h3>${personaje.name}</h3>
        <p><strong>ID:</strong> ${personaje.id}</p>
        <p><strong>Status:</strong> ${personaje.status}</p>
        <p><strong>Especie:</strong> ${personaje.species}</p>
    `;

    contenedor.appendChild(card);
    });
}

consumirApi();