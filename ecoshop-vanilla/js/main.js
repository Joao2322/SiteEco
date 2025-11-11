//NAVEGAÇÃO ATIVA
document.addEventListener('DOMContentLoaded', function() {
    const navLinks = document.querySelectorAll('.nav-menu a');
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';

    navLinks.forEach(link => {
        const href = link.getAttribute('href');
        if (href === currentPage || (currentPage === '' && href === 'index.html')) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
});

//SMOOTH SCROLL
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

//WIZARD (FORMULÁRIO MULTI-STEP)
class Wizard {
    constructor() {
        this.currentStep = 1;
        this.totalSteps = 5;
        this.formData = {
            nome: '',
            email: '',
            idade: '',
            pais: '',
            pessoasNaCasa: '',
            comprasOnline: '',
            tiposProdutos: [],
            devolucoes: '',
            comprasSustentaveis: '',
            transportePrincipal: '',
            kmSemanal: '',
            transportePublico: '',
            viagensAereas: '',
            consumoMensal: '',
            energiaRenovavel: '',
            lixoSemanal: '',
            recicla: ''
        };
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.showStep(1);
    }

    setupEventListeners() {
        const nextBtns = document.querySelectorAll('.btn-next');
        const prevBtns = document.querySelectorAll('.btn-prev');
        const submitBtn = document.querySelector('.btn-submit');

        nextBtns.forEach(btn => {
            btn.addEventListener('click', () => this.nextStep());
        });

        prevBtns.forEach(btn => {
            btn.addEventListener('click', () => this.prevStep());
        });

        if (submitBtn) {
            submitBtn.addEventListener('click', () => this.submitForm());
        }
    }

    showStep(step) {
        const steps = document.querySelectorAll('.wizard-step');
        const progressBar = document.querySelector('.progress-bar');

        steps.forEach(s => s.style.display = 'none');
        
        if (steps[step - 1]) {
            steps[step - 1].style.display = 'block';
        }

        if (progressBar) {
            const progress = (step / this.totalSteps) * 100;
            progressBar.style.width = progress + '%';
        }

        this.updateButtonStates();
    }

    nextStep() {
        if (this.validateStep(this.currentStep)) {
            if (this.currentStep < this.totalSteps) {
                this.currentStep++;
                this.showStep(this.currentStep);
            }
        } else {
            alert('Por favor, preencha todos os campos obrigatórios.');
        }
    }

    prevStep() {
        if (this.currentStep > 1) {
            this.currentStep--;
            this.showStep(this.currentStep);
        }
    }

    validateStep(step) {
        const inputs = document.querySelectorAll(`.wizard-step:nth-child(${step}) input[required], .wizard-step:nth-child(${step}) select[required]`);
        let isValid = true;

        inputs.forEach(input => {
            if (!input.value.trim()) {
                isValid = false;
                input.style.borderColor = '#ff6b6b';
            } else {
                input.style.borderColor = '';
            }
        });

        return isValid;
    }

    updateButtonStates() {
        const prevBtn = document.querySelector('.btn-prev');
        const nextBtn = document.querySelector('.btn-next');
        const submitBtn = document.querySelector('.btn-submit');

        if (prevBtn) {
            prevBtn.style.display = this.currentStep === 1 ? 'none' : 'inline-block';
        }

        if (nextBtn) {
            nextBtn.style.display = this.currentStep === this.totalSteps ? 'none' : 'inline-block';
        }

        if (submitBtn) {
            submitBtn.style.display = this.currentStep === this.totalSteps ? 'inline-block' : 'none';
        }
    }

    submitForm() {
        this.collectFormData();
        const pegada = this.calculateFootprint();
        this.saveResults(pegada);
        window.location.href = 'resultados.html';
    }

    collectFormData() {
        const inputs = document.querySelectorAll('input[type="text"], input[type="email"], input[type="number"], select');
        inputs.forEach(input => {
            if (input.name) {
                this.formData[input.name] = input.value;
            }
        });
    }

    calculateFootprint() {
        // Cálculo simplificado da pegada ecológica
        let pegada = 0;

        // Transporte (0-3 ton)
        const transporteMap = {
            'carro': 2.5,
            'onibus': 0.5,
            'bicicleta': 0.1,
            'aviao': 1.5
        };
        pegada += transporteMap[this.formData.transportePrincipal] || 1;

        // Energia (0-2 ton)
        const consumoMensal = parseInt(this.formData.consumoMensal) || 100;
        pegada += (consumoMensal / 100) * 2;

        // Compras online (0-1 ton)
        const comprasOnline = parseInt(this.formData.comprasOnline) || 5;
        pegada += (comprasOnline / 10) * 1;

        // Resíduos (0-0.5 ton)
        const lixoSemanal = parseInt(this.formData.lixoSemanal) || 5;
        pegada += (lixoSemanal / 20) * 0.5;

        return Math.round(pegada * 10) / 10;
    }

    saveResults(pegada) {
        const results = {
            pegadaTotal: pegada.toString(),
            formData: this.formData,
            data: new Date().toISOString()
        };
        sessionStorage.setItem('pegadaEcologica', JSON.stringify(results));
    }
}

//INICIALIZAR WIZARD SE ESTIVER NA PÁGINA CALCULADORA
if (document.querySelector('.wizard-container')) {
    const wizard = new Wizard();
}

//FILTRO DE PRODUTOS
class ProductFilter {
    constructor() {
        this.init();
    }

    init() {
        const filterBtns = document.querySelectorAll('.filter-btn');
        const productCards = document.querySelectorAll('.product-card');

        filterBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                filterBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');

                const category = btn.getAttribute('data-category');
                this.filterProducts(category, productCards);
            });
        });
    }

    filterProducts(category, cards) {
        cards.forEach(card => {
            if (category === 'todos' || card.getAttribute('data-category') === category) {
                card.style.display = 'block';
                setTimeout(() => card.classList.add('show'), 10);
            } else {
                card.classList.remove('show');
                setTimeout(() => card.style.display = 'none', 300);
            }
        });
    }
}

