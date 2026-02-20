// ===== DOM Elements =====
const playerImage = document.getElementById('playerImage');
const firstName = document.getElementById('firstName');
const lastName = document.getElementById('lastName');
const teamName = document.getElementById('teamName');
const ageValue = document.getElementById('ageValue');
const jerseyValue = document.getElementById('jerseyValue');
const roleValue = document.getElementById('roleValue');
const matchesValue = document.getElementById('matchesValue');

// Team logo mapping (for future use)
const teamLogos = {
    'elegodaroyals': 'Team_logo/Elegoda Royals.jpeg',
    'hawulduuwaknightriders': 'Team_logo/Hawulduuwa Knight Riders.jpeg',
    'mabadacapitals': 'Team_logo/Mabada Capitals.jpeg',
    'pahalagamasuperkings': 'Team_logo/Pahalagama Super Kings.jpeg',
    'sunrisersellapahala': 'Team_logo/Sun Risers Ellapahala.jpeg'
};

// Player Images folder path
const PLAYER_IMAGES_FOLDER = 'Player_Images/';

// Common image extensions to try
const IMAGE_EXTENSIONS = ['.jpg', '.JPG', '.jpeg', '.JPEG', '.png', '.PNG', '.webp', '.WEBP'];

// Excel data storage
let playersData = [];
let playerImages = {};
let currentPlayerIndex = 0;

// LocalStorage keys
const STORAGE_KEY_PLAYERS = 'epl_players_data';
const STORAGE_KEY_IMAGES = 'epl_player_images';
const STORAGE_KEY_INDEX = 'epl_current_index';

// ===== Load saved data from localStorage on startup =====
function loadSavedData() {
    try {
        const savedPlayers = localStorage.getItem(STORAGE_KEY_PLAYERS);
        const savedImages = localStorage.getItem(STORAGE_KEY_IMAGES);
        const savedIndex = localStorage.getItem(STORAGE_KEY_INDEX);
        
        if (savedPlayers) {
            playersData = JSON.parse(savedPlayers);
            currentPlayerIndex = savedIndex ? parseInt(savedIndex) : 0;
            
            if (playersData.length > 0) {
                // Show navigation buttons
                document.getElementById('navigationButtons').style.display = 'flex';
                
                // Display current player
                displayPlayer(currentPlayerIndex);
                updatePlayerCounter();
                
                console.log(`Restored ${playersData.length} players from saved data`);
            }
        }
        
        if (savedImages) {
            playerImages = JSON.parse(savedImages);
            const imageCount = Object.keys(playerImages).length;
            if (imageCount > 0) {
                const statusDisplay = document.getElementById('uploadStatus');
                const statusText = document.getElementById('uploadStatusText');
                if (statusDisplay && statusText) {
                    statusDisplay.style.display = 'flex';
                    statusText.textContent = `${imageCount} image${imageCount > 1 ? 's' : ''} saved`;
                }
                console.log(`Restored ${imageCount} player images from saved data`);
            }
        }
    } catch (error) {
        console.error('Error loading saved data:', error);
    }
}

// ===== Save data to localStorage =====
function saveDataToStorage() {
    try {
        localStorage.setItem(STORAGE_KEY_PLAYERS, JSON.stringify(playersData));
        localStorage.setItem(STORAGE_KEY_INDEX, currentPlayerIndex.toString());
    } catch (error) {
        console.error('Error saving data:', error);
    }
}

// ===== Save images to localStorage =====
function saveImagesToStorage() {
    try {
        localStorage.setItem(STORAGE_KEY_IMAGES, JSON.stringify(playerImages));
    } catch (error) {
        console.error('Error saving images:', error);
        // If storage quota exceeded, warn user
        if (error.name === 'QuotaExceededError') {
            alert('Storage limit reached. Some images may not be saved.');
        }
    }
}

// Load saved data when page loads
document.addEventListener('DOMContentLoaded', loadSavedData);

