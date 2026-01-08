function generate() {
    const input = document.getElementById("input").value.trim();
    const lines = input.split("\n");

    // Parse bookings
    const bookings = lines.map(line => {
        const [id, seats] = line.split(":");
        return {
            bookingId: Number(id),
            seats: seats.split(",")
        };
    });

    // Assign max boarding time based on seat label (higher number = farther from entry)
    bookings.forEach(b => {
        b.maxSeatNumber = Math.max(...b.seats.map(s => parseInt(s.match(/\d+/)[0])));
    });

    // Sort by maxSeatNumber descending, then by bookingId ascending
    bookings.sort((a, b) => {
        if (b.maxSeatNumber === a.maxSeatNumber) return a.bookingId - b.bookingId;
        return b.maxSeatNumber - a.maxSeatNumber;
    });

    // Display boarding sequence
    const output = bookings.map((b, index) => `${index + 1}. Booking ID: ${b.bookingId}`).join("\n");
    document.getElementById("output").innerText = output;

    // Display bus layout visualization
    renderBusLayout(bookings);
}

function renderBusLayout(bookings) {
    const busLayout = document.getElementById("bus-layout");
    busLayout.innerHTML = ""; // Clear previous

    // Flatten all seats with bookingId for visualization
    let seats = [];
    bookings.forEach(b => {
        b.seats.forEach(s => seats.push({seat: s, bookingId: b.bookingId}));
    });

    // Sort seats ascending (A1, A2, B1, etc.)
    seats.sort((a, b) => {
        const numA = parseInt(a.seat.match(/\d+/)[0]);
        const numB = parseInt(b.seat.match(/\d+/)[0]);
        return numA - numB;
    });

    seats.forEach(s => {
        const div = document.createElement("div");
        div.className = "bus-seat";
        div.innerText = s.seat;
        busLayout.appendChild(div);
    });
}
