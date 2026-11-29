let selectedSeats = "";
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
  ConcertName = posts.session.name;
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

    if (this.classList.contains("selected")) {
      this.classList.remove("selected");
      let totalSeats = document.querySelectorAll(".seat.selected").length;
      selectedSeats = selectedSeats.replace(seatId + ",", "");
      totalPrice = totalSeats * session.price;
    } else {
      this.classList.add("selected");
      let totalSeats = document.querySelectorAll(".seat.selected").length;
      selectedSeats = selectedSeats + seatId + ",";
      totalPrice = totalSeats * session.price;
    }

    if (selectedSeats !== "") {
      document.getElementById("displayseats").innerText = selectedSeats.slice(
        0,
        -1,
      );
      document.getElementById('displayprice').innerText = `$ ${totalPrice}`
    } else {
      document.getElementById("displayseats").innerText = "None";
      document.getElementById("displayprice").innerText = "None";
    }
  });
}
});
function checkout() {
  if (selectedSeats === "") {
    alert("Please select at least one seat.");
    return;
  }

  let totalSeats = document.querySelectorAll(".seat.selected").length;

  const orderData = {
    concertName: "abc",
    seats: selectedSeats,
    totalPrice: totalSeats * session.price,
    concertTime: session.Time,
    concertId: session._id
  };

  sessionStorage.setItem("myOrder", JSON.stringify(orderData));
  window.location.href = "/payment.html";
}
