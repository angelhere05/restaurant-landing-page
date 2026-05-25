        let cart = [];

        const buttonOrder = document.querySelectorAll('.btn-order');
        
        buttonOrder.forEach(button => {
            button.addEventListener('click', function(e) {
                e.preventDefault();
                
                const namePlate = this.closest('.card').querySelector('.card-title').textContent;
                
                cart.push(namePlate);
                
                updateCart();
                
                const notification = document.getElementById('notification');
                
                notification.classList.add('show');
                notification.textContent = '✓ ' + namePlate + ' added to cart!';
                
                setTimeout(function() {
                    notification.classList.remove('show');
                }, 2000);
            });
        });

        function updateCart() {
            const counterCart = document.getElementById('counter-cart');
            counterCart.textContent = cart.length;
            
            const listCart = document.getElementById('list-cart');
            
            if (cart.length === 0) {
                listCart.innerHTML = '<p class="text-muted">The cart is empty</p>';
            } else {
                let html = '<div class="list-group">';
                cart.forEach((plate, index) => {
                    html += `
                        <div class="list-group-item d-flex justify-content-between align-items-center">
                            <span>${plate}</span>
                            <button class="btn btn-sm btn-danger" onclick="removefromCart(${index})">Remove</button>
                        </div>
                    `;
                });
                html += '</div>';
                listCart.innerHTML = html;
            }
        }

        function removefromCart(index) {
            cart.splice(index, 1);
            updateCart();
        }

        document.getElementById('btn-purchase').addEventListener('click', function() {
            if (cart.length === 0) {
                alert('The cart is empty');
                return;
            }
            
            const offcanvas = document.getElementById('offcanvasCart');
            const bsOffcanvas = bootstrap.Offcanvas.getInstance(offcanvas);
            
            if (bsOffcanvas){
                bsOffcanvas.hide();
            }
            
            cart = [];
            updateCart();
            
            const modalpurchase = new bootstrap.Modal(document.getElementById('modalpurchase'));
            modalpurchase.show();
        });

        document.querySelector('form[name="reserve"]').addEventListener('submit', function(e) {
            e.preventDefault();
            
            const modalReserve = new bootstrap.Modal(document.getElementById('modalReserve'));
            modalReserve.show();
            
            this.reset();
        });
 