// ===== Update Player Image =====
function updatePlayerImage(input) {
    if (input.files && input.files[0]) {
        const reader = new FileReader();
        
        reader.onload = function(e) {
            playerImage.src = e.target.result;
            
            // Add animation
            playerImage.style.opacity = '0';
            playerImage.style.transform = 'translateY(20px)';
            
            setTimeout(() => {
                playerImage.style.transition = 'all 0.5s ease';
                playerImage.style.opacity = '1';
                playerImage.style.transform = 'translateY(0)';
            }, 50);
        };
        
        reader.readAsDataURL(input.files[0]);
    }
}

// ===== Update Team Name =====
function updateTeamName(value) {
    teamName.textContent = value.toUpperCase() || 'TEAM NAME';
    animateElement(teamName);
    
    // Update team logo
    updateTeamLogo(value);
    
    // Update team color shading
    updateTeamShading(value);
}

// ===== Update Team Logo =====
function updateTeamLogo(team) {
    const teamLogoImg = document.getElementById('teamLogoImg');
    if (teamLogoImg && team) {
        const teamKey = team.toLowerCase().replace(/\s+/g, '');
        if (teamLogos[teamKey]) {
            teamLogoImg.src = teamLogos[teamKey];
            teamLogoImg.style.opacity = '0';
            setTimeout(() => {
                teamLogoImg.style.transition = 'opacity 0.5s ease';
                teamLogoImg.style.opacity = '1';
            }, 50);
        }
    }
}

// ===== Update Team Color Shading =====
function updateTeamShading(team) {
    const shading = document.getElementById('teamColorShading');
    if (shading && team) {
        // Remove all team shading classes
        shading.classList.remove(
            'team-shading-royals',
            'team-shading-knightriders', 
            'team-shading-capitals',
            'team-shading-superkings',
            'team-shading-sunrisers'
        );
        
        const teamLower = team.toLowerCase();
        
        // Add appropriate shading class based on team name
        if (teamLower.includes('royals')) {
            shading.classList.add('team-shading-royals');
        } else if (teamLower.includes('knight') || teamLower.includes('riders')) {
            shading.classList.add('team-shading-knightriders');
        } else if (teamLower.includes('capitals')) {
            shading.classList.add('team-shading-capitals');
        } else if (teamLower.includes('super') || teamLower.includes('kings')) {
            shading.classList.add('team-shading-superkings');
        } else if (teamLower.includes('sun') || teamLower.includes('risers')) {
            shading.classList.add('team-shading-sunrisers');
        }
    }
}

// ===== Update First Name =====
function updateFirstName(value) {
    firstName.textContent = value.toUpperCase() || 'PLAYER';
    animateElement(firstName);
}

// ===== Update Last Name =====
function updateLastName(value) {
    lastName.textContent = value.toUpperCase() || 'NAME';
    animateElement(lastName);
}

// ===== Update Age =====
function updateAge(value) {
    ageValue.textContent = value || '00';
    animateElement(ageValue);
}

// ===== Update Jersey No =====
function updateJersey(value) {
    jerseyValue.textContent = value || '00';
    animateElement(jerseyValue);
}

// ===== Update Matches Played =====
function updateMatches(value) {
    matchesValue.textContent = value || '0';
    animateElement(matchesValue);
}

// ===== Update Description =====
function updateDescription(value) {
    const descriptionEl = document.getElementById('playerDescription');
    if (descriptionEl) {
        const textEl = descriptionEl.querySelector('.description-text');
        if (textEl) {
            textEl.textContent = value || 'Right Arm Fast Bowler';
            animateElement(textEl);
        }
    }
}

// ===== Update Role =====
function updateRole(value) {
    roleValue.textContent = value || 'Batsman';
    animateElement(roleValue);
}

