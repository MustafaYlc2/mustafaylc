let hasUserInteracted = false;

function initMedia() {
  console.log("initMedia called");
  const backgroundMusic = document.getElementById('background-music');
  const backgroundVideo = document.getElementById('background');
  if (!backgroundMusic || !backgroundVideo) {
    console.error("Media elements not found");
    return;
  }
  backgroundMusic.volume = 0.3;
  backgroundVideo.muted = true; 

  backgroundVideo.play().catch(err => {
    console.error("Failed to play background video:", err);
  });
}

document.addEventListener('DOMContentLoaded', () => {
  const startScreen = document.getElementById('start-screen');
  const startText = document.getElementById('start-text');
  const profileName = document.getElementById('profile-name');
  const profileBio = document.getElementById('profile-bio');
  const visitorCount = document.getElementById('visitor-count');
  const backgroundMusic = document.getElementById('background-music');
  const hackerMusic = document.getElementById('hacker-music');
  const rainMusic = document.getElementById('rain-music');
  const animeMusic = document.getElementById('anime-music');
  const carMusic = document.getElementById('car-music');
  const homeButton = document.getElementById('home-theme');
  const hackerButton = document.getElementById('hacker-theme');
  const rainButton = document.getElementById('rain-theme');
  const animeButton = document.getElementById('anime-theme');
  const carButton = document.getElementById('car-theme');
  const resultsButtonContainer = document.getElementById('results-button-container');
  const resultsButton = document.getElementById('results-theme');
  const volumeIcon = document.getElementById('volume-icon');
  const volumeSlider = document.getElementById('volume-slider');
  const transparencySlider = document.getElementById('transparency-slider');
  const backgroundVideo = document.getElementById('background');
  const hackerOverlay = document.getElementById('hacker-overlay');
  const snowOverlay = document.getElementById('snow-overlay');
  const glitchOverlay = document.querySelector('.glitch-overlay');
  const profileBlock = document.getElementById('profile-block');
  const skillsBlock = document.getElementById('skills-block');
  const pythonBar = document.getElementById('python-bar');
  const cppBar = document.getElementById('cpp-bar');
  const csharpBar = document.getElementById('csharp-bar');
  const resultsHint = document.getElementById('results-hint');
  const profilePicture = document.querySelector('.profile-picture');
  const profileContainer = document.querySelector('.profile-container');
  const socialIcons = document.querySelectorAll('.social-icon');
  const badges = document.querySelectorAll('.badge');

  // --- CURSOR LOGIC (KORUNDU) ---
  const cursor = document.querySelector('.custom-cursor');
  const isTouchDevice = window.matchMedia("(pointer: coarse)").matches;

  if (isTouchDevice) {
    document.body.classList.add('touch-device');
    document.addEventListener('touchstart', (e) => {
      const touch = e.touches[0];
      cursor.style.left = touch.clientX + 'px';
      cursor.style.top = touch.clientY + 'px';
      cursor.style.display = 'block';
    });
    document.addEventListener('touchmove', (e) => {
      const touch = e.touches[0];
      cursor.style.left = touch.clientX + 'px';
      cursor.style.top = touch.clientY + 'px';
      cursor.style.display = 'block';
    });
    document.addEventListener('touchend', () => { cursor.style.display = 'none'; });
  } else {
    document.addEventListener('mousemove', (e) => {
      cursor.style.left = e.clientX + 'px';
      cursor.style.top = e.clientY + 'px';
      cursor.style.display = 'block';
    });
    document.addEventListener('mousedown', () => { cursor.style.transform = 'scale(0.8) translate(-50%, -50%)'; });
    document.addEventListener('mouseup', () => { cursor.style.transform = 'scale(1) translate(-50%, -50%)'; });
  }

  // --- TYPEWRITER EFFECTS (KORUNDU) ---
  const startMessage = "Click here to see the motion baby";
  let startTextContent = '';
  let startIndex = 0;
  let startCursorVisible = true;

  function typeWriterStart() {
    if (startIndex < startMessage.length) {
      startTextContent = startMessage.slice(0, startIndex + 1);
      startIndex++;
    }
    startText.textContent = startTextContent + (startCursorVisible ? '|' : ' ');
    setTimeout(typeWriterStart, 100);
  }
  setInterval(() => {
    startCursorVisible = !startCursorVisible;
    startText.textContent = startTextContent + (startCursorVisible ? '|' : ' ');
  }, 500);

  // --- VISITOR COUNTER (KORUNDU) ---
  function initializeVisitorCounter() {
    let totalVisitors = localStorage.getItem('totalVisitorCount');
    if (!totalVisitors) {
      totalVisitors = 132;
      localStorage.setItem('totalVisitorCount', totalVisitors);
    } else { totalVisitors = parseInt(totalVisitors); }
    const hasVisited = localStorage.getItem('hasVisited');
    if (!hasVisited) {
      totalVisitors++;
      localStorage.setItem('totalVisitorCount', totalVisitors);
      localStorage.setItem('hasVisited', 'true');
    }
    visitorCount.textContent = totalVisitors.toLocaleString();
  }
  initializeVisitorCounter();

  // --- START SCREEN HANDLER (KORUNDU) ---
  startScreen.addEventListener('click', () => {
    startScreen.classList.add('hidden');
    backgroundMusic.muted = false;
    backgroundMusic.play();
    profileBlock.classList.remove('hidden');
    gsap.fromTo(profileBlock, { opacity: 0, y: -50 }, { opacity: 1, y: 0, duration: 1, ease: 'power2.out', onComplete: () => {
      profileBlock.classList.add('profile-appear');
      profileContainer.classList.add('orbit');
    }});
    typeWriterName();
    typeWriterBio();
  });

  const name = "MustafaYlc";
  let nameText = '';
  let nameIndex = 0;
  let isNameDeleting = false;
  let nameCursorVisible = true;

  function typeWriterName() {
    if (!isNameDeleting && nameIndex < name.length) {
      nameText = name.slice(0, nameIndex + 1);
      nameIndex++;
    } else if (isNameDeleting && nameIndex > 0) {
      nameText = name.slice(0, nameIndex - 1);
      nameIndex--;
    } else if (nameIndex === name.length) {
      isNameDeleting = true;
      setTimeout(typeWriterName, 10000);
      return;
    } else if (nameIndex === 0) { isNameDeleting = false; }
    profileName.textContent = nameText + (nameCursorVisible ? '|' : ' ');
    setTimeout(typeWriterName, isNameDeleting ? 150 : 300);
  }

  const bioMessages = ["S*kerim Guns.lol'ü artık burdayız", "\"Mustafa is here!\""];
  let bioText = '';
  let bioIndex = 0;
  let bioMessageIndex = 0;
  let isBioDeleting = false;
  let bioCursorVisible = true;

  function typeWriterBio() {
    if (!isBioDeleting && bioIndex < bioMessages[bioMessageIndex].length) {
      bioText = bioMessages[bioMessageIndex].slice(0, bioIndex + 1);
      bioIndex++;
    } else if (isBioDeleting && bioIndex > 0) {
      bioText = bioMessages[bioMessageIndex].slice(0, bioIndex - 1);
      bioIndex--;
    } else if (bioIndex === bioMessages[bioMessageIndex].length) {
      isBioDeleting = true;
      setTimeout(typeWriterBio, 2000);
      return;
    } else if (bioIndex === 0 && isBioDeleting) {
      isBioDeleting = false;
      bioMessageIndex = (bioMessageIndex + 1) % bioMessages.length;
    }
    profileBio.textContent = bioText + (bioCursorVisible ? '|' : ' ');
    setTimeout(typeWriterBio, isBioDeleting ? 75 : 150);
  }

  // --- VOLUME & TRANSPARENCY (KORUNDU) ---
  let currentAudio = backgroundMusic;
  let isMuted = false;

  volumeSlider.addEventListener('input', () => { currentAudio.volume = volumeSlider.value; });

  transparencySlider.addEventListener('input', () => {
    const opacity = transparencySlider.value;
    profileBlock.style.background = `rgba(0, 0, 0, ${opacity})`;
    profileBlock.style.backdropFilter = `blur(${10 * opacity}px)`;
    skillsBlock.style.background = `rgba(0, 0, 0, ${opacity})`;
    skillsBlock.style.backdropFilter = `blur(${10 * opacity}px)`;
  });

  // --- THEME SWITCHING (FIXED SECTION) ---
  function switchTheme(videoSrc, audio, themeClass, overlay = null, overlayOverProfile = false) {
    let primaryColor;
    switch (themeClass) {
      case 'home-theme': primaryColor = '#00CED1'; break;
      case 'hacker-theme': primaryColor = '#22C55E'; break;
      case 'rain-theme': primaryColor = '#1E3A8A'; break;
      case 'anime-theme': primaryColor = '#DC2626'; break;
      case 'car-theme': primaryColor = '#EAB308'; break;
      default: primaryColor = '#00CED1';
    }
    document.documentElement.style.setProperty('--primary-color', primaryColor);

    gsap.to(backgroundVideo, {
      opacity: 0,
      duration: 0.5,
      ease: 'power2.in',
      onComplete: () => {
        // --- BURASI DÜZELTİLDİ: VİDEO YENİLEME ---
        backgroundVideo.src = videoSrc; 
        backgroundVideo.load(); // Videoyu yeniden yüklemeye zorlar
        backgroundVideo.play().catch(err => console.error("Video hatası:", err));
        // ----------------------------------------

        if (currentAudio) { currentAudio.pause(); currentAudio.currentTime = 0; }
        currentAudio = audio;
        currentAudio.volume = volumeSlider.value;
        currentAudio.muted = isMuted;
        currentAudio.play();

        document.body.classList.remove('home-theme', 'hacker-theme', 'rain-theme', 'anime-theme', 'car-theme');
        document.body.classList.add(themeClass);

        hackerOverlay.classList.add('hidden');
        snowOverlay.classList.add('hidden');
        if (overlay) overlay.classList.remove('hidden');

        gsap.to(backgroundVideo, { opacity: 1, duration: 0.5, ease: 'power2.out' });
      }
    });
  }

  homeButton.addEventListener('click', () => switchTheme('assets/background.mp4', backgroundMusic, 'home-theme'));
  hackerButton.addEventListener('click', () => switchTheme('assets/Assetto Corsa.mp4', hackerMusic, 'hacker-theme', hackerOverlay, false));
  rainButton.addEventListener('click', () => switchTheme('assets/BenFero-Biladerimİçin.mp4', rainMusic, 'rain-theme', snowOverlay, true));
  animeButton.addEventListener('click', () => switchTheme('assets/anime_background.mp4', animeMusic, 'anime-theme'));
  carButton.addEventListener('click', () => switchTheme('assets/car_background.mp4', carMusic, 'car-theme'));

  // --- TILT EFFECT (KORUNDU) ---
  function handleTilt(e, element) {
    const rect = element.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const clientX = e.type.includes('touch') ? e.touches[0].clientX : e.clientX;
    const clientY = e.type.includes('touch') ? e.touches[0].clientY : e.clientY;
    const tiltX = ((clientY - centerY) / rect.height) * 15;
    const tiltY = -((clientX - centerX) / rect.width) * 15;
    gsap.to(element, { rotationX: tiltX, rotationY: tiltY, duration: 0.3, ease: 'power2.out', transformPerspective: 1000 });
  }

  profileBlock.addEventListener('mousemove', (e) => handleTilt(e, profileBlock));
  profileBlock.addEventListener('mouseleave', () => gsap.to(profileBlock, { rotationX: 0, rotationY: 0, duration: 0.5 }));

  // --- SKILLS TOGGLE (KORUNDU) ---
  let isShowingSkills = false;
  resultsButton.addEventListener('click', () => {
    if (!isShowingSkills) {
      gsap.to(profileBlock, { x: -100, opacity: 0, duration: 0.5, onComplete: () => {
        profileBlock.classList.add('hidden');
        skillsBlock.classList.remove('hidden');
        gsap.fromTo(skillsBlock, { x: 100, opacity: 0 }, { x: 0, opacity: 1, duration: 0.5 });
        gsap.to(pythonBar, { width: '87%', duration: 2 });
        gsap.to(cppBar, { width: '75%', duration: 2 });
        gsap.to(csharpBar, { width: '80%', duration: 2 });
      }});
      isShowingSkills = true;
    } else {
      gsap.to(skillsBlock, { x: 100, opacity: 0, duration: 0.5, onComplete: () => {
        skillsBlock.classList.add('hidden');
        profileBlock.classList.remove('hidden');
        gsap.fromTo(profileBlock, { x: -100, opacity: 0 }, { x: 0, opacity: 1, duration: 0.5 });
      }});
      isShowingSkills = false;
    }
  });

  typeWriterStart();
});