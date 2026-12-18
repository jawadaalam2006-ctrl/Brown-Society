/* =========================================
   Brown Society - script.js
   Handles: Today's Offer, Order form, Thank You modal
   ========================================= */

// ---------- Today's Offer button (Home page) ----------
// Shows a discount offer message when the button is clicked.
function showOffer() {
  var offerBox = document.getElementById('offer-message');
  if (offerBox) {
    offerBox.classList.toggle('show');
  }
}

// ---------- Thank You modal (Home page) ----------
// Opens the modal when the main action button is clicked.
function openThankYou() {
  var modal = document.getElementById('thankyou-modal');
  if (modal) {
    modal.classList.add('show');
  }
}

// Closes the modal when the close button is clicked.
function closeThankYou() {
  var modal = document.getElementById('thankyou-modal');
  if (modal) {
    modal.classList.remove('show');
  }
}

// Also close the modal if the user clicks outside the modal box.
function closeThankYouOutside(event) {
  var modal = document.getElementById('thankyou-modal');
  if (event.target === modal) {
    modal.classList.remove('show');
  }
}

// ---------- Order form (Order page) ----------
// Item prices (in PKR). This is used to calculate the total.
var itemPrices = {
  'Cappuccino': 550,
  'Cafe Latte': 600,
  'Iced Mocha': 750,
  'Chocolate Brownie': 450,
  'Club Sandwich': 850,
  'Croissant': 400
};

// Updates the estimated total when item or quantity changes.
function updateTotal() {
  var item = document.getElementById('item').value;
  var quantity = parseInt(document.getElementById('quantity').value, 10);
  var totalBox = document.getElementById('total-display');

  if (!totalBox) {
    return;
  }

  if (item === '' || isNaN(quantity) || quantity < 1) {
    totalBox.innerHTML = 'Select an item and quantity to see your estimated total.';
    return;
  }

  var price = itemPrices[item];
  var total = price * quantity;
  var message = 'Estimated total: <strong>PKR ' + total.toLocaleString() + '</strong> (PKR ' + price.toLocaleString() + ' x ' + quantity + ')';

  // Free delivery rule: free delivery when ordering 5 or more items.
  if (quantity >= 5) {
    message += '<br><span style="color:#3F6A4A; font-weight:600;">You qualify for FREE delivery!</span>';
  } else {
    var remaining = 5 - quantity;
    message += '<br><span style="color:#6B4F3A;">Add ' + remaining + ' more item(s) to get FREE delivery (on 5+ items).</span>';
  }

  totalBox.innerHTML = message;
}

// Handles the Place Order button click.
function placeOrder() {
  var name = document.getElementById('customerName').value.trim();
  var phone = document.getElementById('phone').value.trim();
  var item = document.getElementById('item').value;
  var quantity = parseInt(document.getElementById('quantity').value, 10);
  var messageBox = document.getElementById('form-message');

  // If name is empty, ask for the name.
  if (name === '') {
    messageBox.className = 'form-message error';
    messageBox.innerHTML = 'Please enter your name so we can confirm your order.';
    document.getElementById('customerName').focus();
    return;
  }

  // Basic checks for the other fields.
  if (phone === '') {
    messageBox.className = 'form-message error';
    messageBox.innerHTML = 'Please enter your phone number.';
    document.getElementById('phone').focus();
    return;
  }

  if (item === '') {
    messageBox.className = 'form-message error';
    messageBox.innerHTML = 'Please select an item to order.';
    document.getElementById('item').focus();
    return;
  }

  if (isNaN(quantity) || quantity < 1) {
    messageBox.className = 'form-message error';
    messageBox.innerHTML = 'Please enter a quantity of at least 1.';
    document.getElementById('quantity').focus();
    return;
  }

  // Calculate total and delivery message.
  var price = itemPrices[item];
  var total = price * quantity;
  var deliveryNote = '';

  // Discount/free delivery rule of our choice: free delivery on 5+ items.
  if (quantity >= 5) {
    deliveryNote = ' Your order qualifies for <strong>FREE delivery</strong>!';
  } else {
    deliveryNote = ' Standard delivery applies (free delivery on orders of 5 or more items).';
  }

  // Show thank you message with total.
  messageBox.className = 'form-message success';
  messageBox.innerHTML = 'Thank you, <strong>' + escapeHtml(name) + '</strong>! Your order for <strong>' + quantity + ' x ' + item + '</strong> has been received.' +
    '<br>Your total is <strong>PKR ' + total.toLocaleString() + '</strong>.' +
    deliveryNote +
    '<br>We will contact you at <strong>' + escapeHtml(phone) + '</strong> to confirm your order.';
}

// Small helper to keep the displayed name/phone safe.
function escapeHtml(text) {
  var div = document.createElement('div');
  div.appendChild(document.createTextNode(text));
  return div.innerHTML;
}
