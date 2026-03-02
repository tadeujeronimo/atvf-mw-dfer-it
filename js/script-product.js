document.addEventListener("DOMContentLoaded", function() {
    var quantity = 1;

    document.querySelector('.quantity-right-plus').addEventListener('click', function(e) {
        e.preventDefault();
        var quantity = parseInt(document.querySelector('#quantity').value);
        document.querySelector('#quantity').value = quantity + 1;
    });

    document.querySelector('.quantity-left-minus').addEventListener('click', function(e) {
        e.preventDefault();
        var quantity = parseInt(document.querySelector('#quantity').value);
        if (quantity > 1) {
            document.querySelector('#quantity').value = quantity - 1;
        }
    });
});