// ===== Update Theme =====
function updateTheme(value) {
    const profileCard = document.getElementById('profileCard');
    
    // Remove all theme classes
    profileCard.classList.remove('theme-green', 'theme-purple', 'theme-dark-purple', 'theme-red');
    
    // Add selected theme class
    if (value !== 'default') {
        profileCard.classList.add(`theme-${value}`);
    }
    
    // Animate the card
    profileCard.style.transform = 'scale(0.98)';
    setTimeout(() => {
        profileCard.style.transition = 'transform 0.3s ease';
        profileCard.style.transform = 'scale(1)';
    }, 50);
}

// ===== Animation Helper =====
function animateElement(element) {
    element.style.opacity = '0';
    element.style.transform = 'translateX(-10px)';
    
    setTimeout(() => {
        element.style.transition = 'all 0.3s ease';
        element.style.opacity = '1';
        element.style.transform = 'translateX(0)';
    }, 50);
}

// ===== Download Profile as Image =====
async function downloadProfile() {
    const card = document.getElementById('profileCard');
    const downloadBtn = document.querySelector('.png-btn');
    
    // Update button state
    const originalText = downloadBtn.innerHTML;
    downloadBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Generating...';
    downloadBtn.disabled = true;
    
    try {
        // Use html2canvas to capture the card
        const canvas = await html2canvas(card, {
            backgroundColor: '#0f1535',
            scale: 2, // Higher quality
            logging: false,
            useCORS: true,
            allowTaint: true
        });
        
        // Convert to image and download
        const link = document.createElement('a');
        const playerFullName = `${firstName.textContent}_${lastName.textContent}`.replace(/\s+/g, '_');
        link.download = `${playerFullName}_EPL2026_Profile.png`;
        link.href = canvas.toDataURL('image/png', 1.0);
        link.click();
        
        // Success feedback
        downloadBtn.innerHTML = '<i class="fas fa-check"></i> Done!';
        downloadBtn.style.background = 'linear-gradient(135deg, #138808 0%, #0d6e0d 100%)';
        
        setTimeout(() => {
            downloadBtn.innerHTML = originalText;
            downloadBtn.style.background = '';
            downloadBtn.disabled = false;
        }, 2000);
        
    } catch (error) {
        console.error('Error generating image:', error);
        downloadBtn.innerHTML = '<i class="fas fa-exclamation-triangle"></i> Error!';
        downloadBtn.style.background = 'linear-gradient(135deg, #c41e3a 0%, #8b0000 100%)';
        
        setTimeout(() => {
            downloadBtn.innerHTML = originalText;
            downloadBtn.style.background = '';
            downloadBtn.disabled = false;
        }, 2000);
    }
}

