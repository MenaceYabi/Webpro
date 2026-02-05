// ========================================
// BACKEND - WEBMARKET PRO
// Plateforme de Vente de Sites Web
// Par: Mekondane Albert 2
// ========================================

class WebMarketDB {
    constructor() {
        this.init();
    }

    init() {
        if (!localStorage.getItem('webmarketDB')) {
            const initialData = {
                websites: [],
                sales: [],
                customers: [],
                messages: [],
                settings: {
                    vendorName: 'Mekondane Albert 2',
                    email: 'contact@webmarket.cm',
                    phone: '+237 690 000 000',
                    commission: 10
                }
            };
            localStorage.setItem('webmarketDB', JSON.stringify(initialData));
            this.addSampleData();
        }
    }

    addSampleData() {
        // Ajouter des sites d'exemple
        this.addWebsite({
            title: 'Site E-commerce Complet',
            category: 'E-commerce',
            price: 500000,
            description: 'Plateforme e-commerce complète avec panier, paiement mobile money, gestion produits et clients. Interface moderne et responsive.',
            technologies: 'HTML, CSS, JavaScript, PHP, MySQL',
            features: 'Responsive, Panier d\'achats, Paiement Mobile Money, Dashboard Admin, Gestion Stock',
            demoUrl: '',
            files: null,
            screenshot: null
        });

        this.addWebsite({
            title: 'Système Gestion Centre Santé',
            category: 'Gestion',
            price: 750000,
            description: 'Système complet de gestion pour centre de santé avec patients, rendez-vous, pharmacie, facturation et lits.',
            technologies: 'HTML, CSS, JavaScript, LocalStorage',
            features: 'Gestion Patients, RDV, Pharmacie, Lits, Facturation, Rapports',
            demoUrl: '',
            files: null,
            screenshot: null
        });

        this.addWebsite({
            title: 'Portfolio Créatif',
            category: 'Portfolio',
            price: 150000,
            description: 'Portfolio professionnel moderne avec animations, galerie projets et formulaire de contact.',
            technologies: 'HTML, CSS, JavaScript',
            features: 'Animations CSS, Galerie, Formulaire Contact, Responsive',
            demoUrl: '',
            files: null,
            screenshot: null
        });

        this.addWebsite({
            title: 'Blog Multi-auteurs',
            category: 'Blog',
            price: 300000,
            description: 'Plateforme de blogging avec système de publication, commentaires et gestion multi-auteurs.',
            technologies: 'HTML, CSS, JavaScript, PHP, MySQL',
            features: 'Publication Articles, Commentaires, Multi-auteurs, SEO Optimisé',
            demoUrl: '',
            files: null,
            screenshot: null
        });

        this.addWebsite({
            title: 'Landing Page Startup',
            category: 'Landing Page',
            price: 100000,
            description: 'Page d\'atterrissage moderne pour startup avec sections call-to-action et formulaire.',
            technologies: 'HTML, CSS, JavaScript',
            features: 'Design Moderne, CTA, Formulaire Lead, Animations',
            demoUrl: '',
            files: null,
            screenshot: null
        });

        // Ajouter des clients d'exemple
        this.addCustomer({
            name: 'Entreprise Tech Solutions',
            email: 'contact@techsolutions.cm',
            phone: '+237 670 111 222'
        });

        this.addCustomer({
            name: 'StartUp Innovate',
            email: 'info@innovate.cm',
            phone: '+237 670 333 444'
        });

        // Ajouter des ventes d'exemple
        const websites = this.getWebsites();
        const customers = this.getCustomers();
        if (websites.length > 0 && customers.length > 0) {
            this.addSale({
                websiteId: websites[0].id,
                customerId: customers[0].id,
                price: websites[0].price
            });
        }
    }

    getData() {
        return JSON.parse(localStorage.getItem('webmarketDB'));
    }

    saveData(data) {
        localStorage.setItem('webmarketDB', JSON.stringify(data));
    }

