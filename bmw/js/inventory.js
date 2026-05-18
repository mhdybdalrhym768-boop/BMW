document.addEventListener('DOMContentLoaded', () => {
  const carsData = [
    {
      id: 1,
      name: "M4 Competition",
      type: "Coupe",
      price: 90000,
      hp: 503,
      acceleration: 3.8,
      imageUrl: "https://images.unsplash.com/photo-1617814076367-b759c7d7e738?q=80&w=800&auto=format&fit=crop",
      pageUrl: "pages/m4-competition.html"
    },
    {
      id: 2,
      name: "X5 M",
      type: "SUV",
      price: 115000,
      hp: 600,
      acceleration: 3.9,
      imageUrl: "https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?q=80&w=800&auto=format&fit=crop",
      pageUrl: "pages/x5m.html"
    },
    {
      id: 3,
      name: "i8 Roadster",
      type: "Convertible",
      price: 147500,
      hp: 369,
      acceleration: 4.4,
      imageUrl: "https://images.unsplash.com/photo-1553440569-bcc63803a83d?q=80&w=800&auto=format&fit=crop",
      pageUrl: "pages/i8-roadster.html"
    },
    {
      id: 4,
      name: "M8 Competition",
      type: "Coupe",
      price: 130000,
      hp: 617,
      acceleration: 3.0,
      imageUrl: "https://images.unsplash.com/photo-1580273916550-e323be2ae537?q=80&w=800&auto=format&fit=crop",
      pageUrl: "pages/m8-competition.html"
    },
    {
      id: 5,
      name: "M5 CS",
      type: "Sedan",
      price: 142000,
      hp: 627,
      acceleration: 2.9,
      imageUrl: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?q=80&w=800&auto=format&fit=crop",
      pageUrl: "pages/m5cs.html"
    },
    {
      id: 6,
      name: "X6 M Competition",
      type: "SUV",
      price: 120000,
      hp: 617,
      acceleration: 3.7,
      imageUrl: "photo_2026-05-16_21-59-06.jpg",
      pageUrl: "pages/x6m-competition.html"
    }
  ];

  const grid = document.getElementById('inventory-grid');
  const searchInput = document.getElementById('search');
  const typeSelect = document.getElementById('type');
  const priceInput = document.getElementById('price');
  const priceOutput = document.getElementById('price-output');

  // Format currency
  const formatCur = (value) => value.toLocaleString('en-US');

  // Render Function
  const renderCars = (cars) => {
    grid.innerHTML = '';

    if (cars.length === 0) {
      grid.innerHTML = `<div class="no-results">No models found matching your criteria.</div>`;
      return;
    }

    const fragment = document.createDocumentFragment();

    cars.forEach(car => {
      const card = document.createElement('article');
      card.className = 'card--glass card--featured fade-in';
      card.innerHTML = `
        <a href="${car.pageUrl}" style="text-decoration: none; display: block;">
          <div class="card__image-container">
            <img src="${car.imageUrl}" alt="${car.name}" class="card__img" loading="lazy">
            <div class="card__badge">${car.type}</div>
          </div>
        </a>
        <div class="card__content">
          <h3 class="card__title">${car.name}</h3>
          <div class="car-card__price">
            $${formatCur(car.price)} <span class="text-neon" style="font-size:0.8rem; text-shadow:none;">MSRP</span>
          </div>
          <ul class="card__specs">
            <li>HP: <span class="text-neon">${car.hp}</span></li>
            <li>0-100: <span class="text-neon">${car.acceleration}s</span></li>
          </ul>
          <a href="${car.pageUrl}" class="btn btn--neon-outline card__link">View Details</a>
        </div>
      `;
      fragment.appendChild(card);
    });

    grid.appendChild(fragment);
  };

  // Filter Function
  const filterCars = () => {
    const searchTerm = searchInput.value.toLowerCase();
    const selectedType = typeSelect.value;
    const maxPrice = Number(priceInput.value);

    const filtered = carsData.filter(car => {
      const matchesSearch = car.name.toLowerCase().includes(searchTerm);
      const matchesType = selectedType === 'All' || car.type === selectedType;
      const matchesPrice = car.price <= maxPrice;

      return matchesSearch && matchesType && matchesPrice;
    });

    renderCars(filtered);
  };

  // Event Listeners
  if (searchInput && typeSelect && priceInput) {
    searchInput.addEventListener('input', filterCars);
    typeSelect.addEventListener('change', filterCars);
    priceInput.addEventListener('input', (e) => {
      priceOutput.textContent = formatCur(Number(e.target.value));
      filterCars();
    });
  }

  // Initial Render
  if (grid) {
    renderCars(carsData);
  }
});
