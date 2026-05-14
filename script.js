// Hamburger Menu Toggle
function toggleMenu() {
    const navLinks = document.querySelector('.nav-links');
    navLinks.classList.toggle('active');
}

// Page Navigation
function showPage(pageId) {
    // Hide all pages
    const pages = document.querySelectorAll('.page');
    pages.forEach(page => {
        page.classList.remove('active');
    });

    // Show target page
    const targetPage = document.getElementById(pageId);
    if (targetPage) {
        targetPage.classList.add('active');
    }

    // Close mobile menu if open
    const navLinks = document.querySelector('.nav-links');
    if (navLinks.classList.contains('active')) {
        navLinks.classList.remove('active');
    }

    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Tabs Navigation untuk Materi
function showTab(tabId) {
    // Hide all tabs content
    const tabs = document.querySelectorAll('.tab-content');
    tabs.forEach(tab => {
        tab.classList.remove('active');
    });

    // Remove active class from buttons
    const btns = document.querySelectorAll('.tab-btn');
    btns.forEach(btn => {
        btn.classList.remove('active');
    });

    // Show target tab
    document.getElementById(tabId).classList.add('active');

    // Add active class to clicked button
    const targetBtn = Array.from(btns).find(btn => btn.getAttribute('onclick').includes(tabId));
    if (targetBtn) {
        targetBtn.classList.add('active');
    }
}

// Handle Quiz Submission
function submitQuiz(event) {
    event.preventDefault();

    const form = event.target;
    let score = 0;
    let totalQuestions = 3;

    // Kunci Jawaban
    // 1: c (Bersih dan suci)
    // 2: b (Menjadi kaya raya secara instan)
    // 3: b (Terbit fajar)

    if (form.q1.value === 'c') score++;
    if (form.q2.value === 'b') score++;
    if (form.q3.value === 'b') score++;

    const resultDiv = document.getElementById('quiz-result');
    resultDiv.style.display = 'block';
    resultDiv.innerHTML = `Terima kasih! Skor Anda: ${score} dari ${totalQuestions} <br> 
    ${score === totalQuestions ? 'Luar biasa! Pemahaman Anda sangat baik.' : 'Teruslah belajar dan jangan menyerah!'}`;

    // Reset form
    form.reset();
}

// Handle Saran Submission
async function submitSaran(event) {
    event.preventDefault();

    // Cek batas waktu 5 menit (300.000 milidetik)
    const lastSentTime = localStorage.getItem('lastSaranSentTime');
    if (lastSentTime) {
        const timePassed = Date.now() - parseInt(lastSentTime);
        const cooldown = 5 * 60 * 1000; // 5 menit dalam milidetik
        if (timePassed < cooldown) {
            const timeLeft = Math.ceil((cooldown - timePassed) / 60000);
            alert(`Mohon tunggu ${timeLeft} menit lagi sebelum mengirim saran baru.`);
            return; // Hentikan eksekusi pengiriman
        }
    }

    const btn = document.getElementById('btn-submit-saran');
    const originalText = btn.innerText;
    btn.innerText = 'Mengirim...';
    btn.disabled = true;

    const nama = document.getElementById('saran-nama').value;
    const email = document.getElementById('saran-email').value;
    const hp = document.getElementById('saran-hp').value;
    const teks = document.getElementById('saran-teks').value;

    const pesan = `*Saran/Keluhan Baru*\n\n*Nama:* ${nama}\n*Email:* ${email}\n*No HP Pengirim:* ${hp}\n*Pesan:*\n${teks}`;

    try {
        const response = await fetch("/.netlify/functions/sendWa", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                nama: nama,
                email: email,
                hp: hp,
                teks: teks
            })
        });

        const result = await response.json();
        if (result.status) {
            alert('Terima kasih! Saran Anda telah berhasil dikirim ke Putri via WhatsApp.');
            // Simpan waktu pengiriman berhasil
            localStorage.setItem('lastSaranSentTime', Date.now().toString());
            event.target.reset();
        } else {
            alert('Gagal mengirim pesan: ' + result.reason);
        }
    } catch (error) {
        alert('Terjadi kesalahan saat menghubungi server Fonnte.');
        console.error(error);
    } finally {
        btn.innerText = originalText;
        btn.disabled = false;
    }
}