    // ========== GESTION DES SITES WEB ==========
    addWebsite(websiteData) {
        const data = this.getData();
        const id = data.websites.length > 0 ? Math.max(...data.websites.map(w => w.id)) + 1 : 1;

        const website = {
            id,
            websiteId: `WEB${String(id).padStart(4, '0')}`,
            title: websiteData.title,
            category: websiteData.category,
            price: parseFloat(websiteData.price),
            description: websiteData.description,
            technologies: websiteData.technologies,
            features: websiteData.features,
            demoUrl: websiteData.demoUrl || '',
            files: websiteData.files,
            screenshot: websiteData.screenshot,
            views: 0,
            status: 'En vente',
            createdAt: new Date().toISOString(),
            sold: false
        };

        data.websites.push(website);
        this.saveData(data);
        return website;
    }

    getWebsites() {
        return this.getData().websites;
    }

    getAvailableWebsites() {
        return this.getData().websites.filter(w => w.status === 'En vente' && !w.sold);
    }

    getWebsiteById(id) {
        return this.getData().websites.find(w => w.id === id);
    }

    updateWebsiteViews(id) {
        const data = this.getData();
        const website = data.websites.find(w => w.id === id);
        if (website) {
            website.views++;
            this.saveData(data);
        }
    }

    deleteWebsite(id) {
        const data = this.getData();
        data.websites = data.websites.filter(w => w.id !== id);
        this.saveData(data);
    }

    markAsSold(websiteId) {
        const data = this.getData();
        const website = data.websites.find(w => w.id === websiteId);
        if (website) {
            website.sold = true;
            website.status = 'Vendu';
            this.saveData(data);
        }
    }

    // ========== GESTION DES VENTES ==========
    addSale(saleData) {
        const data = this.getData();
        const id = data.sales.length > 0 ? Math.max(...data.sales.map(s => s.id)) + 1 : 1;

        const website = data.websites.find(w => w.id === saleData.websiteId);
        const customer = data.customers.find(c => c.id === saleData.customerId);

        const sale = {
            id,
            saleId: `SALE${String(id).padStart(5, '0')}`,
            websiteId: saleData.websiteId,
            websiteTitle: website ? website.title : '',
            customerId: saleData.customerId,
            customerName: customer ? customer.name : '',
            customerEmail: customer ? customer.email : '',
            price: parseFloat(saleData.price),
            commission: parseFloat(saleData.price) * (data.settings.commission / 100),
            netAmount: parseFloat(saleData.price) * (1 - data.settings.commission / 100),
            status: 'Complétée',
            date: new Date().toISOString()
        };

        data.sales.push(sale);
        
        // Mettre à jour le client
        if (customer) {
            customer.totalPurchases = (customer.totalPurchases || 0) + 1;
            customer.totalSpent = (customer.totalSpent || 0) + sale.price;
        }

        // Marquer le site comme vendu
        this.markAsSold(saleData.websiteId);

        this.saveData(data);
        return sale;
    }

    getSales() {
        return this.getData().sales;
    }

    getRecentSales(limit = 5) {
        return this.getData().sales.slice(-limit).reverse();
    }

    getTotalRevenue() {
        return this.getData().sales.reduce((sum, s) => sum + s.netAmount, 0);
    }

    getMonthlyRevenue() {
        const now = new Date();
        const firstDay = new Date(now.getFullYear(), now.getMonth(), 1);
        return this.getData().sales
            .filter(s => new Date(s.date) >= firstDay)
            .reduce((sum, s) => sum + s.netAmount, 0);
    }

    // ========== GESTION DES CLIENTS ==========
    addCustomer(customerData) {
        const data = this.getData();
        const id = data.customers.length > 0 ? Math.max(...data.customers.map(c => c.id)) + 1 : 1;

        const customer = {
            id,
            customerId: `CUST${String(id).padStart(4, '0')}`,
            name: customerData.name,
            email: customerData.email,
            phone: customerData.phone,
            totalPurchases: 0,
            totalSpent: 0,
            createdAt: new Date().toISOString()
        };

        data.customers.push(customer);
        this.saveData(data);
        return customer;
    }

    getCustomers() {
        return this.getData().customers;
    }

    getCustomerById(id) {
        return this.getData().customers.find(c => c.id === id);
    }

    deleteCustomer(id) {
        const data = this.getData();
        data.customers = data.customers.filter(c => c.id !== id);
        this.saveData(data);
    }

