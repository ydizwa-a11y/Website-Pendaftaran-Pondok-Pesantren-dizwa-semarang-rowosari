// Fungsi untuk menampilkan tab pendaftaran
function showRegisterTab() {
    const registerTab = new bootstrap.Tab(document.getElementById('register-tab'));
    registerTab.show();
}

// Fungsi untuk handle pendaftaran
function handleRegistration(formData) {
    const parentName = document.getElementById('parentName').value;
    const parentPhone = document.getElementById('parentPhone').value;
    const parentEmail = document.getElementById('parentEmail').value;
    const studentName = document.getElementById('studentName').value;
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    
    console.log("Memulai proses pendaftaran...");
    
    // Simpan data ke Firebase
    const newRegistrationRef = database.ref('registrations').push();
    return newRegistrationRef.set({
        parentName: parentName,
        parentPhone: parentPhone,
        parentEmail: parentEmail,
        studentName: studentName,
        username: username,
        status: 'pending',
        timestamp: firebase.database.ServerValue.TIMESTAMP
    }).then(() => {
        console.log("Data berhasil disimpan ke database");
        // Buat akun pengguna
        return auth.createUserWithEmailAndPassword(username + '@ponpesdarulizzi.com', password);
    }).then((userCredential) => {
        console.log("Akun berhasil dibuat");
        // Simpan info tambahan ke user profile
        return userCredential.user.updateProfile({
            displayName: studentName
        });
    });
}

// Event listener untuk form pendaftaran
document.addEventListener('DOMContentLoaded', function() {
    const registrationForm = document.getElementById('registrationForm');
    if (registrationForm) {
        registrationForm.addEventListener('submit', function(e) {
            e.preventDefault();
            console.log("Form pendaftaran disubmit");
            
            handleRegistration()
                .then(() => {
                    alert('PENDAFTARAN BERHASIL! Silakan login untuk melihat status pendaftaran.');
                    this.reset();
                    
                    // Tampilkan tab status
                    const statusTab = new bootstrap.Tab(document.getElementById('status-tab'));
                    statusTab.show();
                })
                .catch((error) => {
                    console.error('Error:', error);
                    alert('TERJADI KESALAHAN: ' + error.message);
                });
        });
    }
});