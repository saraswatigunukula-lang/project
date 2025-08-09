// Save business to localStorage
document.getElementById('businessForm')?.addEventListener('submit', function(e) {
    e.preventDefault();
    let businesses = JSON.parse(localStorage.getItem('businesses')) || [];
    let business = {
        name: document.getElementById('name').value,
        description: document.getElementById('description').value,
        logo: document.getElementById('logo').value,
        material: document.getElementById('material').value
    };
    businesses.push(business);
    localStorage.setItem('businesses', JSON.stringify(businesses));
    alert('Business added successfully!');
    this.reset();
});

// Display businesses on showcase page
if (document.getElementById('businessList')) {
    let businesses = JSON.parse(localStorage.getItem('businesses')) || [];
    let container = document.getElementById('businessList');
    businesses.forEach(b => {
        let card = document.createElement('div');
        card.className = 'card';
        card.innerHTML = `
            <img src="${b.logo}" alt="${b.name} Logo">
            <h3>${b.name}</h3>
            <p>${b.description}</p>
            ${b.material ? `<a href="${b.material}" target="_blank">View Material</a>` : ''}
        `;
        container.appendChild(card);
    });
}

// Handle application submission
document.getElementById('applicationForm')?.addEventListener('submit', function(e) {
    e.preventDefault();
    let applications = JSON.parse(localStorage.getItem('applications')) || [];
    let application = {
        name: document.getElementById('applicantName').value,
        email: document.getElementById('email').value,
        business: document.getElementById('business').value,
        type: document.getElementById('type').value,
        message: document.getElementById('message').value
    };
    applications.push(application);
    localStorage.setItem('applications', JSON.stringify(applications));
    alert('Application submitted successfully!');
    this.reset();
});