    // ========== GESTION DES MESSAGES ==========
    addMessage(messageData) {
        const data = this.getData();
        const id = data.messages.length > 0 ? Math.max(...data.messages.map(m => m.id)) + 1 : 1;

        const website = data.websites.find(w => w.id === messageData.websiteId);

        const message = {
            id,
            from: messageData.from,
            email: messageData.email,
            subject: messageData.subject,
            message: messageData.message,
            websiteId: messageData.websiteId,
            websiteTitle: website ? website.title : '',
            date: new Date().toISOString(),
            read: false
        };

        data.messages.push(message);
        this.saveData(data);
        return message;
    }

    getMessages() {
        return this.getData().messages;
    }

    markMessageAsRead(id) {
        const data = this.getData();
        const message = data.messages.find(m => m.id === id);
        if (message) {
            message.read = true;
            this.saveData(data);
        }
    }

    deleteMessage(id) {
        const data = this.getData();
        data.messages = data.messages.filter(m => m.id !== id);
        this.saveData(data);
    }

    // ========== STATISTIQUES ==========
    getStats() {
        const data = this.getData();
        const totalWebsites = data.websites.filter(w => !w.sold).length;
        const totalSales = data.sales.length;
        const totalRevenue = this.getTotalRevenue();
        const totalVisitors = data.websites.reduce((sum, w) => sum + w.views, 0);

        return {
            totalWebsites,
            totalSales,
            totalRevenue,
            totalVisitors
        };
    }

    getPopularWebsites(limit = 5) {
        return this.getData().websites
            .filter(w => !w.sold)
            .sort((a, b) => b.views - a.views)
            .slice(0, limit);
    }

    getCategoryPerformance() {
        const data = this.getData();
        const categories = {};

        data.websites.forEach(website => {
            if (!categories[website.category]) {
                categories[website.category] = {
                    category: website.category,
                    sites: 0,
                    sales: 0,
                    revenue: 0
                };
            }
            categories[website.category].sites++;
        });

        data.sales.forEach(sale => {
            const website = data.websites.find(w => w.id === sale.websiteId);
            if (website && categories[website.category]) {
                categories[website.category].sales++;
                categories[website.category].revenue += sale.netAmount;
            }
        });

        return Object.values(categories);
    }

    getConversionRate() {
        const data = this.getData();
        const totalViews = data.websites.reduce((sum, w) => sum + w.views, 0);
        const totalSales = data.sales.length;
        return totalViews > 0 ? ((totalSales / totalViews) * 100).toFixed(2) : 0;
    }

    getAverageCart() {
        const data = this.getData();
        const totalSales = data.sales.length;
        const totalRevenue = data.sales.reduce((sum, s) => sum + s.price, 0);
        return totalSales > 0 ? Math.round(totalRevenue / totalSales) : 0;
    }
}

// ========================================
// INTERFACE UTILISATEUR
// ========================================

const db = new WebMarketDB();

// Fonction d'initialisation
function init() {
    loadDashboard();
}

// Navigation
function showPage(pageId) {
    document.querySelectorAll('.page').forEach(p => p.classList.add('page-hidden'));
    document.getElementById(pageId).classList.remove('page-hidden');
    document.querySelectorAll('.menu-item').forEach(m => m.classList.remove('active'));
    event.currentTarget.classList.add('active');

    switch(pageId) {
        case 'dashboard':
            loadDashboard();
            break;
        case 'websites':
            loadWebsites();
            break;
        case 'marketplace':
            loadMarketplace();
            break;
        case 'sales':
            loadSales();
            break;
        case 'customers':
            loadCustomers();
            break;
        case 'analytics':
            loadAnalytics();
            break;
        case 'messages':
            loadMessages();
            break;
    }
}

