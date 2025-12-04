document.getElementById("contactForm").addEventListener("submit", function(e) {
  e.preventDefault(); // Mencegah reload

  // Ambil elemen input
  const nameInput = document.getElementById("name");
  const emailInput = document.getElementById("email");
  const messageInput = document.getElementById("message");

  // Ambil error message
  const nameError = document.getElementById("nameError");
  const emailError = document.getElementById("emailError");
  const messageError = document.getElementById("messageError");

  // Ambil elemen success message
  const successMessage = document.getElementById("successMessage");

  // Reset semua error + border merah
  nameError.textContent = "";
  emailError.textContent = "";
  messageError.textContent = "";
  nameInput.classList.remove("error");
  emailInput.classList.remove("error");
  messageInput.classList.remove("error");
  successMessage.style.display = "none";

  let valid = true;

  // VALIDASI NAMA
  if (nameInput.value.trim() === "") {
    nameError.textContent = "Nama tidak boleh kosong.";
    nameInput.classList.add("error");
    valid = false;
  }

  // VALIDASI EMAIL
  if (emailInput.value.trim() === "") {
    emailError.textContent = "Email tidak boleh kosong.";
    emailInput.classList.add("error");
    valid = false;
  } else if (!emailInput.value.includes("@") || !emailInput.value.includes(".")) {
    emailError.textContent = "Format email tidak valid.";
    emailInput.classList.add("error");
    valid = false;
  }

  // VALIDASI PESAN
  if (messageInput.value.trim() === "") {
    messageError.textContent = "Pesan tidak boleh kosong.";
    messageInput.classList.add("error");
    valid = false;
  }

  // JIKA VALID → TAMPILKAN PESAN SUKSES + RESET FORM
  if (valid) {
    successMessage.textContent = "Pesan berhasil dikirim!";
    successMessage.style.display = "block";

    // Reset form
    nameInput.value = "";
    emailInput.value = "";
    messageInput.value = "";
  }
});
