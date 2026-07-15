// This function hides the envelope screen and shows the main website
function openWebsite() {
    document.getElementById("envelope-screen").style.opacity = "0";
    document.getElementById("envelope-screen").style.visibility = "hidden";
    document.getElementById("main-website").classList.remove("hidden");
    
    window.scrollTo(0, 0);
}

// 1. OPEN SURPRISE TAB VIEW
function openTab(tabId) {
    // Hide the main homepage view entirely
    document.getElementById("homepage-view").style.display = "none";
    
    // Deactivate all tab views first
    const tabs = document.querySelectorAll(".tab-view");
    tabs.forEach(tab => {
        tab.classList.remove("active-tab");
    });
    
    // Activate and show the requested tab view
    const targetTab = document.getElementById(tabId);
    targetTab.classList.add("active-tab");
    
    // Jump straight to the top of the new screen
    window.scrollTo(0, 0);
}

// 2. RETURN HOME (BACK TO MENU)
function goHome() {
    // Deactivate and hide all tab views
    const tabs = document.querySelectorAll(".tab-view");
    tabs.forEach(tab => {
        tab.classList.remove("active-tab");
    });
    
    // Bring back the main homepage contents
    const homepage = document.getElementById("homepage-view");
    homepage.style.display = "block";
    
    // Smoothly glide down to align right back at the Gifts Menu
    const menuSection = document.getElementById("gifts-menu-section");
    menuSection.scrollIntoView({ behavior: "smooth" });
}

// Music Player Logic
function toggleMusic() {
    const myAudio = document.getElementById("bg-music");
    const vinylDisc = document.getElementById("vinyl-disc");

    if (myAudio.paused) {
        myAudio.play();
        vinylDisc.classList.add("spinning");
    } else {
        myAudio.pause();
        vinylDisc.classList.remove("spinning");
    }
}

// Cake Logic
function blowCandle() {
    const flame = document.getElementById("candle-flame");
    const wishMessage = document.getElementById("wish-message");

    if (!flame.classList.contains("blown-out")) {
        flame.classList.add("blown-out");
        
        wishMessage.classList.remove("hidden");
        wishMessage.style.opacity = "1";
        wishMessage.style.transform = "translateY(0)";
        
        createConfetti();
    }
}

function createConfetti() {
    const colors = ["#FFD1DC", "#FFB6C1", "#FF69B4", "#FFF0F5", "#FFD700", "#98FB98", "#AFEEEE"];
    
    for (let i = 0; i < 60; i++) {
        const confetti = document.createElement("div");
        confetti.className = "confetti-piece";
        
        confetti.style.left = Math.random() * 100 + "vw";
        confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.width = Math.random() * 8 + 6 + "px";
        confetti.style.height = confetti.style.width;
        confetti.style.animationDuration = Math.random() * 2 + 2 + "s";
        confetti.style.animationDelay = Math.random() * 0.3 + "s";
        
        document.body.appendChild(confetti);
        
        setTimeout(() => {
            confetti.remove();
        }, 4000);
    }
}

// Final Letter Toggle
function openFinalEnvelope() {
    const finalEnvelope = document.getElementById("final-envelope");
    finalEnvelope.classList.toggle("open");
}