// ========== DASHBOARD ==========
function loadDashboard() {
    const stats = db.getStats();
    
    document.getElementById('totalWebsites').textContent = stats.totalWebsites;
    document.getElementById('totalSales').textContent = stats.totalSales;
    document.getElementById('totalRevenue').textContent = stats.totalRevenue.toLocaleString() + ' FCFA';
    document.getElementById('totalVisitors').textContent = stats.totalVisitors;

    // Ventes récentes
    const recentSales = db.getRecentSales(5);
    const salesList = document.getElementById('recentSalesList');
    salesList.innerHTML = '';
    
    recentSales.forEach(sale => {
        salesList.innerHTML += `
            <tr>
                <td>${sale.websiteTitle}</td>
                <td>${sale.price.toLocaleString()} FCFA</td>
                <td>${formatDate(sale.date)}</td>
            </tr>
        `;
    });

    if (recentSales.length === 0) {
        salesList.innerHTML = '<tr><td colspan="3" style="text-align: center;">Aucune vente</td></tr>';
    }

    // Sites populaires
    const popularSites = db.getPopularWebsites(5);
    const popularList = document.getElementById('popularSitesList');
    popularList.innerHTML = '';

    popularSites.forEach(site => {
        popularList.innerHTML += `
            <tr>
                <td>${site.title}</td>
                <td>${site.views}</td>
                <td>${site.price.toLocaleString()} FCFA</td>
            </tr>
        `;
    });

    if (popularSites.length === 0) {
        popularList.innerHTML = '<tr><td colspan="3" style="text-align: center;">Aucun site</td></tr>';
    }
}

// ========== MES SITES ==========
function loadWebsites() {
    const websites = db.getWebsites();
    const grid = document.getElementById('websitesGrid');
    grid.innerHTML = '';

    websites.forEach(site => {
        const statusBadge = site.sold ? 
            '<span class="badge badge-success">Vendu</span>' : 
            '<span class="badge badge-info">En vente</span>';

        grid.innerHTML += `
            <div class="website-card">
                <div class="website-thumbnail">${getEmojiForCategory(site.category)}</div>
                <div class="website-info">
                    <div class="website-title">${site.title}</div>
                    <div class="website-price">${site.price.toLocaleString()} FCFA</div>
                    <div class="website-description">${site.description.substring(0, 100)}...</div>
                    <div class="website-tags">
                        <span class="tag">${site.category}</span>
                        ${statusBadge}
                        <span class="tag">👁️ ${site.views}</span>
                    </div>
                    <div style="display: flex; gap: 10px;">
                        <button class="btn btn-primary btn-small" onclick="viewSiteDetails(${site.id})">Détails</button>
                        ${!site.sold ? `<button class="btn btn-danger btn-small" onclick="deleteWebsite(${site.id})">Supprimer</button>` : ''}
                    </div>
                </div>
            </div>
        `;
    });

    if (websites.length === 0) {
        grid.innerHTML = '<p style="text-align: center; padding: 40px; color: #7f8c8d;">Aucun site ajouté. Cliquez sur "Ajouter un Site" pour commencer.</p>';
    }
}

function searchWebsites() {
    const term = document.getElementById('searchWebsites').value.toLowerCase();
    const websites = db.getWebsites().filter(w => 
        w.title.toLowerCase().includes(term) || 
        w.description.toLowerCase().includes(term) ||
        w.category.toLowerCase().includes(term)
    );

    const grid = document.getElementById('websitesGrid');
    grid.innerHTML = '';

    websites.forEach(site => {
        const statusBadge = site.sold ? 
            '<span class="badge badge-success">Vendu</span>' : 
            '<span class="badge badge-info">En vente</span>';

        grid.innerHTML += `
            <div class="website-card">
                <div class="website-thumbnail">${getEmojiForCategory(site.category)}</div>
                <div class="website-info">
                    <div class="website-title">${site.title}</div>
                    <div class="website-price">${site.price.toLocaleString()} FCFA</div>
                    <div class="website-description">${site.description.substring(0, 100)}...</div>
                    <div class="website-tags">
                        <span class="tag">${site.category}</span>
                        ${statusBadge}
                    </div>
                    <div style="display: flex; gap: 10px;">
                        <button class="btn btn-primary btn-small" onclick="viewSiteDetails(${site.id})">Détails</button>
                        ${!site.sold ? `<button class="btn btn-danger btn-small" onclick="deleteWebsite(${site.id})">Supprimer</button>` : ''}
                    </div>
                </div>
            </div>
        `;
    });
}

