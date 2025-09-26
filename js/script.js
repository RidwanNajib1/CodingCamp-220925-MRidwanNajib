welcomeMessage();

function welcomeMessage() {
    let username = prompt("Masukkan nama Anda:");
    if (username) {
        document.getElementById('username').innerHTML = username;
    } else {
        document.getElementById('username').innerHTML = "Pengunjung";
    }
}

validateForm();

function validateForm() {
    document.getElementById('contactForm').addEventListener('submit', function(e) {
    e.preventDefault();

    // Ambil nilai dari form
    const name = document.getElementById('name').value;
    const dob = document.getElementById('dob').value;
    const gender = document.querySelector('input[name="gender"]:checked').value;
    const message = document.getElementById('message').value;

    // Tampilkan waktu sekarang
    const now = new Date();
    document.getElementById('currentTime').textContent = now.toString();

    // Tampilkan data
    document.getElementById('outputName').textContent = name;
    document.getElementById('outputDob').textContent = dob;
    document.getElementById('outputGender').textContent = gender;
    document.getElementById('outputMessage').textContent = message;
  });
}