//INICIALIZAR FILTRO SE ESTIVER NA PÁGINA PRODUTOS
if (document.querySelector('.filter-btn')) {
    new ProductFilter();
}

//CARRINHO DE COMPRAS (SIMPLES)
class Cart {
    constructor() {
        this.items = this.loadCart();
        this.setupEventListeners();
    }

    setupEventListeners() {
        const addBtns = document.querySelectorAll('.btn-add-cart');
        addBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                const productName = btn.getAttribute('data-product');
                const price = parseFloat(btn.getAttribute('data-price'));
                this.addItem(productName, price);
                alert(`${productName} adicionado ao carrinho!`);
            });
        });
    }

    addItem(name, price) {
        const item = { name, price, quantity: 1 };
        const existingItem = this.items.find(i => i.name === name);

        if (existingItem) {
            existingItem.quantity++;
        } else {
            this.items.push(item);
        }

        this.saveCart();
    }

    saveCart() {
        localStorage.setItem('cart', JSON.stringify(this.items));
    }

    loadCart() {
        const cart = localStorage.getItem('cart');
        return cart ? JSON.parse(cart) : [];
    }
}

//INICIALIZAR CARRINHO
if (document.querySelector('.btn-add-cart')) {
    new Cart();
}

//ANIMAÇÕES AO SCROLL
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('fade-in');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

document.querySelectorAll('.benefit-card, .testimonial-card, .product-card').forEach(el => {
    observer.observe(el);
});

//ADICIONAR CLASSE FADE-IN AO CSS
const style = document.createElement('style');
style.textContent = `
    .benefit-card, .testimonial-card, .product-card {
        opacity: 0;
        transform: translateY(20px);
        transition: opacity 0.6s ease, transform 0.6s ease;
    }

    .fade-in {
        opacity: 1;
        transform: translateY(0);
    }
`;
document.head.appendChild(style);