// ========== MARKETPLACE ==========
function loadMarketplace() {
    const websites = db.getAvailableWebsites();
    const grid = document.getElementById('marketplaceGrid');
    grid.innerHTML = '';

    websites.forEach(site => {
        grid.innerHTML += `
            <div class="website-card">
                <div class="website-thumbnail">${getEmojiForCategory(site.category)}</div>
                <div class="website-info">
                    <div class="website-title">${site.title}</div>
                    <div class="website-price">${site.price.toLocaleString()} FCFA</div>
                    <div class="website-description">${site.description.substring(0, 100)}...</div>
                    <div class="website-tags">
                        <span class="tag">${site.category}</span>
                        <span class="tag">👁️ ${site.views}</span>
                    </div>
                    <button class="btn btn-primary" style="width: 100%;" onclick="viewAndBuy(${site.id})">Voir & Acheter</button>
                </div>
            </div>
        `;
    });

    if (websites.length === 0) {
        grid.innerHTML = '<p style="text-align: center; padding: 40px; color: #7f8c8d;">Aucun site disponible actuellement.</p>';
    }
}

function searchMarketplace() {
    const term = document.getElementById('searchMarketplace').value.toLowerCase();
    const category = document.getElementById('filterCategory').value;
    
    let websites = db.getAvailableWebsites();
    
    if (term) {
        websites = websites.filter(w => 
            w.title.toLowerCase().includes(term) || 
            w.description.toLowerCase().includes(term)
        );
    }
    
    if (category) {
        websites = websites.filter(w => w.category === category);
    }

    const grid = document.getElementById('marketplaceGrid');
    grid.innerHTML = '';

    websites.forEach(site => {
        grid.innerHTML += `
            <div class="website-card">
                <div class="website-thumbnail">${getEmojiForCategory(site.category)}</div>
                <div class="website-info">
                    <div class="website-title">${site.title}</div>
                    <div class="website-price">${site.price.toLocaleString()} FCFA</div>
                    <div class="website-description">${site.description.substring(0, 100)}...</div>
                    <div class="website-tags">
                        <span class="tag">${site.category}</span>
                        <span class="tag">👁️ ${site.views}</span>
                    </div>
                    <button class="btn btn-primary" style="width: 100%;" onclick="viewAndBuy(${site.id})">Voir & Acheter</button>
                </div>
            </div>
        `;
    });
}

function filterMarketplace() {
    searchMarketplace();
}

function viewAndBuy(websiteId) {
    db.updateWebsiteViews(websiteId);
    viewSiteDetails(websiteId);
}

// ========== VENTES ==========
function loadSales() {
    const sales = db.getSales();
    const table = document.getElementById('salesTable');
    table.innerHTML = '';

    sales.forEach(sale => {
        table.innerHTML += `
            <tr>
                <td>${sale.saleId}</td>
                <td>${sale.websiteTitle}</td>
                <td>${sale.customerName}</td>
                <td>${sale.price.toLocaleString()} FCFA</td>
                <td>${formatDate(sale.date)}</td>
                <td><span class="badge badge-success">${sale.status}</span></td>
                <td>
                    <button class="btn btn-primary btn-small">Détails</button>
                </td>
            </tr>
        `;
    });

    if (sales.length === 0) {
        table.innerHTML = '<tr><td colspan="7" style="text-align: center;">Aucune vente</td></tr>';
    }
}

// ========== CLIENTS ==========
function loadCustomers() {
    const customers = db.getCustomers();
    const table = document.getElementById('customersTable');
    table.innerHTML = '';

    customers.forEach(customer => {
        table.innerHTML += `
            <tr>
                <td>${customer.customerId}</td>
                <td>${customer.name}</td>
                <td>${customer.email}</td>
                <td>${customer.phone}</td>
                <td>${customer.totalPurchases || 0}</td>
                <td>${(customer.totalSpent || 0).toLocaleString()} FCFA</td>
                <td>
                    <button class="btn btn-danger btn-small" onclick="deleteCustomer(${customer.id})">Supprimer</button>
                </td>
            </tr>
        `;
    });

    if (customers.length === 0) {
        table.innerHTML = '<tr><td colspan="7" style="text-align: center;">Aucun client</td></tr>';
    }
}

function deleteCustomer(id) {
    if (confirm('Supprimer ce client?')) {
        db.deleteCustomer(id);
        loadCustomers();
    }
}

