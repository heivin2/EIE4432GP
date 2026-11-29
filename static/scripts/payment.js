 const orderData = JSON.parse(localStorage.getItem("myOrder"));

  if (!orderData) {
    alert("No order found!");
    window.location.href = "booking.html"; 
  } else {
    document.getElementById("displayseats").innerText = "Seats: " + orderData.seats;
    document.getElementById("total").innerText = "Total: $" + orderData.totalPrice;
  }

  function processPayment() {
    const card = document.getElementById("cardnum").value;

    if (card === "") {
      alert("Please enter a card number.");
      return;
    } else if (card.toLowerCase() === "fail") {
      alert("Payment Declined!");
      return;
    } else if(card.length < 16 || card.length > 16){
      alert("Card number should be 16 digits")
      return;
    }

    alert("Processing... Payment Successful!");

    const ticketId = "Ticket-" + Math.floor(Math.random() * 9999);

  
    localStorage.removeItem("myOrder");

    document.getElementById("checkout-screen").style.display = "none";
    document.getElementById("ticket-screen").style.display = "block";
    document.getElementById("concert").innerText = orderData.concertName;
    document.getElementById("ticket-seats").innerText = orderData.seats;
    document.getElementById("id").innerText = ticketId;
  }