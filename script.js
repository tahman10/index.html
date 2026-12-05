
// ==============================
// LOGIN SISTEM INFORMASI A
// DEMO FRONTEND
// ==============================

const loginForm = document.getElementById("loginForm");

if (loginForm) {

    loginForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const username =
            document.getElementById("username").value.trim();

        const password =
            document.getElementById("password").value;

        const role =
            document.getElementById("role").value;

        const message =
            document.getElementById("loginMessage");

        // Akun demonstrasi
        const accounts = {
            admin: {
                username: "admin",
                password: "admin123",
                page: "admin.html"
            },

            mahasiswa: {
                username: "mahasiswa",
                password: "mhs123",
                page: "dashboard.html"
            }
        };

        const account = accounts[role];

        if (
            username === account.username &&
            password === account.password
        ) {

            // Simpan identitas demo untuk halaman berikutnya
            sessionStorage.setItem("userRole", role);
            sessionStorage.setItem("username", username);

            message.style.color = "#4ADE80";
            message.textContent = "Login berhasil! Mengalihkan...";

            window.location.href = account.page;

        } else {

            message.style.color = "#FCA5A5";
            message.textContent =
                "Username atau password tidak sesuai.";

        }

    });

}

// ======================================
// DASHBOARD MAHASISWA
// ======================================

const dashboardPage = document.querySelector(".dashboard-page");

if (dashboardPage) {

    // Ambil data akun dari sessionStorage
    const userRole = sessionStorage.getItem("userRole");
    const username = sessionStorage.getItem("username");

    // Pemeriksaan sesi demonstrasi
    if (userRole !== "mahasiswa" || !username) {
        window.location.href = "login.html";
    } else {

        // Tampilkan nama pengguna
        const displayName =
            username.charAt(0).toUpperCase() + username.slice(1);

        const welcomeName =
            document.getElementById("welcomeName");

        const sidebarUsername =
            document.getElementById("sidebarUsername");

        const profileName =
            document.getElementById("profileName");

        const profileUsername =
            document.getElementById("profileUsername");

        const profileAvatar =
            document.getElementById("profileAvatar");

        if (welcomeName) {
            welcomeName.textContent = displayName;
        }

        if (sidebarUsername) {
            sidebarUsername.textContent = displayName;
        }

        if (profileName) {
            profileName.textContent = displayName;
        }

        if (profileUsername) {
            profileUsername.textContent =
                "Username: " + username;
        }

        if (profileAvatar) {
            profileAvatar.textContent =
                displayName.charAt(0).toUpperCase();
        }

        // SIDEBAR MOBILE
        const menuToggle =
            document.getElementById("menuToggle");

        const sidebar =
            document.getElementById("sidebar");

        if (menuToggle && sidebar) {

            menuToggle.addEventListener("click", function() {
                sidebar.classList.toggle("show");
            });

            // Tutup sidebar setelah menu dipilih
            const menuLinks =
                document.querySelectorAll(".menu-link");

            menuLinks.forEach(function(link) {

                link.addEventListener("click", function() {

                    sidebar.classList.remove("show");

                    menuLinks.forEach(function(item) {
                        item.classList.remove("active");
                    });

                    link.classList.add("active");

                });

            });

        }

        // LOGOUT
        const logoutButton =
            document.getElementById("logoutButton");

        if (logoutButton) {

            logoutButton.addEventListener("click", function() {

                const confirmation = confirm(
                    "Apakah kamu yakin ingin keluar?"
                );

                if (confirmation) {

                    sessionStorage.removeItem("userRole");
                    sessionStorage.removeItem("username");

                    window.location.href = "login.html";

                }

            });

        }

    }

}

// ==================================
// DASHBOARD ADMIN KELAS
// ==================================

const adminPage = document.querySelector(".admin-page");

if (adminPage) {
    const adminSidebar = document.getElementById("adminSidebar");
    const adminMenuToggle = document.getElementById("adminMenuToggle");
    const adminLogout = document.getElementById("adminLogout");

    // Pemeriksaan akses admin
    const currentRole = sessionStorage.getItem("userRole");
    const currentUsername = sessionStorage.getItem("username");

    if (currentRole !== "admin" || !currentUsername) {
        window.location.href = "login.html";
    } else {
        document.getElementById("adminName").textContent =
            currentUsername;
    }

    // Toggle sidebar pada perangkat mobile
    if (adminMenuToggle) {
        adminMenuToggle.addEventListener("click", () => {
            adminSidebar.classList.toggle("show");
        });
    }

    // Menu aktif
    document.querySelectorAll(".admin-link").forEach(link => {
        link.addEventListener("click", () => {
            document.querySelectorAll(".admin-link").forEach(item => {
                item.classList.remove("active");
            });

            link.classList.add("active");
            adminSidebar.classList.remove("show");
        });
    });

    // Tombol informasi fitur
    document.querySelectorAll("[data-message]").forEach(button => {
        button.addEventListener("click", () => {
            alert(button.dataset.message);
        });
    });

    // Logout
    if (adminLogout) {
        adminLogout.addEventListener("click", () => {
            const confirmLogout = confirm(
                "Apakah Anda yakin ingin keluar?"
            );

            if (confirmLogout) {
                sessionStorage.removeItem("userRole");
                sessionStorage.removeItem("username");
                window.location.href = "login.html";
            }
        });
    }
}