// ===== Download as GIF with Animations =====
async function downloadAsGif() {
    const card = document.getElementById('profileCard');
    const gifBtn = document.querySelector('.gif-btn');
    const progressContainer = document.getElementById('gifProgress');
    const progressFill = document.getElementById('progressFill');
    const progressText = document.getElementById('progressText');
    
    // Update button state
    const originalText = gifBtn.innerHTML;
    gifBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Recording...';
    gifBtn.disabled = true;
    
    // Show progress
    progressContainer.classList.add('active');
    progressFill.style.width = '0%';
    progressText.textContent = 'Preparing animation...';
    
    try {
        // Create GIF encoder
        const gif = new GIF({
            workers: 2,
            quality: 10,
            width: card.offsetWidth * 2,
            height: card.offsetHeight * 2,
            workerScript: 'https://cdnjs.cloudflare.com/ajax/libs/gif.js/0.2.0/gif.worker.js'
        });
        
        const totalFrames = 30;
        const frameDelay = 100; // 100ms between frames = ~10fps
        
        // Capture frames
        for (let i = 0; i < totalFrames; i++) {
            progressText.textContent = `Capturing frame ${i + 1}/${totalFrames}...`;
            progressFill.style.width = `${((i + 1) / totalFrames) * 50}%`;
            
            const canvas = await html2canvas(card, {
                backgroundColor: '#0f1535',
                scale: 2,
                logging: false,
                useCORS: true,
                allowTaint: true
            });
            
            gif.addFrame(canvas, { delay: frameDelay, copy: true });
            
            // Small delay to allow animations to progress
            await new Promise(resolve => setTimeout(resolve, frameDelay));
        }
        
        progressText.textContent = 'Rendering GIF...';
        progressFill.style.width = '60%';
        
        // Render GIF
        gif.on('progress', (p) => {
            progressFill.style.width = `${60 + (p * 40)}%`;
            progressText.textContent = `Rendering: ${Math.round(p * 100)}%`;
        });
        
        gif.on('finished', (blob) => {
            // Download the GIF
            const link = document.createElement('a');
            const playerFullName = `${firstName.textContent}_${lastName.textContent}`.replace(/\s+/g, '_');
            link.download = `${playerFullName}_EPL2026_Animated.gif`;
            link.href = URL.createObjectURL(blob);
            link.click();
            
            // Success feedback
            progressFill.style.width = '100%';
            progressText.textContent = 'GIF downloaded successfully!';
            gifBtn.innerHTML = '<i class="fas fa-check"></i> Done!';
            gifBtn.style.background = 'linear-gradient(135deg, #138808 0%, #0d6e0d 100%)';
            
            setTimeout(() => {
                gifBtn.innerHTML = originalText;
                gifBtn.style.background = '';
                gifBtn.disabled = false;
                progressContainer.classList.remove('active');
            }, 3000);
        });
        
        gif.render();
        
    } catch (error) {
        console.error('Error generating GIF:', error);
        progressText.textContent = 'Error creating GIF. Try PNG instead.';
        gifBtn.innerHTML = '<i class="fas fa-exclamation-triangle"></i> Error!';
        gifBtn.style.background = 'linear-gradient(135deg, #c41e3a 0%, #8b0000 100%)';
        
        setTimeout(() => {
            gifBtn.innerHTML = originalText;
            gifBtn.style.background = '';
            gifBtn.disabled = false;
            progressContainer.classList.remove('active');
        }, 3000);
    }
}

// ===== Initialize =====
document.addEventListener('DOMContentLoaded', () => {
    console.log('🏏 Elegoda Premier League 2026 Player Profile Generator Loaded!');
});

// ===== Toggle Maximize =====
let isMaximized = false;

function toggleMaximize() {
    const profileCardWrapper = document.getElementById('profileCardWrapper');
    const profileCard = document.getElementById('profileCard');
    const overlay = document.getElementById('maximizeOverlay');
    const maximizeIcon = document.getElementById('maximizeIcon');
    const maximizeText = document.getElementById('maximizeText');
    
    isMaximized = !isMaximized;
    
    if (isMaximized) {
        profileCardWrapper.classList.add('maximized');
        profileCard.classList.add('maximized');
        overlay.classList.add('active');
        maximizeIcon.classList.remove('fa-expand');
        maximizeIcon.classList.add('fa-compress');
        maximizeText.textContent = 'Minimize Preview';
    } else {
        profileCardWrapper.classList.remove('maximized');
        profileCard.classList.remove('maximized');
        overlay.classList.remove('active');
        maximizeIcon.classList.remove('fa-compress');
        maximizeIcon.classList.add('fa-expand');
        maximizeText.textContent = 'Maximize Preview';
    }
}

// Close on Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && isMaximized) {
        toggleMaximize();
    }
    // Arrow key navigation for players
    if (playersData.length > 0) {
        if (e.key === 'ArrowLeft') {
            previousPlayer();
        } else if (e.key === 'ArrowRight') {
            nextPlayer();
        }
    }
});

