// DOM Elements
const nameInput = document.getElementById('nameInput');
const greetBtn = document.getElementById('greetBtn');
const greetingOutput = document.getElementById('greetingOutput');
const animationContainer = document.getElementById('animation-container');

// Animation state management
let isAnimationRunning = false;
let currentAnimationCleanup = null;

// Available animations
const animations = ['confetti', 'partyPopper', 'glowingBurst'];

// Color palettes for animations
const confettiColors = ['#ff6b6b', '#4ecdc4', '#45b7d1', '#f9ca24', '#6c5ce7', '#a29bfe', '#fd79a8', '#00b894'];
const streamerColors = ['#ff6b6b', '#feca57', '#48dbfb', '#1dd1a1', '#ff9ff3', '#54a0ff'];
const glowColors = ['#667eea', '#764ba2', '#f093fb', '#f5576c', '#4facfe', '#00f2fe'];

// Event Listeners
greetBtn.addEventListener('click', handleGreet);

// Allow Enter key to trigger greeting
nameInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        handleGreet();
    }
});

// Main greeting handler
function handleGreet() {
    const name = nameInput.value.trim();
    
    if (name === '') {
        greetingOutput.innerHTML = '<span style="color: #e74c3c;">Please enter your name!</span>';
        greetingOutput.classList.add('show');
        return;
    }
    
    // Display greeting message
    greetingOutput.innerHTML = `<span class="hello">Hello, </span><span class="name">${escapeHtml(name)}!</span>`;
    greetingOutput.classList.add('show');
    
    // Trigger random animation only if no animation is currently running
    if (!isAnimationRunning) {
        triggerRandomAnimation();
    }
}

// Escape HTML to prevent XSS
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Select and trigger a random animation
function triggerRandomAnimation() {
    const randomIndex = Math.floor(Math.random() * animations.length);
    const selectedAnimation = animations[randomIndex];
    
    console.log(`Triggering animation: ${selectedAnimation}`);
    
    switch (selectedAnimation) {
        case 'confetti':
            runConfettiAnimation();
            break;
        case 'partyPopper':
            runPartyPopperAnimation();
            break;
        case 'glowingBurst':
            runGlowingBurstAnimation();
            break;
    }
}

// Clear all animations from container
function clearAnimations() {
    animationContainer.innerHTML = '';
    isAnimationRunning = false;
    if (currentAnimationCleanup) {
        clearTimeout(currentAnimationCleanup);
        currentAnimationCleanup = null;
    }
}

// Animation 1: Confetti
function runConfettiAnimation() {
    clearAnimations();
    isAnimationRunning = true;
    
    const confettiCount = 150;
    const shapes = ['square', 'circle', 'triangle'];
    
    for (let i = 0; i < confettiCount; i++) {
        const confetti = document.createElement('div');
        confetti.className = `confetti ${shapes[Math.floor(Math.random() * shapes.length)]}`;
        
        const color = confettiColors[Math.floor(Math.random() * confettiColors.length)];
        const startX = Math.random() * 100;
        const delay = Math.random() * 2;
        const duration = 2 + Math.random() * 2;
        const size = 8 + Math.random() * 8;
        
        confetti.style.cssText = `
            left: ${startX}%;
            top: -20px;
            width: ${size}px;
            height: ${size}px;
            background-color: ${color};
            border-bottom-color: ${color};
            animation: confettiFall ${duration}s ease-out ${delay}s forwards;
        `;
        
        animationContainer.appendChild(confetti);
    }
    
    // Cleanup after animation completes
    currentAnimationCleanup = setTimeout(() => {
        clearAnimations();
    }, 5000);
}

