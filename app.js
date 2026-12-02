// Navigation Buttons Logic
function showSection(sectionId) {
    // Sabhi buttons se 'active' class hatayein
    const buttons = document.querySelectorAll('nav button');
    buttons.forEach(btn => btn.classList.remove('active'));

    // Jis button par click hua hai use 'active' karein
    event.target.classList.add('active');

    const contentArea = document.getElementById('contentArea');

    // Section ke hisaab se content dikhayein
    if (sectionId === 'live') {
        contentArea.innerHTML = `
            <div class="card">
                <div class="match-header">
                    <span>T20I Series</span>
                    <span class="status live">● LIVE</span>
                </div>
                <div class="teams">
                    <div class="team-row"><span>India</span><span class="score">184/3 (18.2)</span></div>
                    <div class="team-row"><span>Australia</span><span class="score">Yet to bat</span></div>
                </div>
                <div class="match-info">India need 15 runs in 10 balls.</div>
            </div>
            <div class="card">
                <div class="match-header">
                    <span>ODI Match</span>
                    <span class="status">FINISHED</span>
                </div>
                <div class="teams">
                    <div class="team-row"><span>South Africa</span><span class="score">245/8 (50)</span></div>
                    <div class="team-row"><span>New Zealand</span><span class="score">246/4 (48.3)</span></div>
                </div>
                <div class="match-info">New Zealand won by 6 wickets.</div>
            </div>
        `;
    } else if (sectionId === 'ipl') {
        contentArea.innerHTML = `
            <div class="card">
                <div class="match-header">
                    <span>IPL 2026 • Match 12</span>
                    <span class="status live">● LIVE</span>
                </div>
                <div class="teams">
                    <div class="team-row"><span>Royal Challengers Bengaluru</span><span class="score">212/4 (20)</span></div>
                    <div class="team-row"><span>Mumbai Indians</span><span class="score">145/6 (15.1)</span></div>
                </div>
                <div class="match-info">MI need 68 runs in 29 balls.</div>
            </div>
        `;
    } else if (sectionId === 'international') {
        contentArea.innerHTML = `
            <div class="card">
                <div class="match-header">
                    <span>Test Series • Day 3</span>
                    <span class="status live">● LIVE</span>
                </div>
                <div class="teams">
                    <div class="team-row"><span>England</span><span class="score">340 & 110/2</span></div>
                    <div class="team-row"><span>Pakistan</span><span class="score">295</span></div>
                </div>
                <div class="match-info">England lead by 155 runs.</div>
            </div>
        `;
    } else if (sectionId === 'tournaments') {
        contentArea.innerHTML = `
            <div class="card">
                <div class="match-header"><span>ICC Champions Trophy</span></div>
                <div class="teams"><div class="team-row"><span>Points Table & Fixtures</span></div></div>
                <div class="match-info">All tournament updates will appear here.</div>
            </div>
        `;
    } else if (sectionId === 'upcoming') {
        contentArea.innerHTML = `
            <div class="card">
                <div class="match-header"><span>Tomorrow • 7:30 PM IST</span></div>
                <div class="teams">
                    <div class="team-row"><span>Chennai Super Kings</span></div>
                    <div class="team-row"><span>Kolkata Knight Riders</span></div>
                </div>
                <div class="match-info">MA Chidambaram Stadium, Chennai</div>
            </div>
        `;
    } else if (sectionId === 'results') {
        contentArea.innerHTML = `
            <div class="card">
                <div class="match-header"><span>Yesterday • T20I</span><span class="status">COMPLETED</span></div>
                <div class="teams">
                    <div class="team-row"><span>West Indies</span><span class="score">178/7 (20)</span></div>
                    <div class="team-row"><span>Sri Lanka</span><span class="score">180/5 (19.1)</span></div>
                </div>
                <div class="match-info">Sri Lanka won by 5 wickets.</div>
            </div>
        `;
    }
}

// PWA App Install Prompt Logic
let deferredPrompt;
const installBanner = document.getElementById('installBanner');
const installBtn = document.getElementById('installBtn');

window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredPrompt = e;
    if (installBanner) {
        installBanner.style.display = 'block';
    }
});

if (installBtn) {
    installBtn.addEventListener('click', async () => {
        if (deferredPrompt) {
            deferredPrompt.prompt();
            const { outcome } = await deferredPrompt.userChoice;
            deferredPrompt = null;
            installBanner.style.display = 'none';
        }
    });
}

// Service Worker Registration
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('sw.js')
            .then(reg => console.log('Service Worker Registered'))
            .catch(err => console.log('Service Worker Error:', err));
    });
}
