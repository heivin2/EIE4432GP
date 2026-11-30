/*
Student ID: 26015839D, 26015388d
Student Name: Chui Chun Hei, Kwok Chun Lai
*/

let selectedSeats = [];
let ConcertName;
let totalPrice;
let session;
document.addEventListener("DOMContentLoaded", async () => {
  const id = sessionStorage.getItem("id");
  const response = await fetch(`/sessions/`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      id: id,
    }),
  });
  const posts = await response.json();
  const seats = document.querySelectorAll(".seat");
 session = posts.session;
  ConcertName = posts.concert.name;
  for (let i = 0; i < seats.length; i++) {
    let seatId = seats[i].getAttribute("data-seat");
    let seatZone = seatId.slice(0, 1);
    const seatNum = parseInt(seatId.slice(1));
    if (posts.session.seats[`maintenance_${seatZone}`].includes(seatNum)) {
      seats[i].classList.add("maintenance");
    } else if (posts.session.seats[`booked_${seatZone}`].includes(seatNum)) {
      seats[i].classList.add("booked");
    }
  seats[i].addEventListener("click", function () {
    let seatId = seats[i].getAttribute("data-seat");
    
    if (this.classList.contains("booked")) {
      alert("This seat is already booked!");
      return;
    } else if (this.classList.contains("maintenance")) {
      alert("This seat is under maintenance!");
      return;
    }

    this.classList.toggle("selected")
    if (this.classList.contains("selected")) {
      selectedSeats.push(seatId);
    } else {
      selectedSeats = selectedSeats.filter((id) => id !== seatId);
    }

    const totalSeats = selectedSeats.length;
    totalPrice = totalSeats * session.price;

    if (selectedSeats != []) {
      document.getElementById("displayseats").innerText = selectedSeats;
      document.getElementById('displayprice').innerText = `$ ${totalPrice}`
    } else {
      document.getElementById("displayseats").innerText = "None";
      document.getElementById("displayprice").innerText = "None";
    }
  });
}
});
function checkout() {
  if (selectedSeats == []) {
    alert("Please select at least one seat.");
    return;
  }

  let totalSeats = document.querySelectorAll(".seat.selected").length;

  const orderData = {
    concertName: ConcertName,
    seats: selectedSeats,
    totalPrice: totalSeats * session.price,
    concertTime: session.Time,
    sessionId: session._id
  };

  sessionStorage.setItem("myOrder", JSON.stringify(orderData));
  window.location.href = "/payment.html";
}
