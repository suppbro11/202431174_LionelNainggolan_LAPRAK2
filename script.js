// Menunggu hingga DOM sepenuhnya dimuat
document.addEventListener('DOMContentLoaded', function() {
    
    console.log('Script loaded! Mode berantakan siap!');
    
    // === INTERAKTIVITAS: KLIK PERTANYAAN UNTUK SEMBUNYIKAN JAWABAN ===
    
    const pertanyaan = document.querySelectorAll('h3');
    
    pertanyaan.forEach(judul => {
        judul.addEventListener('click', function() {
            const jawaban = this.nextElementSibling;
            
            if (jawaban && jawaban.classList.contains('answer')) {
                const konfirmasi = confirm("Apakah Anda ingin menyembunyikan konten jawaban?");
                
                if (konfirmasi) {
                    if (jawaban.style.display === 'none') {
                        jawaban.style.display = 'block';
                    } else {
                        jawaban.style.display = 'none';
                    }
                }
            }
        });
    });
    
    // === INTERAKTIVITAS: TOMBOL GANTI MODE ===
    
    const tombolMode = document.getElementById('styleToggle');
    
    tombolMode.addEventListener('click', function() {
        console.log('Tombol diklik!');
        
        // PASTIKAN class 'berantakan' ditambahkan/dihapus dari body
        document.body.classList.toggle('berantakan');
        
        console.log('Class berantakan ada?', document.body.classList.contains('berantakan'));
        
        // Ubah teks tombol
        if (document.body.classList.contains('berantakan')) {
            this.textContent = 'Kembali ke Mode Rapi';
            console.log('🎉 MODE BERANTAKAN AKTIF! 🎉');
        } else {
            this.textContent = 'Ubah ke Mode Berantakan';
            console.log('Mode rapi aktif');
        }
    });
    
    // Debug info
    console.log('Semua fitur siap:');
    console.log('- Klik pertanyaan untuk sembunyikan jawaban');
    console.log('- Tombol mode berantakan/rapi');
});