// ========== ANALYTIQUES ==========
function loadAnalytics() {
    const conversionRate = db.getConversionRate();
    const averageCart = db.getAverageCart();
    const stats = db.getStats();
    const monthlyRevenue = db.getMonthlyRevenue();

    document.getElementById('conversionRate').textContent = conversionRate + '%';
    document.getElementById('averageCart').textContent = averageCart.toLocaleString() + ' FCFA';
    document.getElementById('totalViews').textContent = stats.totalVisitors;
    document.getElementById('monthlyRevenue').textContent = monthlyRevenue.toLocaleString() + ' FCFA';

    // Performance par catégorie
    const categoryPerf = db.getCategoryPerformance();
    const perfTable = document.getElementById('categoryPerformance');
    perfTable.innerHTML = '';

    categoryPerf.forEach(cat => {
        perfTable.innerHTML += `
            <tr>
                <td>${cat.category}</td>
                <td>${cat.sites}</td>
                <td>${cat.sales}</td>
                <td>${cat.revenue.toLocaleString()} FCFA</td>
            </tr>
        `;
    });

    if (categoryPerf.length === 0) {
        perfTable.innerHTML = '<tr><td colspan="4" style="text-align: center;">Aucune donnée</td></tr>';
    }
}

// ========== MESSAGES ==========
function loadMessages() {
    const messages = db.getMessages();
    const table = document.getElementById('messagesTable');
    table.innerHTML = '';

    messages.forEach(msg => {
        const readBadge = msg.read ? 
            '<span class="badge badge-success">Lu</span>' : 
            '<span class="badge badge-warning">Non lu</span>';

        table.innerHTML += `
            <tr style="${!msg.read ? 'font-weight: bold;' : ''}">
                <td>${msg.from}</td>
                <td>${msg.subject}</td>
                <td>${msg.websiteTitle}</td>
                <td>${formatDate(msg.date)}</td>
                <td>
                    ${readBadge}
                    <button class="btn btn-primary btn-small" onclick="readMessage(${msg.id})">Lire</button>
                    <button class="btn btn-danger btn-small" onclick="deleteMessage(${msg.id})">Supprimer</button>
                </td>
            </tr>
        `;
    });

    if (messages.length === 0) {
        table.innerHTML = '<tr><td colspan="5" style="text-align: center;">Aucun message</td></tr>';
    }
}

function readMessage(id) {
    db.markMessageAsRead(id);
    const message = db.getMessages().find(m => m.id === id);
    if (message) {
        alert(`De: ${message.from}\nEmail: ${message.email}\nSujet: ${message.subject}\n\nMessage:\n${message.message}`);
    }
    loadMessages();
}

function deleteMessage(id) {
    if (confirm('Supprimer ce message?')) {
        db.deleteMessage(id);
        loadMessages();
    }
}

// ========== MODALS ==========
function showAddWebsiteModal() {
    document.getElementById('websiteModal').style.display = 'block';
}

function closeModal(modalId) {
    document.getElementById(modalId).style.display = 'none';
}

function addWebsite(e) {
    e.preventDefault();

    const websiteData = {
        title: document.getElementById('websiteTitle').value,
        category: document.getElementById('websiteCategory').value,
        price: document.getElementById('websitePrice').value,
        description: document.getElementById('websiteDescription').value,
        technologies: document.getElementById('websiteTechnologies').value,
        features: document.getElementById('websiteFeatures').value,
        demoUrl: document.getElementById('websiteDemoUrl').value,
        files: window.uploadedFile || null,
        screenshot: window.uploadedScreenshot || null
    };

    db.addWebsite(websiteData);
    closeModal('websiteModal');
    loadWebsites();
    loadDashboard();
    e.target.reset();
    document.getElementById('fileName').textContent = '';
    document.getElementById('screenshotPreview').style.display = 'none';
    alert('Site ajouté avec succès!');
}

function deleteWebsite(id) {
    if (confirm('Supprimer ce site?')) {
        db.deleteWebsite(id);
        loadWebsites();
        loadDashboard();
        alert('Site supprimé!');
    }
}

