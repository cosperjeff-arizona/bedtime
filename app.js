// Theodore's Bedtime Routine Steps
const bedtimeSteps = [
    {
        id: 1,
        title: "Bath Time",
        description: "(Optional)",
        icon: "🛁",
        timer: null,
        video: null,
        optional: true
    },
    {
        id: 2,
        title: "Brush Teeth & PJs",
        description: "Brush teeth, put PJs on, floss teeth while watching videos",
        icon: "🪥",
        timer: 480,
        video: null,
        note: "Watch 2 videos (2-4 min each) or 1 video (6+ min)"
    },
    {
        id: 3,
        title: "Use the Potty",
        description: "Time to go potty!",
        icon: "🚽",
        timer: null,
        video: null
    },
    {
        id: 4,
        title: "Teddy Chair Video",
        description: "Watch one last video in the teddy chair",
        icon: "🪑",
        timer: 300,
        video: null,
        note: "Less than 5 minutes"
    },
    {
        id: 5,
        title: "Reading Time",
        description: "Theo reads 3 average books (or 2 long books)",
        icon: "📚",
        timer: null,
        video: null
    },
    {
        id: 6,
        title: "Nightlight On",
        description: "Turn the nightlight on",
        icon: "💡",
        timer: null,
        video: null
    },
    {
        id: 7,
        title: "Big Light Off",
        description: "Turn the big light off",
        icon: "🌙",
        timer: null,
        video: null
    },
    {
        id: 8,
        title: "Goodnight Story",
        description: "Mommy or daddy tells 1 story, gives Theo a big hug and kiss and says goodnight",
        icon: "🤗",
        timer: null,
        video: null
    },
    {
        id: 9,
        title: "Remember!",
        description: "If you wake up at night:",
        icon: "🌟",
        timer: null,
        video: null,
        isInfo: true,
        rules: [
            "🔴 Red light = Stay in bed",
            "🟡 Yellow light = Play quietly or visit mommy/daddy",
            "You stay in your room the whole night because you're a big kid!"
        ]
    }
];

// App State
let currentStepIndex = 0;
let timerInterval = null;
let timerSecondsRemaining = 0;
let timerRunning = false;

// DOM Elements
const contentContainer = document.getElementById('contentContainer');
const progressBar = document.getElementById('progressBar');
const progressText = document.getElementById('progressText');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');

// Initialize App
function init() {
    renderStep();
    updateNavigation();
}

// Render Current Step
function renderStep() {
    const step = bedtimeSteps[currentStepIndex];
    
    // Clear timer if exists
    if (timerInterval) {
        clearInterval(timerInterval);
        timerInterval = null;
        timerRunning = false;
    }

    // Build step HTML
    let stepHTML = `
        <div class="step">
            <div class="step-image">
                <div class="step-image-placeholder">${step.icon}</div>
            </div>
            <h1 class="step-title">${step.title}${step.optional ? ' <span style="color: #8BC34A; font-size: 0.7em;">(Optional)</span>' : ''}</h1>
            <p class="step-description">${step.description}</p>
            ${step.note ? `<p class="step-note">${step.note}</p>` : ''}
            ${step.rules ? `<div class="step-rules">${step.rules.map(rule => `<p class="rule-item">${rule}</p>`).join('')}</div>` : ''}
    `;

    // Add timer if step has one
    if (step.timer) {
        timerSecondsRemaining = step.timer;
        stepHTML += `
            <div class="timer" id="timerDisplay">${formatTime(timerSecondsRemaining)}</div>
            <div class="timer-controls">
                <button class="timer-btn" onclick="startTimer()">Start Timer</button>
                <button class="timer-btn" onclick="resetTimer()">Reset</button>
            </div>
        `;
    }

    // Add video if step has one
    if (step.video) {
        stepHTML += `
            <div class="video-container">
                <iframe src="${step.video}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
            </div>
        `;
    }

    stepHTML += `</div>`;
    
    contentContainer.innerHTML = stepHTML;
    updateProgress();
}

// Format seconds to MM:SS
function formatTime(seconds) {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
}

// Start Timer
function startTimer() {
    if (timerRunning) return;
    
    timerRunning = true;
    const timerDisplay = document.getElementById('timerDisplay');
    timerDisplay.classList.add('running');
    
    timerInterval = setInterval(() => {
        timerSecondsRemaining--;
        timerDisplay.textContent = formatTime(timerSecondsRemaining);
        
        if (timerSecondsRemaining <= 0) {
            clearInterval(timerInterval);
            timerRunning = false;
            timerDisplay.classList.remove('running');
            timerDisplay.textContent = "Done! ✓";
            timerDisplay.style.color = "#4CAF50";
        }
    }, 1000);
}

// Reset Timer
function resetTimer() {
    const step = bedtimeSteps[currentStepIndex];
    if (timerInterval) {
        clearInterval(timerInterval);
        timerInterval = null;
    }
    timerRunning = false;
    timerSecondsRemaining = step.timer;
    const timerDisplay = document.getElementById('timerDisplay');
    timerDisplay.classList.remove('running');
    timerDisplay.textContent = formatTime(timerSecondsRemaining);
    timerDisplay.style.color = "#4CAF50";
}

// Update Progress Bar
function updateProgress() {
    const progress = ((currentStepIndex + 1) / bedtimeSteps.length) * 100;
    progressBar.style.setProperty('--progress-width', `${progress}%`);
    progressText.textContent = `Step ${currentStepIndex + 1} of ${bedtimeSteps.length}`;
}

// Update Navigation Buttons
function updateNavigation() {
    // Show/hide back button
    if (currentStepIndex === 0) {
        prevBtn.style.visibility = 'hidden';
    } else {
        prevBtn.style.visibility = 'visible';
    }

    // Update next button text for last step
    if (currentStepIndex === bedtimeSteps.length - 1) {
        nextBtn.textContent = 'Finish ✓';
    } else {
        nextBtn.textContent = 'Next →';
    }
}

// Go to Next Step
function nextStep() {
    if (currentStepIndex < bedtimeSteps.length - 1) {
        currentStepIndex++;
        renderStep();
        updateNavigation();
    } else {
        showCompletion();
    }
}

// Go to Previous Step
function prevStep() {
    if (currentStepIndex > 0) {
        currentStepIndex--;
        renderStep();
        updateNavigation();
    }
}

// Show Completion Screen
function showCompletion() {
    progressBar.style.setProperty('--progress-width', '100%');
    progressText.textContent = 'All Done!';
    
    contentContainer.innerHTML = `
        <div class="completion">
            <div class="completion-icon">🌟</div>
            <h1 class="completion-title">Great Job, Theodore!</h1>
            <p class="completion-message">Sleep tight and sweet dreams! 💤</p>
            <button class="restart-btn" onclick="restartRoutine()">Start Over</button>
        </div>
    `;
    
    nextBtn.style.display = 'none';
    prevBtn.style.display = 'none';
}

// Restart Routine
function restartRoutine() {
    currentStepIndex = 0;
    nextBtn.style.display = 'block';
    prevBtn.style.display = 'block';
    renderStep();
    updateNavigation();
}

// Event Listeners
nextBtn.addEventListener('click', nextStep);
prevBtn.addEventListener('click', prevStep);

// Initialize on load
init();
