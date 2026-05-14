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
    if(targetPage) {
        targetPage.classList.add('active');
    }

    // Close mobile menu if open
    const navLinks = document.querySelector('.nav-links');
    if(navLinks.classList.contains('active')) {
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
    if(targetBtn) {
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
function submitSaran(event) {
    event.preventDefault();
    alert('Terima kasih! Saran dan keluhan Anda telah berhasil dikirim ke Ibu Putri Sintia Bela.');
    event.target.reset();
}
