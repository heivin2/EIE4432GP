const seats = document.querySelectorAll('.seat');
let selectedSeats = ""; 

for (let i = 0; i < seats.length; i++) {
    
    seats[i].onclick = function() {
        let seatId = this.getAttribute('data-seat');
        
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
            document.getElementById('display-seats').innerText = selectedSeats.slice(0, -1); 
        } else {
            document.getElementById('display-seats').innerText = "None";
        }
    };
}

function goToCheckout() {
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