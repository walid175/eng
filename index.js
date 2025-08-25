document.addEventListener('DOMContentLoaded', function() {
    const navLinks = document.querySelectorAll('.nav-link');
    const logo = document.querySelector('.logo');

    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            this.classList.add('active');
            setTimeout(() => {
                this.classList.remove('active');
            }, 350);
        });
    });

    logo.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-4px)';
        this.style.textShadow = '0 4px 15px rgba(249, 245, 235, 0.5)';
    });
    
    logo.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0)';
        this.style.textShadow = 'none';
    });
});





let lastScroll = 0;
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    if(currentScroll > lastScroll){
        // التمرير للأسفل -> اخفاء الناف بار
        navbar.style.top = '-100px';
    } else {
        // التمرير للأعلى -> اظهار الناف بار
        navbar.style.top = '0';
    }
    lastScroll = currentScroll;
});

// كود صغير لإضافة حركة للأرقام عند التمرير
const stats = document.querySelectorAll('.stat h3');
stats.forEach(stat => {
    let value = parseInt(stat.innerText);
    stat.innerText = '0';
    let counter = 0;
    const step = Math.ceil(value / 38);
    const interval = setInterval(() => {
        counter += step;
        if(counter >= value) { counter = value; clearInterval(interval); }
        stat.innerText = counter + (stat.innerText.includes('+') ? '+' : '');
    }, 20);
});