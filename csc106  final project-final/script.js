// Modal elements
const modal = document.getElementById('adoptModal');
const infoModal = document.getElementById('infoModal');
const closeBtn = modal?.querySelector('.close');
const infoCloseBtn = infoModal?.querySelector('.close');
const adoptButtons = document.querySelectorAll('.adopt-btn');
const infoButtons = document.querySelectorAll('.info-btn');
const petNameInput = document.getElementById('petName');

// Open adoption modal and pre-fill pet name
adoptButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    const card = btn.closest('.pet-card');
    const pet = card.dataset.pet;
    petNameInput.value = pet;
    modal.style.display = 'block';
  });
});

// Open info modal and display pet details
infoButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    const card = btn.closest('.pet-card');
    document.getElementById('infoName').textContent = card.dataset.pet;
    document.getElementById('infoType').textContent = card.dataset.type;
    document.getElementById('infoAge').textContent = card.dataset.ageDisplay || (card.dataset.age ? card.dataset.age + ' months' : '');
    document.getElementById('infoBreed').textContent = card.dataset.breed;
    document.getElementById('infoDescription').textContent = card.dataset.description;
    infoModal.style.display = 'block';
  });
});

// Close adoption modal on × click
closeBtn?.addEventListener('click', () => {
  modal.style.display = 'none';
});

// Close info modal on × click
infoCloseBtn?.addEventListener('click', () => {
  infoModal.style.display = 'none';
});

// Close modals when clicking outside content
window.addEventListener('click', e => {
  if (e.target === modal) {
    modal.style.display = 'none';
  }
  if (e.target === infoModal) {
    infoModal.style.display = 'none';
  }
});

// Handle form submission
document.getElementById('adoptionForm')?.addEventListener('submit', e => {
  e.preventDefault();
  alert(`Adoption request submitted for ${petNameInput.value}!`);
  modal.style.display = 'none';
  e.target.reset();
});

// Handle pet posting form submission
const postPetForm = document.getElementById('postPetForm');
if (postPetForm) {
    postPetForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const formData = new FormData(postPetForm);
        const file = formData.get('petImage');
        const reader = new FileReader();
        reader.onload = function(event) {
            const age = formData.get('petAge');
            const ageUnit = formData.get('ageUnit');
            const ageInMonths = ageUnit === 'years' ? age * 12 : age;
            
            const petData = {
                name: formData.get('petName'),
                type: formData.get('petType'),
                age: ageInMonths,
                ageDisplay: `${age} ${ageUnit}`,
                breed: formData.get('petBreed'),
                description: formData.get('petDescription'),
                contactInfo: formData.get('contactInfo'),
                image: event.target.result // DataURL
            };
            let postedPets = JSON.parse(localStorage.getItem('postedPets') || '[]');
            postedPets.push(petData);
            localStorage.setItem('postedPets', JSON.stringify(postedPets));
            alert('Pet posted successfully! Your pet is now available for adoption.');
            postPetForm.reset();
            window.location.href = 'pets.html';
        };
        if (file && file.size > 0) {
            reader.readAsDataURL(file);
        } else {
            reader.onload({target: {result: ''}}); // No image
        }
    });
}

// Dynamically render posted pets on pets.html
function renderPostedPets() {
    const petGrid = document.querySelector('.pet-grid');
    if (!petGrid) return;
    const postedPets = JSON.parse(localStorage.getItem('postedPets') || '[]');
    postedPets.forEach(pet => {
        const petCard = document.createElement('div');
        petCard.className = 'pet-card';
        petCard.dataset.pet = pet.name;
        petCard.dataset.type = pet.type;
        petCard.dataset.age = pet.age;
        petCard.dataset.ageDisplay = pet.ageDisplay;
        petCard.dataset.breed = pet.breed;
        petCard.dataset.description = pet.description;
        petCard.innerHTML = `
            <img src="${pet.image || 'default-pet.jpg'}" alt="${pet.name}">
            <h3>${pet.name}</h3>
            <p>${pet.type}</p>
            <div class="pet-buttons">
                <button class="btn info-btn">Info</button>
                <button class="btn adopt-btn">Adopt Now</button>
            </div>
        `;
        petGrid.appendChild(petCard);
    });
    attachPetCardEventListeners();
}

function attachPetCardEventListeners() {
    const adoptBtns = document.querySelectorAll('.adopt-btn');
    const infoBtns = document.querySelectorAll('.info-btn');
    adoptBtns.forEach(btn => {
        btn.onclick = () => {
            const card = btn.closest('.pet-card');
            const pet = card.dataset.pet;
            petNameInput.value = pet;
            modal.style.display = 'block';
        };
    });
    infoBtns.forEach(btn => {
        btn.onclick = () => {
            const card = btn.closest('.pet-card');
            document.getElementById('infoName').textContent = card.dataset.pet;
            document.getElementById('infoType').textContent = card.dataset.type;
            document.getElementById('infoAge').textContent = card.dataset.ageDisplay || (card.dataset.age ? card.dataset.age + ' months' : '');
            document.getElementById('infoBreed').textContent = card.dataset.breed;
            document.getElementById('infoDescription').textContent = card.dataset.description;
            infoModal.style.display = 'block';
        };
    });
}

if (window.location.pathname.endsWith('pets.html')) {
    renderPostedPets();
}
