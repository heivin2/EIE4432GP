
document.addEventListener('DOMContentLoaded', async () => {
  const id = sessionStorage.getItem('id');
  const response = await fetch(`/sessions/`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
        id: id
    })
  });
  const posts = await response.json();
  const seats = document.querySelectorAll('.seat');
  let selectedSeats = ""; 
  for (let i = 0; i < seats.length; i++) {
    let seatId = seats[i].getAttribute('data-seat');
    let seatZone = seatId.slice(0,1);
    const seatNum = parseInt(seatId.slice(1));
        if (posts.session.seats[`maintenance_${seatZone}`].includes(seatNum)){
            seats[i].classList.add('maintenance');
            console.log(seats[i]+"added");
        }
        else if (posts.session.seats[`booked_${seatZone}`].includes(seatNum)){
            seats[i].classList.add('booked');
            console.log(seats[i]+"vadded");
        }
  }
for (let i = 0; i < seats.length; i++) {
    
    seats[i].addEventListener('click', function() {
        let seatId = seats[i].getAttribute('data-seat');


        if (this.classList.contains('booked')) {
            alert("This seat is already booked!");
            return;
        } 
        else if (this.classList.contains('maintenance')) {
            alert("This seat is under maintenance!");
            return;
        }

        if (this.classList.contains('selected')) {
            this.classList.remove('selected');
            selectedSeats = selectedSeats.replace(seatId + ",", "");
        } else {
            this.classList.add('selected');
            selectedSeats = selectedSeats + seatId + ",";
        }

        if (selectedSeats !== "") {
            document.getElementById('displayseats').innerText = selectedSeats.slice(0, -1); 
        } else {
            document.getElementById('displayseats').innerText = "None";
        }
    });
    }
});
function checkout() {
    if (selectedSeats === "") {
        alert("Please select at least one seat.");
        return;
    }

    let totalSeats = document.querySelectorAll('.seat.selected').length;

    const orderData = {
        concertName: "On Fire", 
        seats: selectedSeats, 
        totalPrice: totalSeats * 450 
    };

    localStorage.setItem("myOrder", JSON.stringify(orderData));
    window.location.href = "payment.html"; 
}
