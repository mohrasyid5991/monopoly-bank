/* ==========================================
   MONOPOLY PAY
   router.js
========================================== */

/**
 * SPA Router untuk Mengatur Perpindahan Halaman
 * @param {string} page - Nama halaman ('dashboard', 'transfer', 'bank', 'setting', 'history')
 */
function showPage(page) {
    const content = document.getElementById("pageContent");
    if (!content) return;

    // 1. PINDAH HALAMAN & RENDER HTML
    switch (page) {
        case "dashboard":
            if (typeof dashboardPage === "function") {
                content.innerHTML = dashboardPage();
            } else {
                content.innerHTML = `<div class="alert alert-danger">Fungsi dashboardPage() tidak ditemukan!</div>`;
            }
            break;

        case "transfer":
            if (typeof transferPage === "function") {
                content.innerHTML = transferPage();
                // Tunggu DOM selesai ditempel baru isi dropdown player
                setTimeout(() => {
                    if (typeof loadTransferPlayer === "function") loadTransferPlayer();
                }, 20);
            } else {
                content.innerHTML = `<div class="alert alert-danger">Fungsi transferPage() tidak ditemukan!</div>`;
            }
            break;

        case "bank":
            if (typeof bankPage === "function") {
                content.innerHTML = bankPage();
                // Tunggu DOM selesai ditempel baru isi dropdown bank player
                setTimeout(() => {
                    if (typeof loadBankPlayer === "function") loadBankPlayer();
                }, 20);
            } else {
                content.innerHTML = `<div class="alert alert-danger">Fungsi bankPage() tidak ditemukan!</div>`;
            }
            break;

        case "history":
            if (typeof historyPage === "function") {
                content.innerHTML = historyPage();
            } else {
                content.innerHTML = `
                    <div class="card-box">
                        <h3><i class="bi bi-clock-history"></i> History Transaksi</h3>
                        <p class="text-muted">Riwayat transaksi game Anda akan muncul di sini.</p>
                    </div>`;
            }
            break;

case "setting":
            content.innerHTML = `
                <div class="card-box text-center">
                    <h2><i class="bi bi-gear-fill text-secondary"></i> Pengaturan Game</h2>
                    <p class="text-muted">Kelola sesi permainan Monopoly Pay Anda.</p>
                    <hr>
                    
                    <div class="p-3 bg-light rounded border mb-3">
                        <h5 class="fw-bold text-danger"><i class="bi bi-exclamation-triangle-fill"></i> Area Bahaya</h5>
                        <p class="small text-muted">Mereset game akan mengembalikan saldo Anwar, Rosi, Tama, dan Tezza menjadi Rp 1.500.000 serta mengosongkan Free Parking.</p>
                        
                        <button class="btn btn-danger w-100 py-2 fw-bold" onclick="resetGameTotal()">
                            <i class="bi bi-trash3-fill"></i> Reset Mulai Game Baru
                        </button>
                    </div>
                </div>`;
            break;

        default:
            content.innerHTML = `<div class="alert alert-danger">Halaman tidak dikenal!</div>`;
            break;
    }

    // 2. PINDAHKAN CLASS ACTIVE PADA NAVIGATION DI BAWAH
    updateBottomNavVisual(page);
}

/**
 * Mengatur Style Tombol Menu Navigasi Bawah yang Sedang Aktif
 */
function updateBottomNavVisual(page) {
    const navButtons = document.querySelectorAll(".bottom-nav .nav-btn");
    navButtons.forEach(btn => {
        const clickAttr = btn.getAttribute("onclick") || "";
        if (clickAttr.includes(`'${page}'`) || clickAttr.includes(`"${page}"`)) {
            btn.classList.add("active");
        } else {
            btn.classList.remove("active");
        }
    });
}