document.addEventListener('DOMContentLoaded', function() {
    // DOM Elements
    const accountNavLinks = document.querySelectorAll('.account-nav-link');
    const accountTabs = document.querySelectorAll('.account-tab');
    const changePhotoBtn = document.querySelector('.change-photo');
    const photoModal = document.getElementById('photo-modal');
    const closeModal = document.querySelector('.close-modal');
    const accountForm = document.getElementById('account-settings-form');
    
    // Sample user data (in a real app, this would come from an API)
    const userData = {
        name: 'John Doe',
        email: 'john.doe@example.com',
        joinDate: 'January 2023',
        profilePic: 'https://i.imgur.com/abc123.jpg'
    };
    
    // Initialize account page
    function initAccount() {
        // Set user data
        document.getElementById('username').textContent = userData.name;
        document.getElementById('user-email').textContent = userData.email;
        document.getElementById('profile-pic').src = userData.profilePic;
        document.getElementById('account-name').textContent = userData.name;
        document.getElementById('account-email').textContent = userData.email;
        document.getElementById('member-since').textContent = userData.joinDate;
        
        // Set form values
        const nameParts = userData.name.split(' ');
        document.getElementById('first-name').value = nameParts[0] || '';
        document.getElementById('last-name').value = nameParts.slice(1).join(' ') || '';
        document.getElementById('email').value = userData.email;
    }
    
    // Switch between account tabs
    accountNavLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            
            // Remove active class from all links and tabs
            accountNavLinks.forEach(navLink => navLink.classList.remove('active'));
            accountTabs.forEach(tab => tab.classList.remove('active'));
            
            // Add active class to clicked link
            link.classList.add('active');
            
            // Show corresponding tab
            const tabId = link.getAttribute('href').substring(1);
            document.getElementById(tabId).classList.add('active');
            
            // Load tab content if needed
            loadTabContent(tabId);
        });
    });
    
    // Load content for a specific tab
    function loadTabContent(tabId) {
        // In a real app, this would fetch data from an API
        switch(tabId) {
            case 'orders':
                loadOrders();
                break;
            case 'designs':
                loadSavedDesigns();
                break;
            case 'measurements':
                loadMeasurements();
                break;
            case 'addresses':
                loadAddresses();
                break;
        }
    }
    
    // Load orders (sample data)
    function loadOrders() {
        const orderList = document.querySelector('.order-list');
        orderList.innerHTML = '<p>Loading orders...</p>';
        
        // Simulate API call
        setTimeout(() => {
            const orders = [
                {
                    id: 'EN-1001',
                    date: '2023-06-15',
                    status: 'shipped',
                    items: [
                        { name: 'Custom Shirt', price: 49.99, quantity: 1, image: 'https://i.imgur.com/vVp9EXz.png' },
                        { name: 'Custom Pants', price: 59.99, quantity: 1, image: 'https://i.imgur.com/JqYeZ0P.png' }
                    ],
                    total: 109.98,
                    tracking: 'UPS-123456789'
                },
                {
                    id: 'EN-0987',
                    date: '2023-05-28',
                    status: 'delivered',
                    items: [
                        { name: 'Casual Shirt', price: 39.99, quantity: 2, image: 'https://i.imgur.com/vVp9EXz.png' }
                    ],
                    total: 79.98,
                    tracking: 'UPS-987654321'
                }
            ];
            
            orderList.innerHTML = '';
            
            if (orders.length === 0) {
                orderList.innerHTML = '<p>You have no orders yet.</p>';
                return;
            }
            
            orders.forEach(order => {
                const orderCard = document.createElement('div');
                orderCard.className = 'order-card';
                orderCard.innerHTML = `
                    <div class="order-header">
                        <div class="order-meta">
                            <span class="order-id">Order #${order.id}</span>
                            <span class="order-date">${formatDate(order.date)}</span>
                        </div>
                        <div class="order-status ${order.status}">${order.status.charAt(0).toUpperCase() + order.status.slice(1)}</div>
                    </div>
                    <div class="order-items">
                        ${order.items.map(item => `
                            <div class="order-item">
                                <img src="${item.image}" alt="${item.name}">
                                <div class="item-details">
                                    <h4>${item.name}</h4>
                                    <p>$${item.price.toFixed(2)} × ${item.quantity}</p>
                                </div>
                            </div>
                        `).join('')}
                    </div>
                    <div class="order-footer">
                        <div class="order-total">Total: $${order.total.toFixed(2)}</div>
                        <div class="order-actions">
                            <button class="btn btn-small btn-outline track-order">Track Order</button>
                            <button class="btn btn-small btn-outline reorder">Reorder</button>
                        </div>
                    </div>
                `;
                orderList.appendChild(orderCard);
            });
        }, 500);
    }
    
    // Load saved designs (sample data)
    function loadSavedDesigns() {
        const designsGrid = document.querySelector('.designs-grid');
        designsGrid.innerHTML = '<p>Loading saved designs...</p>';
        
        // Simulate API call
        setTimeout(() => {
            const designs = [
                {
                    id: 1,
                    name: 'Summer Shirt',
                    type: 'shirt',
                    image: 'https://i.imgur.com/vVp9EXz.png',
                    lastEdited: '2023-06-10'
                },
                {
                    id: 2,
                    name: 'Formal Pants',
                    type: 'pants',
                    image: 'https://i.imgur.com/JqYeZ0P.png',
                    lastEdited: '2023-05-22'
                },
                {
                    id: 3,
                    name: 'Casual Jacket',
                    type: 'jacket',
                    image: 'https://i.imgur.com/8zNm5wj.jpg',
                    lastEdited: '2023-04-15'
                }
            ];
            
            designsGrid.innerHTML = '';
            
            if (designs.length === 0) {
                designsGrid.innerHTML = '<p>You have no saved designs yet.</p>';
                return;
            }
            
            designs.forEach(design => {
                const designCard = document.createElement('div');
                designCard.className = 'design-card';
                designCard.innerHTML = `
                    <img src="${design.image}" alt="${design.name}">
                    <div class="design-info">
                        <h3>${design.name}</h3>
                        <p>Last edited: ${formatDate(design.lastEdited)}</p>
                        <div class="design-actions">
                            <button class="btn btn-small btn-outline edit-design" data-id="${design.id}">Edit</button>
                            <button class="btn btn-small btn-outline delete-design" data-id="${design.id}">Delete</button>
                        </div>
                    </div>
                `;
                designsGrid.appendChild(designCard);
            });
        }, 500);
    }
    
    // Load measurements (sample data)
    function loadMeasurements() {
        const measurementsContainer = document.querySelector('.measurements-container');
        measurementsContainer.innerHTML = '<p>Loading measurements...</p>';
        
        // Simulate API call
        setTimeout(() => {
            const measurements = {
                shirt: {
                    neck: 15,
                    chest: 40,
                    sleeve: 'long',
                    length: 28
                },
                pants: {
                    waist: 32,
                    hip: 38,
                    inseam: 30,
                    length: 40
                },
                lastUpdated: '2023-06-01'
            };
            
            measurementsContainer.innerHTML = `
                <div class="measurements-card">
                    <h3>Shirt Measurements</h3>
                    <div class="measurement-row">
                        <span>Neck:</span>
                        <span>${measurements.shirt.neck} inches</span>
                    </div>
                    <div class="measurement-row">
                        <span>Chest:</span>
                        <span>${measurements.shirt.chest} inches</span>
                    </div>
                    <div class="measurement-row">
                        <span>Sleeve:</span>
                        <span>${measurements.shirt.sleeve}</span>
                    </div>
                    <div class="measurement-row">
                        <span>Length:</span>
                        <span>${measurements.shirt.length} inches</span>
                    </div>
                </div>
                
                <div class="measurements-card">
                    <h3>Pants Measurements</h3>
                    <div class="measurement-row">
                        <span>Waist:</span>
                        <span>${measurements.pants.waist} inches</span>
                    </div>
                    <div class="measurement-row">
                        <span>Hip:</span>
                        <span>${measurements.pants.hip} inches</span>
                    </div>
                    <div class="measurement-row">
                        <span>Inseam:</span>
                        <span>${measurements.pants.inseam} inches</span>
                    </div>
                    <div class="measurement-row">
                        <span>Length:</span>
                        <span>${measurements.pants.length} inches</span>
                    </div>
                </div>
                
                <div class="measurements-actions">
                    <p>Last updated: ${formatDate(measurements.lastUpdated)}</p>
                    <button class="btn btn-primary">Update Measurements</button>
                </div>
            `;
        }, 500);
    }
    
    // Load addresses (sample data)
    function loadAddresses() {
        const addressesGrid = document.querySelector('.addresses-grid');
        addressesGrid.innerHTML = '<p>Loading addresses...</p>';
        
        // Simulate API call
        setTimeout(() => {
            const addresses = [
                {
                    id: 1,
                    type: 'home',
                    name: 'John Doe',
                    street: '123 Main St',
                    city: 'New York',
                    state: 'NY',
                    zip: '10001',
                    phone: '(555) 123-4567',
                    isDefault: true
                },
                {
                    id: 2,
                    type: 'work',
                    name: 'John Doe',
                    street: '456 Business Ave',
                    city: 'New York',
                    state: 'NY',
                    zip: '10002',
                    phone: '(555) 987-6543',
                    isDefault: false
                }
            ];
            
            addressesGrid.innerHTML = '';
            
            if (addresses.length === 0) {
                addressesGrid.innerHTML = '<p>You have no saved addresses yet.</p>';
                return;
            }
            
            addresses.forEach(address => {
                const addressCard = document.createElement('div');
                addressCard.className = 'address-card';
                if (address.isDefault) {
                    addressCard.classList.add('default');
                }
                
                addressCard.innerHTML = `
                    <div class="address-type">${address.type.charAt(0).toUpperCase() + address.type.slice(1)}</div>
                    <div class="address-content">
                        <h3>${address.name}</h3>
                        <p>${address.street}</p>
                        <p>${address.city}, ${address.state} ${address.zip}</p>
                        <p>${address.phone}</p>
                        ${address.isDefault ? '<div class="default-badge">Default</div>' : ''}
                    </div>
                    <div class="address-actions">
                        <button class="btn btn-small btn-outline edit-address" data-id="${address.id}">Edit</button>
                        ${!address.isDefault ? '<button class="btn btn-small btn-outline set-default" data-id="' + address.id + '">Set Default</button>' : ''}
                        ${!address.isDefault ? '<button class="btn btn-small btn-outline delete-address" data-id="' + address.id + '">Delete</button>' : ''}
                    </div>
                `;
                addressesGrid.appendChild(addressCard);
            });
            
            // Add "Add New Address" button
            const addAddressCard = document.createElement('div');
            addAddressCard.className = 'address-card add-new';
            addAddressCard.innerHTML = `
                <div class="add-new-content">
                    <i class="fas fa-plus"></i>
                    <h3>Add New Address</h3>
                </div>
            `;
            addressesGrid.appendChild(addAddressCard);
        }, 500);
    }
    
    // Format date
    function formatDate(dateString) {
        const options = { year: 'numeric', month: 'long', day: 'numeric' };
        return new Date(dateString).toLocaleDateString(undefined, options);
    }
    
    // Change photo modal
    changePhotoBtn.addEventListener('click', () => {
        photoModal.style.display = 'block';
        document.body.style.overflow = 'hidden';
    });
    
    closeModal.addEventListener('click', () => {
        photoModal.style.display = 'none';
        document.body.style.overflow = 'auto';
    });
    
    window.addEventListener('click', (e) => {
        if (e.target === photoModal) {
            photoModal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    });
    
    // Account form submission
    accountForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Get form values
        const firstName = document.getElementById('first-name').value;
        const lastName = document.getElementById('last-name').value;
        const email = document.getElementById('email').value;
        const currentPassword = document.getElementById('current-password').value;
        const newPassword = document.getElementById('new-password').value;
        const confirmPassword = document.getElementById('confirm-password').value;
        
        // Validate passwords if changed
        if (newPassword || confirmPassword) {
            if (!currentPassword) {
                showNotification('Please enter your current password to make changes', 'error');
                return;
            }
            
            if (newPassword !== confirmPassword) {
                showNotification('New passwords do not match', 'error');
                return;
            }
            
            if (newPassword.length < 8) {
                showNotification('Password must be at least 8 characters', 'error');
                return;
            }
        }
        
        // In a real app, this would send to an API
        showNotification('Account updated successfully!', 'success');
        
        // Update displayed name
        const fullName = `${firstName} ${lastName}`;
        document.getElementById('username').textContent = fullName;
        document.getElementById('account-name').textContent = fullName;
        
        // Clear password fields
        document.getElementById('current-password').value = '';
        document.getElementById('new-password').value = '';
        document.getElementById('confirm-password').value = '';
    });
    
    // Initialize account page
    initAccount();
});