// Animation 2: Party Popper
function runPartyPopperAnimation() {
    clearAnimations();
    isAnimationRunning = true;
    
    const centerX = window.innerWidth / 2;
    const centerY = window.innerHeight / 2;
    
    // Create explosion emojis from corners
    const corners = [
        { x: 50, y: 50, angle: 45 },
        { x: window.innerWidth - 50, y: 50, angle: 135 },
        { x: 50, y: window.innerHeight - 50, angle: -45 },
        { x: window.innerWidth - 50, y: window.innerHeight - 50, angle: -135 }
    ];
    
    corners.forEach((corner, cornerIndex) => {
        // Add popper emoji
        const popper = document.createElement('div');
        popper.className = 'party-popper';
        popper.textContent = '🎉';
        popper.style.cssText = `
            left: ${corner.x}px;
            top: ${corner.y}px;
            font-size: 40px;
            opacity: 1;
            transform: rotate(${corner.angle}deg);
            transition: opacity 0.5s ease;
        `;
        animationContainer.appendChild(popper);
        
        // Create streamers from each corner
        for (let i = 0; i < 30; i++) {
            const streamer = document.createElement('div');
            streamer.className = 'streamer';
            
            const color = streamerColors[Math.floor(Math.random() * streamerColors.length)];
            const angle = corner.angle + (Math.random() - 0.5) * 60;
            const distance = 200 + Math.random() * 300;
            const tx = Math.cos(angle * Math.PI / 180) * distance;
            const ty = Math.sin(angle * Math.PI / 180) * distance;
            const delay = cornerIndex * 0.1 + Math.random() * 0.3;
            
            streamer.style.cssText = `
                left: ${corner.x}px;
                top: ${corner.y}px;
                background-color: ${color};
                --tx: ${tx}px;
                --ty: ${ty}px;
                --rotation: ${Math.random() * 360}deg;
                animation: streamerFly 1.5s ease-out ${delay}s forwards;
            `;
            
            animationContainer.appendChild(streamer);
        }
        
        // Fade out popper after delay
        setTimeout(() => {
            popper.style.opacity = '0';
        }, 1000 + cornerIndex * 100);
    });
    
    // Add celebratory emojis bursting from center
    const emojis = ['🎊', '✨', '🌟', '💫', '🎈', '🎁'];
    for (let i = 0; i < 20; i++) {
        const emoji = document.createElement('div');
        emoji.className = 'party-popper';
        emoji.textContent = emojis[Math.floor(Math.random() * emojis.length)];
        
        const angle = (360 / 20) * i + Math.random() * 20;
        const distance = 150 + Math.random() * 200;
        const tx = Math.cos(angle * Math.PI / 180) * distance;
        const ty = Math.sin(angle * Math.PI / 180) * distance;
        const delay = 0.2 + Math.random() * 0.5;
        
        emoji.style.cssText = `
            left: ${centerX}px;
            top: ${centerY}px;
            --tx: ${tx}px;
            --ty: ${ty}px;
            animation: popperExplode 1.5s ease-out ${delay}s forwards;
        `;
        
        animationContainer.appendChild(emoji);
    }
    
    // Cleanup after animation completes
    currentAnimationCleanup = setTimeout(() => {
        clearAnimations();
    }, 3500);
}

// Animation 3: Glowing Burst
function runGlowingBurstAnimation() {
    clearAnimations();
    isAnimationRunning = true;
    
    const centerX = window.innerWidth / 2;
    const centerY = window.innerHeight / 2;
    
    // Create expanding rings
    for (let i = 0; i < 5; i++) {
        const ring = document.createElement('div');
        ring.className = 'glow-ring';
        
        const color = glowColors[Math.floor(Math.random() * glowColors.length)];
        const size = 100 + i * 50;
        const delay = i * 0.15;
        
        ring.style.cssText = `
            left: ${centerX}px;
            top: ${centerY}px;
            width: ${size}px;
            height: ${size}px;
            border-color: ${color};
            box-shadow: 0 0 20px ${color}, inset 0 0 20px ${color};
            animation: ringExpand 1.5s ease-out ${delay}s forwards;
        `;
        
        animationContainer.appendChild(ring);
    }
    
    // Create glowing particles bursting outward
    for (let i = 0; i < 60; i++) {
        const particle = document.createElement('div');
        particle.className = 'glow-particle';
        
        const color = glowColors[Math.floor(Math.random() * glowColors.length)];
        const angle = Math.random() * 360;
        const distance = 200 + Math.random() * 300;
        const tx = Math.cos(angle * Math.PI / 180) * distance;
        const ty = Math.sin(angle * Math.PI / 180) * distance;
        const size = 10 + Math.random() * 20;
        const delay = Math.random() * 0.3;
        
        particle.style.cssText = `
            left: ${centerX}px;
            top: ${centerY}px;
            width: ${size}px;
            height: ${size}px;
            background: radial-gradient(circle, ${color} 0%, transparent 70%);
            box-shadow: 0 0 ${size}px ${color};
            --tx: ${tx}px;
            --ty: ${ty}px;
            animation: particleBurst 1.5s ease-out ${delay}s forwards;
        `;
        
        animationContainer.appendChild(particle);
    }
    
    // Create central glow burst
    const centralGlow = document.createElement('div');
    centralGlow.className = 'glow-particle';
    centralGlow.style.cssText = `
        left: ${centerX}px;
        top: ${centerY}px;
        width: 300px;
        height: 300px;
        background: radial-gradient(circle, rgba(102, 126, 234, 0.8) 0%, rgba(118, 75, 162, 0.4) 40%, transparent 70%);
        animation: glowExpand 1s ease-out forwards;
    `;
    animationContainer.appendChild(centralGlow);
    
    // Cleanup after animation completes
    currentAnimationCleanup = setTimeout(() => {
        clearAnimations();
    }, 2500);
}

// Initialize - focus on input when page loads
document.addEventListener('DOMContentLoaded', () => {
    nameInput.focus();
});
