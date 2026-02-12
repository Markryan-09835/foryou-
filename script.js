// Wait for the DOM to load before running scripts
document.addEventListener('DOMContentLoaded', function() {
    // Elements for interactions
    const openButton = document.getElementById('openButton');
    const loveButton = document.getElementById('loveButton');
    const envelope = document.getElementById('envelope');
    const letter = document.getElementById('letter');
    const petalsContainer = document.getElementById('petalsContainer');
    const heartsContainer = document.getElementById('heartsContainer');
    const music = document.getElementById('romanticMusic');

    // Function to create and animate falling petals (runs on page load)
    function createPetals() {
        for (let i = 0; i < 15; i++) { // Create 15 petals for performance
            const petal = document.createElement('div');
            petal.classList.add('petal');
            petal.textContent = '🌸'; // Rose or sakura emoji
            petal.style.left = Math.random() * 100 + 'vw'; // Random horizontal position
            petal.style.animationDelay = Math.random() * 10 + 's'; // Stagger start times
            petalsContainer.appendChild(petal);
        }
    }

    // Function to create floating hearts on interactions
    function createHearts() {
        for (let i = 0; i < 10; i++) { // Create 10 hearts for performance
            const heart = document.createElement('div');
            heart.classList.add('heart');
            heart.textContent = '💖';
            heart.style.left = Math.random() * 100 + 'vw'; // Random position
            heart.style.animationDelay = Math.random() * 2 + 's'; // Stagger
            heartsContainer.appendChild(heart);
            // Remove heart after animation to avoid buildup
            setTimeout(() => heart.remove(), 5000);
        }
    }

    // Event listener for opening the letter
    openButton.addEventListener('click', function() {
        // Animate envelope opening
        envelope.classList.add('open');
        
        // Hide the open button
        openButton.style.display = 'none';
        
        // Show and animate the letter
        setTimeout(() => {
            letter.classList.add('show');
            // Show the love button after letter animation
            setTimeout(() => loveButton.style.display = 'inline-block', 1000);
        }, 500); // Delay to sync with envelope animation
        
        // Release floating hearts
        createHearts();
    });

    // Event listener for the love button click
    loveButton.addEventListener('click', function() {
        // Show a sweet popup message
        alert("I love you too! 💕 Forever and always.");
        
        // Release more floating hearts
        createHearts();
        
        // Play romantic background music (only after click)
        music.play().catch(error => console.log('Audio play failed:', error)); // Handle browser autoplay restrictions
    });

    // Initialize falling petals on page load
    createPetals();
});