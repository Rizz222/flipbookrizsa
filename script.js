/* =========================================
   ANIMASI FLIPBOOK
========================================= */
const pages = document.querySelectorAll('.page');
pages.forEach((page, index) => { page.style.zIndex = pages.length - index; });

function flipPage(pageElement) {
    const pageIndex = Array.from(pages).indexOf(pageElement);
    if (pageElement.classList.contains('flipped')) {
        pageElement.classList.remove('flipped');
        setTimeout(() => { pageElement.style.zIndex = pages.length - pageIndex; }, 400); 
    } else {
        pageElement.classList.add('flipped');
        setTimeout(() => { pageElement.style.zIndex = pageIndex + 1; }, 400);
    }
}

/* =========================================
   LOGIKA MATCHING PAIRS (4 SOAL PER SESI)
========================================= */
const matchingData = [
    { id: 1, term: "Hook", def: "Narasi atau pertanyaan pemikat di menit awal untuk mencuri perhatian siswa." },
    { id: 2, term: "Storyboard", def: "Blueprint visual yang memetakan alur, audio, dan teks materi secara detail." },
    { id: 3, term: "Microlearning", def: "Strategi memecah materi berat menjadi unit kecil berdurasi 3-5 menit." },
    { id: 4, term: "Gamifikasi", def: "Penerapan elemen permainan (poin, lencana, level) untuk meningkatkan motivasi." },
    { id: 5, term: "Closed Caption (CC)", def: "Fitur teks pada video untuk membantu siswa dengan hambatan pendengaran." },
    { id: 6, term: "LMS", def: "Platform terstruktur (misal: Google Classroom) untuk pemantauan progres belajar." },
    { id: 7, term: "Level Kirkpatrick", def: "Kerangka kerja evaluasi untuk mengukur Reaksi, Pembelajaran, Perilaku, dan Hasil." },
    { id: 8, term: "Umpan Balik Instan", def: "Respon langsung sistem setelah siswa menjawab agar tahu letak kesalahan." }
];

let selectedTerm = null, selectedDef = null, currentPage = 0, matchesFound = 0;
const itemsPerPage = 4;

function renderGamePage() {
    const container = document.getElementById('matching-game-container');
    if(!container) return; 

    const startIndex = currentPage * itemsPerPage;
    const currentData = matchingData.slice(startIndex, startIndex + itemsPerPage);

    container.innerHTML = `
        <div class="matching-title">Cocokkan Istilah & Definisi (${currentPage + 1}/2)</div>
        <div class="matching-board" id="board-area">
            <div class="col" id="terms-col"></div>
            <div class="col" id="defs-col"></div>
        </div>
        <button id="next-btn" style="display: none;" onclick="nextGamePage()">Lanjut ke Bagian 2</button>
    `;

    const termsCol = document.getElementById('terms-col'), defsCol = document.getElementById('defs-col');
    const shuffledDefs = [...currentData].sort(() => Math.random() - 0.5);

    currentData.forEach(item => {
        const btn = document.createElement('div');
        btn.className = 'match-item term'; btn.textContent = item.term; btn.dataset.id = item.id;
        btn.onclick = () => handleSelect(btn, 'term');
        termsCol.appendChild(btn);
    });

    shuffledDefs.forEach(item => {
        const btn = document.createElement('div');
        btn.className = 'match-item def'; btn.textContent = item.def; btn.dataset.id = item.id;
        btn.onclick = () => handleSelect(btn, 'def');
        defsCol.appendChild(btn);
    });
}

function handleSelect(element, type) {
    if (element.classList.contains('matched')) return;
    document.querySelectorAll(`.match-item.${type}`).forEach(el => el.classList.remove('selected'));
    element.classList.add('selected');
    if (type === 'term') selectedTerm = element; else selectedDef = element;
    if (selectedTerm && selectedDef) checkMatch();
}

function checkMatch() {
    const isMatch = selectedTerm.dataset.id === selectedDef.dataset.id;
    if (isMatch) {
        selectedTerm.className = 'match-item matched'; selectedDef.className = 'match-item matched';
        matchesFound++;
        if (matchesFound === itemsPerPage) {
            if (currentPage < 1) document.getElementById('next-btn').style.display = 'block';
            else document.getElementById('board-area').innerHTML = `<div style="text-align:center; color:#27ae60; width:100%;"><h3>Luar Biasa! 🎉</h3><p style="font-size:12px;">Semua materi selesai.</p></div>`;
        }
    } else {
        const t = selectedTerm, d = selectedDef;
        t.classList.add('wrong'); d.classList.add('wrong');
        setTimeout(() => { t.classList.remove('wrong', 'selected'); d.classList.remove('wrong', 'selected'); }, 600);
    }
    selectedTerm = null; selectedDef = null;
}

function nextGamePage() { currentPage++; matchesFound = 0; renderGamePage(); }
window.addEventListener('DOMContentLoaded', renderGamePage);