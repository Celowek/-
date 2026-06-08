let isLibraryMusicPlaying = false;
let heartCount = 0;


function nextPage(pageNumber) {
    const page = document.getElementById(`page${pageNumber}`);
    const container = document.querySelector('.book-container');
    
    if (page) {
        page.classList.add('flipped');
        setTimeout(() => {
            if (page.classList.contains('flipped')) {
                page.style.zIndex = pageNumber;
            }
        }, 1300);
    }
    
    if (pageNumber === 1 && container) {
        container.classList.add('shifted');
    }
}


function prevPage(pageNumber) {
    const page = document.getElementById(`page${pageNumber}`);
    const container = document.querySelector('.book-container');
    
    if (page) {
        page.style.zIndex = 20 - pageNumber;
        page.classList.remove('flipped');
    }
    
    if (pageNumber === 1 && container) {
        container.classList.remove('shifted');
    }
}


function clickHeart() {
    heartCount++;
    document.getElementById('heart-counter-text').innerText = "Wysłane serduszka: " + heartCount;
}


// ИСПРАВЛЕННАЯ ФУНКЦИЯ ПРОВЕРКИ ПАРОЛЯ (БЕЗ ОШИБОК)
function checkSecretPassword() {
    const input = document.getElementById('secret-password').value.trim().toLowerCase();
    const errorMsg = document.getElementById('password-error');
    const lockScreen = document.getElementById('lock-screen');
    const secretContent = document.getElementById('secret-content');
    
    // Твой пароль (менять только тут и только на маленькие буквы)
    const correctPassword = 'malwina2026'; 
    
    if (input === correctPassword) {
        // Если всё верно: убираем ошибку, скрываем замок, открываем текст
        errorMsg.style.display = 'none';
        lockScreen.style.display = 'none'; 
        secretContent.style.display = 'block';
    } else {
        // Если неверно: показываем ошибку
        errorMsg.style.display = 'block';
        
        // Красивый отклик — подсвечиваем рамку инпута красным на секунду
        const inputField = document.getElementById('secret-password');
        inputField.style.borderColor = '#ff4757';
        setTimeout(() => { 
            inputField.style.borderColor = '#ffb6c1'; 
        }, 1000);
    }
}


function handleMusic() {
    const player = document.getElementById("music-player");
    const source = document.getElementById("music-source");
    const info = document.getElementById("song-info");
    const btn = document.getElementById("music-ctrl-btn");
    const trans = document.getElementById("music-ctrl-trans");


    if (!isLibraryMusicPlaying) {
        const songs = [
            { name: "Lady Pank - Zawsze tam gdzie ty", file: "song1.mp3" },
            { name: "Dawid Podsiadło - Nie kłami", file: "song2.mp3" }
        ];


        const randomSong = songs[Math.floor(Math.random() * songs.length)];
        source.src = randomSong.file;
        info.innerText = "Teraz gra: " + randomSong.name;
        
        player.load();
        player.play().then(() => {
            isLibraryMusicPlaying = true;
            btn.innerText = "Zatrzymaj muzykę ⏹️";
            btn.style.backgroundColor = "#ff4757";
            trans.innerText = "(Остановить музыку)";
        }).catch(error => {
            info.innerText = "Kliknij jeszcze raz, aby włączyć!";
        });
    } else {
        player.pause();
        isLibraryMusicPlaying = false;
        info.innerText = "Muzyka zatrzymana.";
        btn.innerText = "Losuj piosenkę 🎲";
        btn.style.backgroundColor = "#7b68ee";
        trans.innerText = "(Включить случайную песню)";
    }
}


function generateCompliment() {
    const compPl = document.getElementById("comp-pl");
    const compRu = document.getElementById("comp-ru");


    const compliments = [
        { pl: "Świecisz jak najjaśniejsza gwiazda na niebie! 🌟", ru: "(Ты сияешь, как самая яркая звезда на небе!)" },
        { pl: "Twój uśmiech potrafi rozjaśnić nawet najciemniejszy dzień! ☀️", ru: "(Твоя улыбка способна осветить даже самый темный день.)" },
        { pl: "Masz niesamowitą charyzmę i urok! ✨", ru: "(Ты обладаешь невероятной харизмой и обаянием.)" },
        { pl: "Twoje piękno jest nie tylko zewnętrzne, ale i wewnętrzne! ❤️", ru: "(Твоя красивая душа столь же прекрасна.)" },
        { pl: "Zawsze wiesz, jak wesprzeć i zainspirować! 🌸", ru: "(Ты всегда знаешь, как поддержать и вдохновить.)" }
    ];


    const randomIdx = Math.floor(Math.random() * compliments.length);
    const selected = compliments[randomIdx];


    compPl.innerText = selected.pl;
    compRu.innerText = selected.ru;
}


