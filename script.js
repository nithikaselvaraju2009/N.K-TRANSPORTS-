document.addEventListener("DOMContentLoaded", () => {
  if (window.lucide) lucide.createIcons();
  document.getElementById("year").textContent = new Date().getFullYear();

  const menuButton = document.getElementById("mobileMenuBtn");
  const menu = document.getElementById("mobileMenu");
  menuButton?.addEventListener("click", () => menu.classList.toggle("hidden"));
  document.querySelectorAll(".mobile-nav-link").forEach(link => link.addEventListener("click", () => menu.classList.add("hidden")));

  const dateInput = document.getElementById("travelDate");
  if (dateInput) dateInput.min = new Date().toISOString().split("T")[0];

  document.querySelectorAll(".faq-toggle").forEach(button => {
    button.addEventListener("click", () => {
      const answer = button.nextElementSibling;
      answer.classList.toggle("hidden");
      const icon = button.querySelector(".faq-icon");
      if (icon) icon.style.transform = answer.classList.contains("hidden") ? "" : "rotate(180deg)";
    });
  });

  document.querySelectorAll(".fleet-filter").forEach(button => {
    button.addEventListener("click", () => {
      document.querySelectorAll(".fleet-filter").forEach(b => b.classList.remove("active"));
      button.classList.add("active");
      const filter = button.dataset.filter;
      document.querySelectorAll(".fleet-card").forEach(card => {
        card.classList.toggle("hidden", filter !== "all" && card.dataset.category !== filter);
      });
    });
  });

  document.querySelectorAll(".book-vehicle").forEach(button => {
    button.addEventListener("click", () => {
      document.getElementById("vehicleType").value = button.dataset.vehicle;
      document.getElementById("booking").scrollIntoView({behavior:"smooth"});
    });
  });

  document.getElementById("bookingForm").addEventListener("submit", event => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    const fields = {
      trip: document.querySelector('input[name="tripType"]:checked')?.value || "Not specified",
      pickup: document.getElementById("pickupCity").value.trim(),
      drop: document.getElementById("dropCity").value.trim(),
      vehicle: document.getElementById("vehicleType").value,
      date: document.getElementById("travelDate").value,
      time: document.getElementById("pickupTime").value,
      passengers: document.getElementById("passengers").value,
      name: document.getElementById("custName").value.trim(),
      phone: document.getElementById("custPhone").value.trim(),
      notes: document.getElementById("tripNotes").value.trim()
    };
    const message = [
      "Hello N.K TRANSPORTS, I would like to request a cab booking.",
      `Trip: ${fields.trip}`,
      `Pickup: ${fields.pickup}`,
      `Destination: ${fields.drop}`,
      `Vehicle: ${fields.vehicle}`,
      `Rate: ₹25/km`,
      `Travel date: ${fields.date}`,
      `Pickup time: ${fields.time}`,
      `Passengers: ${fields.passengers}`,
      `Name: ${fields.name}`,
      `Customer phone: ${fields.phone}`,
      fields.notes ? `Additional details: ${fields.notes}` : ""
    ].filter(Boolean).join("\n");
    window.open(`https://wa.me/919980928885?text=${encodeURIComponent(message)}`, "_blank", "noopener");
  });
});