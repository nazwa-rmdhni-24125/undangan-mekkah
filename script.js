// Tanggal acara: 12 Desember 2026, pukul 15.00 WIT.
// Ubah jam di bawah jika waktu acara sudah ditentukan.
const eventDate = new Date("2026-12-12T15:00:00+09:00");

const openButton = document.getElementById("openInvitation");
const cover = document.getElementById("cover");
const invitation = document.getElementById("invitation");

openButton.addEventListener("click", () => {
  cover.classList.add("hidden");
  invitation.classList.remove("hidden");
  window.scrollTo({ top: 0, behavior: "smooth" });
});

function updateCountdown() {
  const now = new Date();
  const distance = eventDate.getTime() - now.getTime();

  if (distance <= 0) {
    document.querySelector(".countdown").innerHTML =
      "<p>Hari istimewa Mekkah telah tiba! Selamat bersenang-senang! ♡</p>";
    return;
  }

  const days = Math.floor(distance / (1000 * 60 * 60 * 24));
  const hours = Math.floor((distance / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((distance / (1000 * 60)) % 60);
  const seconds = Math.floor((distance / 1000) % 60);

  document.getElementById("days").textContent = String(days).padStart(2, "0");
  document.getElementById("hours").textContent = String(hours).padStart(2, "0");
  document.getElementById("minutes").textContent = String(minutes).padStart(2, "0");
  document.getElementById("seconds").textContent = String(seconds).padStart(2, "0");
}
updateCountdown();
setInterval(updateCountdown, 1000);

// GANTI nomor di bawah dengan nomor WhatsApp tuan rumah.
// Gunakan kode negara 62, tanpa tanda +, spasi, atau angka 0 di depan.
// Contoh: 6281234567890
const nomorWhatsApp = "6281234567890";
const pesan = "Halo, saya ingin mengonfirmasi kehadiran pada ulang tahun Mekkah Dedari M. Kadar yang ke-6.";
document.getElementById("rsvpButton").href =
  `https://wa.me/${nomorWhatsApp}?text=${encodeURIComponent(pesan)}`;