function viewSiteDetails(id) {
    const site = db.getWebsiteById(id);
    if (!site) return;

    const techArray = site.technologies.split(',').map(t => t.trim());
    const featuresArray = site.features.split(',').map(f => f.trim());

    const content = `
        <h2>${site.title}</h2>
        <div class="website-price" style="margin: 20px 0;">${site.price.toLocaleString()} FCFA</div>
        
        <div style="margin-bottom: 20px;">
            <span class="badge badge-info">${site.category}</span>
            <span class="badge badge-success">👁️ ${site.views} vues</span>
            ${site.sold ? '<span class="badge badge-danger">Vendu</span>' : ''}
        </div>

        <h3>Description</h3>
        <p style="margin-bottom: 20px; line-height: 1.6;">${site.description}</p>

        <h3>Technologies</h3>
        <div class="website-tags" style="margin-bottom: 20px;">
            ${techArray.map(tech => `<span class="tag">${tech}</span>`).join('')}
        </div>

        <h3>Fonctionnalités</h3>
        <ul style="margin-bottom: 20px; line-height: 1.8;">
            ${featuresArray.map(feature => `<li>${feature}</li>`).join('')}
        </ul>

        ${site.demoUrl ? `<p><strong>Démo:</strong> <a href="${site.demoUrl}" target="_blank">${site.demoUrl}</a></p>` : ''}

        ${!site.sold ? `
            <div style="margin-top: 30px;">
                <button class="btn btn-primary" onclick="initiatepurchase(${site.id})">💰 Acheter ce Site</button>
                <button class="btn btn-success" onclick="contactSeller(${site.id})">💬 Contacter le Vendeur</button>
            </div>
        ` : '<p style="color: #e74c3c; font-weight: bold; margin-top: 20px;">Ce site a été vendu.</p>'}
    `;

    document.getElementById('siteDetailsContent').innerHTML = content;
    document.getElementById('siteDetailsModal').style.display = 'block';
}

function initiateurchase(websiteId) {
    const site = db.getWebsiteById(websiteId);
    if (!site) return;

    const customerName = prompt('Votre nom/entreprise:');
    if (!customerName) return;

    const customerEmail = prompt('Votre email:');
    if (!customerEmail) return;

    const customerPhone = prompt('Votre téléphone:');
    if (!customerPhone) return;

    // Créer ou récupérer le client
    let customer = db.getCustomers().find(c => c.email === customerEmail);
    if (!customer) {
        customer = db.addCustomer({
            name: customerName,
            email: customerEmail,
            phone: customerPhone
        });
    }

    // Créer la vente
    db.addSale({
        websiteId: websiteId,
        customerId: customer.id,
        price: site.price
    });

    closeModal('siteDetailsModal');
    alert(`Merci pour votre achat!\n\nVous recevrez les fichiers du site par email à ${customerEmail}.\n\nMontant: ${site.price.toLocaleString()} FCFA`);
    
    loadDashboard();
    loadMarketplace();
    loadSales();
}

function contactSeller(websiteId) {
    const site = db.getWebsiteById(websiteId);
    if (!site) return;

    const from = prompt('Votre nom:');
    if (!from) return;

    const email = prompt('Votre email:');
    if (!email) return;

    const subject = prompt('Sujet:');
    if (!subject) return;

    const message = prompt('Votre message:');
    if (!message) return;

    db.addMessage({
        from: from,
        email: email,
        subject: subject,
        message: message,
        websiteId: websiteId
    });

    alert('Message envoyé! Le vendeur vous contactera bientôt.');
}

// ========== UPLOAD FILES ==========
function handleFileUpload(event) {
    const file = event.target.files[0];
    if (file) {
        window.uploadedFile = file.name;
        document.getElementById('fileName').textContent = `✓ ${file.name}`;
    }
}

function handleScreenshotUpload(event) {
    const file = event.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = function(e) {
            window.uploadedScreenshot = e.target.result;
            const preview = document.getElementById('screenshotPreview');
            preview.src = e.target.result;
            preview.style.display = 'block';
        };
        reader.readAsDataURL(file);
    }
}

// ========== UTILITAIRES ==========
function getEmojiForCategory(category) {
    const emojis = {
        'E-commerce': '🛒',
        'Blog': '📝',
        'Portfolio': '🎨',
        'Corporate': '🏢',
        'Landing Page': '🚀',
        'Gestion': '📊'
    };
    return emojis[category] || '🌐';
}

function formatDate(dateString) {
    const date = new Date(dateString);
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const year = date.getFullYear();
    return `${day}/${month}/${year}`;
}

window.onclick = function(event) {
    if (event.target.classList.contains('modal')) {
        event.target.style.display = 'none';
    }
}

window.onload = init;
