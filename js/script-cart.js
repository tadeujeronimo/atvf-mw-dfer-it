// Function to remove a product from the cart
function removeProduct(row) {
    // Get the table row element
    let tableRow = row.parentNode.parentNode.parentNode;
    
    // Remove the table row from the table
    tableRow.remove();

    checkCartEmpty();

    updateTotals();

}

function checkCartEmpty() {
    let productRows = document.querySelectorAll('tr[data-valor]');
    if (productRows.length === 0) {
        let table = document.querySelector('tbody');
        let emptyRow = document.querySelector('tr.empty-cart');
        if (!emptyRow) {
            let newRow = document.createElement('tr');
            newRow.classList.add('empty-cart');
            let newCell = document.createElement('td');
            newCell.innerHTML = '<div class="alert alert-danger fs-4"><i class="bi bi-cart-x-fill me-1"></i>Carrinho vazio!</div>';
            newCell.colSpan = 7;
            newCell.classList.add('text-center', 'fw-bold', 'text-danger');
            newRow.appendChild(newCell);
            table.insertBefore(newRow, table.firstChild);

            document.querySelector('.col-frete').textContent = Intl.NumberFormat('pt-br', {style: 'currency', currency: 'BRL'}).format(0);
            document.querySelector('.btn-finalizar').disabled = true;
        }
    }
}

// Add event listener to remove buttons
let removeButtons = document.getElementsByClassName('bi-trash');
for (let i = 0; i < removeButtons.length; i++) {
    removeButtons[i].addEventListener('click', function() {
        removeProduct(this);
    });
}

function updateTotals() {
    let subtotal = 0;
    let prices = document.querySelectorAll('.col-preco');
    prices.forEach(function(price) {
        subtotal += parseFloat(price.textContent.replace('R$', '').replace('.', '').replace(',', '.'));
    });

    let frete = parseFloat(document.querySelector('.col-frete').textContent.replace('R$', '').replace('.', '').replace(',', '.'));
    let total = subtotal + frete;

    document.querySelector('.col-subtotal').textContent = Intl.NumberFormat('pt-br', {style: 'currency', currency: 'BRL'}).format(subtotal);
    document.querySelector('.col-total').textContent = Intl.NumberFormat('pt-br', {style: 'currency', currency: 'BRL'}).format(total);
}

window.onload = function() {
    let quantityInputs = document.querySelectorAll('.form-control');

    quantityInputs.forEach(function(input) {
        input.addEventListener('change', function() {
            let row = this.closest('tr');
            let price = parseFloat(row.getAttribute('data-valor'));
            let quantity = parseInt(this.value);
            let totalPrice = price * quantity;

            row.querySelector('.col-preco').textContent = Intl.NumberFormat('pt-br', {style: 'currency', currency: 'BRL'}).format(totalPrice);

            updateTotals();
        });
    });

    let removeButtons = document.getElementsByClassName('bi-trash');
    for (let i = 0; i < removeButtons.length; i++) {
        removeButtons[i].addEventListener('click', function() {
            removeProduct(this);
            updateTotals();
        });
    }
};

document.addEventListener('DOMContentLoaded', (event) => {
    let toastEl = document.getElementById('toastCompraFinalizada');
    let toastCompra = new bootstrap.Toast(toastEl);

    document.querySelector('.btn-finalizar').addEventListener('click', function(event) {
        toastCompra.show();
    });
});