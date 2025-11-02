// Mobile Navigation Toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
    });
});

// Donation Amount Selection
const amountButtons = document.querySelectorAll('.amount-btn');
const amountInput = document.getElementById('amount');

amountButtons.forEach(button => {
    button.addEventListener('click', () => {
        // Remove active class from all buttons
        amountButtons.forEach(btn => btn.classList.remove('active'));
        
        // Add active class to clicked button
        button.classList.add('active');
        
        // Set the amount input value
        amountInput.value = button.dataset.amount;
    });
});

// Handle custom amount input
amountInput.addEventListener('input', () => {
    // Remove active class from all buttons when user types a custom amount
    amountButtons.forEach(btn => btn.classList.remove('active'));
});

// Donation Form Submission
const donationForm = document.getElementById('donationForm');

donationForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Get form values
    const amount = parseFloat(amountInput.value);
    const fullName = document.getElementById('fullName').value;
    const email = document.getElementById('email').value;
    const cause = document.getElementById('cause').value;
    
    // Validate amount
    if (!amount || amount <= 0) {
        alert('Please enter a valid donation amount');
        return;
    }
    
    // Process payment with Razorpay
    processPayment(amount, fullName, email, cause);
});

// Razorpay Payment Integration
async function processPayment(amount, fullName, email, cause) {
    try {
        // Create order on backend
        const response = await fetch('/create-order', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                amount: amount,
                currency: 'INR',
                receipt: `receipt_${Date.now()}`
            })
        });
        
        const result = await response.json();
        
        if (!result.success) {
            throw new Error(result.message || 'Failed to create order');
        }
        
        // Get order details
        const order = result.order;
        
        // Razorpay options
        const options = {
            key: 'rzp_test_your_key_here', // Replace with your Razorpay test key
            amount: order.amount,
            currency: order.currency,
            name: 'DonateHope',
            description: `Donation for ${cause}`,
            image: 'https://example.com/your-logo.png',
            order_id: order.id,
            handler: function(response) {
                // Payment successful
                alert('Payment Successful!');
                console.log('Payment Response:', response);
                
                // Verify payment on backend
                verifyPayment(response, amount, fullName, email, cause);
            },
            prefill: {
                name: fullName,
                email: email,
            },
            theme: {
                color: '#4CAF50'
            }
        };
        
        // Create Razorpay instance and open checkout
        const rzp = new Razorpay(options);
        rzp.open();
    } catch (error) {
        console.error('Error processing payment:', error);
        alert('Failed to process payment. Please try again.');
    }
}

// Verify payment on backend
async function verifyPayment(response, amount, fullName, email, cause) {
    try {
        // Send verification request to backend
        const verifyResponse = await fetch('/verify-payment', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                razorpay_order_id: response.razorpay_order_id,
                razorpay_payment_id: response.razorpay_payment_id,
                razorpay_signature: response.razorpay_signature
            })
        });
        
        const verifyResult = await verifyResponse.json();
        
        if (verifyResult.success) {
            // Display confirmation message
            const confirmationMessage = `
                Thank you for your donation of $${amount.toFixed(2)}!
                Payment ID: ${response.razorpay_payment_id}
                Your support for ${cause} will make a difference.
            `;
            
            alert(confirmationMessage);
            
            // Reset form
            donationForm.reset();
            
            // Remove active class from amount buttons
            amountButtons.forEach(btn => btn.classList.remove('active'));
        } else {
            throw new Error(verifyResult.message || 'Payment verification failed');
        }
    } catch (error) {
        console.error('Error verifying payment:', error);
        alert('Payment verification failed. Please contact support.');
    }
}

// Handle successful payment
function handleSuccessfulPayment(response, amount, fullName, email, cause) {
    // In a real application, you would send this data to your server
    // to verify the payment and store transaction details
    
    // Display confirmation message
    const confirmationMessage = `
        Thank you for your donation of $${amount.toFixed(2)}!
        Payment ID: ${response.razorpay_payment_id}
        Your support for ${cause} will make a difference.
    `;
    
    // You could show this in a modal or redirect to a thank you page
    console.log(confirmationMessage);
    
    // Reset form
    donationForm.reset();
    
    // Remove active class from amount buttons
    amountButtons.forEach(btn => btn.classList.remove('active'));
}

// Contact Form Submission
const contactForm = document.getElementById('contactForm');

contactForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Get form values
    const name = document.getElementById('contactName').value;
    const email = document.getElementById('contactEmail').value;
    const message = document.getElementById('message').value;
    
    // In a real application, you would send this data to your server
    console.log('Contact Form Submission:', { name, email, message });
    
    // Show success message
    alert('Thank you for your message! We will get back to you soon.');
    
    // Reset form
    contactForm.reset();
});

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        const targetElement = document.querySelector(targetId);
        
        window.scrollTo({
            top: targetElement.offsetTop - 70,
            behavior: 'smooth'
        });
    });
});