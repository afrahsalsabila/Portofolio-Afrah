// Ambil tombol submit
const submitBtn = document.getElementById("submitBtn");

// Kasih fungsi saat tombol diklik
submitBtn.addEventListener("click", function () {
  // Ambil nilai dari input
  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const message = document.getElementById("message").value;

  // Cek apakah semua field sudah diisi
  if (name === "" || email === "" || message === "") {
    alert("❌ Semua field harus diisi!");
  } else {
    alert("✅ Terima kasih " + name + "! Pesan kamu sudah diterima.");

    // Kosongkan form setelah submit
    document.getElementById("name").value = "";
    document.getElementById("email").value = "";
    document.getElementById("message").value = "";
  }
});
