// Fungsi untuk login user
function loginUser(username, password) {
    return auth.signInWithEmailAndPassword(username + '@ponpesdarulizzi.com', password);
}

// Fungsi untuk logout user
function logoutUser() {
    return auth.signOut();
}

// Fungsi untuk cek status login
function checkAuthState() {
    auth.onAuthStateChanged((user) => {
        if (user) {
            console.log("User sudah login:", user.email);
            const username = user.email.split('@')[0];
            
            database.ref('registrations').orderByChild('username').equalTo(username).once('value')
                .then((snapshot) => {
                    if (snapshot.exists()) {
                        const data = Object.values(snapshot.val())[0];
                        showUserStatus(data);
                    }
                })
                .catch((error) => {
                    console.error("Error mengambil data:", error);
                });
        } else {
            console.log("User belum login");
        }
    });
}

// Fungsi untuk menampilkan status user
function showUserStatus(data) {
    document.getElementById('statusStudentName').textContent = data.studentName;
    
    let statusText = '';
    let statusClass = '';
    
    switch(data.status) {
        case 'pending':
            statusText = 'MENUNGGU KONFIRMASI';
            statusClass = 'status-pending';
            document.getElementById('statusNote').textContent = 'Data pendaftaran Anda sedang dalam proses verifikasi oleh admin.';
            document.getElementById('paymentInfo').style.display = 'none';
            break;
        case 'confirmed':
            statusText = 'TERKONFIRMASI';
            statusClass = 'status-confirmed';
            document.getElementById('statusNote').textContent = 'Pendaftaran Anda telah dikonfirmasi. Silakan menunggu informasi lebih lanjut.';
            document.getElementById('paymentInfo').style.display = 'none';
            break;
        case 'payment':
            statusText = 'MENUNGGU PEMBAYARAN';
            statusClass = 'status-payment';
            document.getElementById('statusNote').textContent = 'Pendaftaran Anda telah dikonfirmasi. Silakan lakukan pembayaran.';
            document.getElementById('paymentInfo').style.display = 'block';
            break;
        case 'completed':
            statusText = 'SELESAI';
            statusClass = 'status-confirmed';
            document.getElementById('statusNote').textContent = 'Pendaftaran Anda telah selesai. Selamat bergabung!';
            document.getElementById('paymentInfo').style.display = 'none';
            break;
        default:
            statusText = 'MENUNGGU KONFIRMASI';
            statusClass = 'status-pending';
    }
    
    document.getElementById('statusValue').textContent = statusText;
    document.getElementById('statusValue').className = statusClass;
    
    document.getElementById('loginSection').style.display = 'none';
    document.getElementById('statusSection').style.display = 'block';
}