// ===== Load Excel File =====
function loadExcelFile(input) {
    if (input.files && input.files[0]) {
        const file = input.files[0];
        const reader = new FileReader();
        
        reader.onload = function(e) {
            try {
                const data = new Uint8Array(e.target.result);
                const workbook = XLSX.read(data, { type: 'array' });
                
                // Get first sheet
                const sheetName = workbook.SheetNames[0];
                const sheet = workbook.Sheets[sheetName];
                
                // Convert to JSON
                const jsonData = XLSX.utils.sheet_to_json(sheet);
                
                if (jsonData.length > 0) {
                    playersData = jsonData;
                    currentPlayerIndex = 0;
                    
                    // Save to localStorage
                    saveDataToStorage();
                    
                    // Show navigation buttons
                    document.getElementById('navigationButtons').style.display = 'flex';
                    
                    // Display first player
                    displayPlayer(currentPlayerIndex);
                    updatePlayerCounter();
                    
                    console.log(`Loaded ${playersData.length} players from Excel`);
                } else {
                    alert('No data found in Excel file');
                }
            } catch (error) {
                console.error('Error reading Excel file:', error);
                alert('Error reading Excel file. Please check the format.');
            }
        };
        
        reader.readAsArrayBuffer(file);
    }
}

// ===== Upload Images to Player_Images folder =====
function uploadToPlayerImages(input) {
    if (input.files && input.files.length > 0) {
        let uploadedCount = 0;
        const totalFiles = input.files.length;
        
        for (let file of input.files) {
            if (file.type.startsWith('image/')) {
                // Get filename without extension as key (Jersey No)
                const fileName = file.name.split('.')[0].toLowerCase();
                const reader = new FileReader();
                
                reader.onload = function(e) {
                    // Store in playerImages (overrides if same name exists)
                    playerImages[fileName] = e.target.result;
                    uploadedCount++;
                    
                    // Save to localStorage
                    saveImagesToStorage();
                    
                    // Update status display
                    const statusDisplay = document.getElementById('uploadStatus');
                    const statusText = document.getElementById('uploadStatusText');
                    if (statusDisplay && statusText) {
                        statusDisplay.style.display = 'flex';
                        statusText.textContent = `${uploadedCount} image${uploadedCount > 1 ? 's' : ''} uploaded`;
                    }
                    
                    // If we have player data, refresh current player
                    if (playersData.length > 0) {
                        displayPlayer(currentPlayerIndex);
                    }
                };
                
                reader.readAsDataURL(file);
            }
        }
        
        console.log(`Uploading ${totalFiles} images to Player_Images`);
    }
}

// ===== Load Multiple Images =====
function loadMultipleImages(input) {
    uploadToPlayerImages(input);
}

// ===== Load Images Folder (kept for compatibility) =====
function loadImagesFolder(input) {
    uploadToPlayerImages(input);
}

