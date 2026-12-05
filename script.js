
const userContainer = document.getElementById("user-container");
const statusText = document.getElementById("status");

// Fungsi mengambil data dari API
async function getUsers() {

    try {

        // Mengambil data dari API
        const response = await fetch(
            "https://jsonplaceholder.typicode.com/users"
        );

        // Memeriksa status respons
        if (!response.ok) {
            throw new Error("Gagal mengambil data");
        }

        // Mengubah respons menjadi JSON
        const users = await response.json();

        // Mengambil 6 data pertama
        const selectedUsers = users.slice(0, 6);

        // Menghapus pesan loading
        statusText.textContent = "";

        // Membuat kartu secara dinamis
        selectedUsers.forEach(user => {

            const card = document.createElement("div");
            card.className = "user-card";

            const name = document.createElement("h3");
            name.textContent = user.name;

            const email = document.createElement("p");
            email.textContent = "Email: " + user.email;

            const company = document.createElement("p");
            company.textContent = "Perusahaan: " + user.company.name;

            card.appendChild(name);
            card.appendChild(email);
            card.appendChild(company);

            userContainer.appendChild(card);

        });

    } catch (error) {

        // Menampilkan pesan jika terjadi kesalahan
        statusText.textContent = "Maaf, data gagal dimuat";

        console.error("Terjadi kesalahan:", error);

    }
}

// Menjalankan fungsi
getUsers();
