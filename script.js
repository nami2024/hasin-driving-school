document.addEventListener('DOMContentLoaded', () => {
    // 1. Scroll-sensitive Navbar styling
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 40) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // 2. Mobile Menu Toggle
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const navLinks = document.getElementById('nav-links');
    
    mobileMenuBtn.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        const icon = mobileMenuBtn.querySelector('i');
        if (navLinks.classList.contains('active')) {
            icon.className = 'fa-solid fa-xmark';
        } else {
            icon.className = 'fa-solid fa-bars-staggered';
        }
    });

    // Close menu when links are clicked
    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            mobileMenuBtn.querySelector('i').className = 'fa-solid fa-bars-staggered';
        });
    });

    // 3. Scroll Triggered Animations using Intersection Observer
    const scrollElements = document.querySelectorAll('.scroll-trigger');
    
    const elementInView = (el, dividend = 1) => {
        const elementTop = el.getBoundingClientRect().top;
        return (
            elementTop <= 
            (window.innerHeight || document.documentElement.clientHeight) / dividend
        );
    };
    
    const displayScrollElement = (element) => {
        element.classList.add('active');
    };
    
    const handleScrollAnimation = () => {
        scrollElements.forEach((el) => {
            if (elementInView(el, 1.15)) {
                displayScrollElement(el);
            }
        });
    };
    
    window.addEventListener('scroll', () => {
        handleScrollAnimation();
    });
    
    // Trigger once on load
    setTimeout(handleScrollAnimation, 150);

    // 4. Dynamic Fee Calculator
    const calcDays = document.getElementById('calc-days');
    const vehiclePreference = document.getElementById('vehicle-preference');
    const calcFee = document.getElementById('calc-fee');

    function updateEstimatedFee() {
        const days = parseInt(calcDays.value) || 0;
        const carType = vehiclePreference.value;
        
        let dailyRate = 400; // default Non-AC car (৳4,000 / 10 days base, i.e. ৳400/day)
        if (carType === 'ac') {
            dailyRate = 600; // AC car (৳6,000 / 10 days base, i.e. ৳600/day)
        }

        // Calculation: days * dailyRate + one time safety study pack (৳500)
        const base = days * dailyRate;
        const safetyPack = 500;
        const total = base > 0 ? base + safetyPack : 0;

        calcFee.textContent = `৳${total.toLocaleString()}`;
    }

    calcDays.addEventListener('input', updateEstimatedFee);
    vehiclePreference.addEventListener('change', updateEstimatedFee);
    updateEstimatedFee(); // Run on startup

    // 5. Batch Selector binding
    const batchSelectBtns = document.querySelectorAll('.batch-select-btn');
    const selectedBatchForm = document.getElementById('selected-batch');

    batchSelectBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const batch = btn.getAttribute('data-batch');
            if (batch && selectedBatchForm) {
                selectedBatchForm.value = batch;
            }
        });
    });

    // Hook calculator Apply button to focus form and set batch to custom
    const calcApplyBtn = document.querySelector('.calc-apply-btn');
    if (calcApplyBtn) {
        calcApplyBtn.addEventListener('click', (e) => {
            e.preventDefault();
            selectedBatchForm.value = 'Custom Plan';
            document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
        });
    }

    // 6. Admission Form callback simulation with custom animation
    const admissionForm = document.getElementById('admission-form');
    const formMsg = document.getElementById('form-msg');

    admissionForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const name = document.getElementById('user-name').value;
        const phone = document.getElementById('user-phone').value;
        const batch = selectedBatchForm.value;
        const submitBtn = admissionForm.querySelector('.submit-btn');

        // Loading visual state
        submitBtn.disabled = true;
        submitBtn.textContent = 'Sending Request...';
        submitBtn.style.opacity = '0.7';

        setTimeout(() => {
            submitBtn.disabled = false;
            submitBtn.textContent = 'Submit Booking Request';
            submitBtn.style.opacity = '1';

            // Show success message with scale animation
            formMsg.className = 'form-msg success animate-zoom-in';
            formMsg.innerHTML = `<strong>Request Sent Successfully!</strong><br>Thank you, ${name}. We have logged your enrollment for the <strong>${batch}</strong> (includes 1-week mechanical class). We will call you at <strong>${phone}</strong> shortly.`;
            formMsg.scrollIntoView({ behavior: 'smooth', block: 'nearest' });

            // Reset form
            admissionForm.reset();
        }, 1200);
    });
});
