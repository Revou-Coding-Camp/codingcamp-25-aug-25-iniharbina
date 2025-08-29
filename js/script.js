document.addEventListener("DOMContentLoaded", function() {
    const form = document.querySelector(".form-kontak");
    const welcomeText = document.getElementById("welcome-text");
    const hasil = document.getElementById("hasil"); 

    form.addEventListener("submit", function(e) {
        e.preventDefault(); 

        const nama = document.getElementById("nama").value;
        const tgl_lahir = document.getElementById("tgl_lahir").value;
        const gender = document.querySelector("input[name='gender']:checked").value;
        const pesan = document.getElementById("pesan").value;

        welcomeText.textContent = `Hai ${nama}, Selamat Datang di H Company`;

        hasil.innerHTML = `
            <p><strong>Nama:</strong> ${nama}</p>
            <p><strong>Tanggal Lahir:</strong> ${tgl_lahir}</p>
            <p><strong>Jenis Kelamin:</strong> ${gender}</p>
            <p><strong>Pesan:</strong> ${pesan}</p>
        `;

    });
});