// ===== Display Player =====
function displayPlayer(index) {
    if (index < 0 || index >= playersData.length) return;
    
    const player = playersData[index];
    
    // Update fields based on Excel column names
    // Expected columns: FirstName, LastName, Team, Age, JerseyNo, Role, Matches, Image
    
    if (player.FirstName) {
        firstName.textContent = player.FirstName.toUpperCase();
        animateElement(firstName);
    }
    
    if (player.LastName) {
        lastName.textContent = player.LastName.toUpperCase();
        animateElement(lastName);
    }
    
    if (player.Team) {
        teamName.textContent = player.Team.toUpperCase();
        animateElement(teamName);
        // Update team logo
        updateTeamLogo(player.Team);
        // Update team color shading
        updateTeamShading(player.Team);
    }
    
    if (player.Age !== undefined) {
        ageValue.textContent = player.Age;
        animateElement(ageValue);
    }
    
    if (player.JerseyNo !== undefined) {
        jerseyValue.textContent = player.JerseyNo;
        animateElement(jerseyValue);
    }
    
    if (player.Role) {
        roleValue.textContent = player.Role;
        animateElement(roleValue);
    }
    
    if (player.Matches !== undefined) {
        matchesValue.textContent = player.Matches;
        animateElement(matchesValue);
    }
    
    // Update Description
    if (player.Description) {
        const descriptionEl = document.getElementById('playerDescription');
        if (descriptionEl) {
            const textEl = descriptionEl.querySelector('.description-text');
            if (textEl) {
                textEl.textContent = player.Description;
                animateElement(textEl);
            }
        }
    }
    
    // Update player image - Load from Player_Images folder by FirstName_JerseyNo
    let imageFound = false;
    
    // First priority: Load from uploaded images by FirstName_JerseyNo format
    if (player.FirstName && player.JerseyNo !== undefined) {
        const imageKey = player.FirstName.toString().toLowerCase() + '_' + player.JerseyNo.toString();
        
        // Check if we have it in uploaded images first
        if (playerImages[imageKey]) {
            playerImage.src = playerImages[imageKey];
            imageFound = true;
        } else {
            // Try to load from Player_Images folder with different extensions
            loadImageFromFolder(imageKey);
            imageFound = true; // Assume it will load
        }
    }
    
    // Second priority: Try just JerseyNo for backwards compatibility
    if (!imageFound && player.JerseyNo !== undefined) {
        const jerseyNo = player.JerseyNo.toString();
        
        if (playerImages[jerseyNo]) {
            playerImage.src = playerImages[jerseyNo];
            imageFound = true;
        } else {
            loadImageFromFolder(jerseyNo);
            imageFound = true;
        }
    }
    
    // Third priority: Match by Image column if specified
    if (!imageFound && player.Image) {
        const imageKey = player.Image.toString().split('.')[0].toLowerCase();
        if (playerImages[imageKey]) {
            playerImage.src = playerImages[imageKey];
            imageFound = true;
        } else {
            loadImageFromFolder(imageKey);
            imageFound = true;
        }
    }
    
    // Animate image transition
    playerImage.style.opacity = '0';
    setTimeout(() => {
        playerImage.style.transition = 'opacity 0.5s ease';
        playerImage.style.opacity = '1';
    }, 50);
    
    // Update theme if specified
    if (player.Theme) {
        updateTheme(player.Theme);
        // Also update the dropdown
        const themeSelect = document.querySelector('select[onchange*="updateTheme"]');
        if (themeSelect) {
            themeSelect.value = player.Theme;
        }
    }
}

// ===== Navigation Functions =====
function nextPlayer() {
    if (currentPlayerIndex < playersData.length - 1) {
        currentPlayerIndex++;
        displayPlayer(currentPlayerIndex);
        updatePlayerCounter();
        saveDataToStorage(); // Save current position
    }
}

function previousPlayer() {
    if (currentPlayerIndex > 0) {
        currentPlayerIndex--;
        displayPlayer(currentPlayerIndex);
        updatePlayerCounter();
        saveDataToStorage(); // Save current position
    }
}

function updatePlayerCounter() {
    const counter = document.getElementById('playerCounter');
    counter.textContent = `${currentPlayerIndex + 1} / ${playersData.length}`;
    
    // Update button states
    document.querySelector('.prev-btn').disabled = currentPlayerIndex === 0;
    document.querySelector('.next-btn').disabled = currentPlayerIndex === playersData.length - 1;
}
// ===== Load Image from Player_Images Folder =====
function loadImageFromFolder(imageName) {
    let extensionIndex = 0;
    
    function tryNextExtension() {
        if (extensionIndex >= IMAGE_EXTENSIONS.length) {
            // No image found, use placeholder
            playerImage.src = 'https://via.placeholder.com/400x500/1e2a4a/ffffff?text=No+Image';
            return;
        }
        
        const testImage = new Image();
        const imagePath = PLAYER_IMAGES_FOLDER + imageName + IMAGE_EXTENSIONS[extensionIndex];
        
        testImage.onload = function() {
            playerImage.src = imagePath;
            // Cache the found image path
            playerImages[imageName] = imagePath;
            playerImages[imageName.toLowerCase()] = imagePath;
        };
        
        testImage.onerror = function() {
            extensionIndex++;
            tryNextExtension();
        };
        
        testImage.src = imagePath;
    }
    
    tryNextExtension();
}