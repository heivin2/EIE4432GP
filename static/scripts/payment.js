/*
Student ID: 26015839D, 26015388d
Student Name: Chui Chun Hei, Kwok Chun Lai
*/
 
 const orderData = JSON.parse(sessionStorage.getItem("myOrder"));

  if (!orderData) {
    alert("No order found!");
    window.location.href = "booking.html"; 
  } else {
    document.getElementById("displayseats").innerHTML="<h2 style='font-size: 36px;'><strong>Seats:</strong>"+ orderData.seats +"</h2>";
    document.getElementById("total").innerHTML = "<h2 style='font-size: 36px;'><strong>Total: $</strong>" + orderData.totalPrice; +"</h2>"
  }

  async function processPayment() {
    const card = document.getElementById("cardnum").value;
    const expdate = document.getElementById("expnum").value;
    const cvc = document.getElementById("cvc").value;

    if (card === "") {
      alert("Please enter a card number.");
      return;
    } else if (card.toLowerCase() === "fail") {
      alert("Payment Declined!");
      return;
    } else if(card.length < 16 || card.length > 16 || isNaN("")){
      alert("Credit card number should be in 16 digits and contains only number")
      return;
    }

    if (expdate === "") {
      alert("Please enter the expire date.");
      return;
    } else if (expdate.length > 5 || expdate[2] !== "/"){
        alert("Invalid format for expire date! Please use MM/YY (e.g., 10/24)")
        return;
    } const month = expdate.slice(0,2);
    const day = expdate.slice(4,5);
    if (month < 1 || month >12){
      alert("Please enter a valid month")
      return;
    } else if(day < 1 || day >31){
      alert("Please enter a valid day")
      return;
    }
    
    if (cvc < 3) {
      alert("Please enter 3-digit value for cvc");
      return;
    } 

    

    alert("Processing... Payment Successful!");

    const ticketId = "Ticket-" + Math.floor(Math.random() * 9999);

  try{
    const myticket = {
        sessionid: orderData.sessionId,
        seatid: orderData.seats
    };

    const response = await fetch('/ticket',{
      method: 'POST',
      credentials: 'include',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(myticket)
    });
    const result = await response.json();
    console.log(result);
    if (result.success){
    sessionStorage.removeItem("myOrder");

    document.getElementById("checkout").style.display = "none";
    document.getElementById("confirmation").style.display = "block";
    document.getElementById("concert").innerText = orderData.concertName;
    document.getElementById("ticket-seats").innerText = orderData.seats;
    document.getElementById("id").innerText = ticketId;
  } else{
    alert("Fail to save ticket in database")
  }
} catch (error){
  console.error("Server connection failed", error);
};
}