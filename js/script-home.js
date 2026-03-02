window.addEventListener('scroll', function() {
    let navbarSecondary = document.querySelector('#navbar-secondary');
    let navbarPrimaryHeight = document.querySelector('#navbar-primary').offsetHeight;
    let screenWidth = window.innerWidth;

    if (window.scrollY > navbarPrimaryHeight && screenWidth >= 768) {
        navbarSecondary.classList.replace('d-none', 'd-block');
    } else {
        navbarSecondary.classList.replace('d-block', 'd-none');
    }
});

document.addEventListener('DOMContentLoaded', (event) => {
    let toastEl = document.getElementById('liveToast');
    let toastNewsletter = new bootstrap.Toast(toastEl);

    document.querySelector('form.form-newsletter').addEventListener('submit', function(event) {
        event.preventDefault();
        toastNewsletter.show();
    });
});