/* ==========================================
   MONOPOLY PAY
   dashboard.js
========================================== */

// 1. STATE AWAL GAME (Gunakan 'let' agar bisa diperbarui dari memori browser)
let game = {
    history: [],
    players: [
        { id: 1, name: "Anwar", money: 1500000, system: false },
        { id: 2, name: "Rosi", money: 1500000, system: false },
        { id: 3, name: "Tama", money: 1500000, system: false },
        { id: 4, name: "Tezza", money: 1500000, system: false },
        { id: 999, name: "🅿 Free Parking", money: 0, system: true }
    ]
};

// ==========================================
// LOGIKA LOCALSTORAGE (ANTI RESET)
// ==========================================

/**
 * Menyimpan data game terbaru ke memori browser
 */
function saveGame() {
    localStorage.setItem("monopoly_game_state", JSON.stringify(game));
}

/**
 * Memuat data lama secara otomatis jika ada di memori browser
 */
const savedLocalData = localStorage.getItem("monopoly_game_state");
if (savedLocalData) {
    game = JSON.parse(savedLocalData);
}

// ==========================================
// HITUNG TOTAL UANG
// ==========================================

function getTotalMoney() {
    let total = 0;
    game.players.forEach(player => {
        if (!player.system) {
            total += player.money;
        }
    });
    return total;
}

// ==========================================
// CARD PLAYER
// ==========================================

function playerCard(player) {
    let role = player.system ? "System" : "Player";
    return `
    <div class="player">
        <div class="player-left">
            <div class="avatar">
                ${player.system ? "🅿" : player.name.charAt(0)}
            </div>
            <div>
                <div class="player-name">
                    ${player.name}
                </div>
                <div class="player-role">
                    ${role}
                </div>
            </div>
        </div>
        <div class="player-money">
            Rp ${player.money.toLocaleString("id-ID")}
        </div>
    </div>
    `;
}

// ==========================================
// DASHBOARD
// ==========================================

function dashboardPage() {
    let html = `
    <div class="page">
        <div class="card-box total-money">
            <small>Total Money</small>
            <h1>Rp ${getTotalMoney().toLocaleString("id-ID")}</h1>
        </div>

        <div class="card-box">
            <div class="card-title">👥 Players</div>
    `;

    game.players.forEach(player => {
        html += playerCard(player);
    });

    html += `
        </div>
    </div>
    `;

    return html;
}

// ==========================================
// FUNGSI RESET GAME TOTAL
// ==========================================
function resetGameTotal() {
    // Tampilkan konfirmasi biar tidak sengaja kehapus
    const yakin = confirm("Apakah Anda yakin ingin mereset game? Semua saldo player akan kembali ke awal!");
    
    if (yakin) {
        // 1. Hapus data dari memori browser
        localStorage.removeItem("monopoly_game_state");
        
        // 2. Refresh halaman untuk memuat ulang modal awal 1.500.000
        window.location.reload();
    }
}