// Ransomware Simulator - Educational Tool JavaScript

document.addEventListener('DOMContentLoaded', function() {
    // DOM Elements
    const startSimulationBtn = document.getElementById('startSimulation');
    const stopSimulationBtn = document.getElementById('stopSimulation');
    const resetSimulationBtn = document.getElementById('resetSimulation');
    const simulatorStatus = document.getElementById('simulatorStatus');
    const statusText = document.getElementById('statusText');
    const infectionStatus = document.getElementById('infectionStatus');
    const infectionText = document.getElementById('infectionText');
    const encryptedCount = document.getElementById('encryptedCount');
    const fileSystem = document.getElementById('fileSystem');
    const ransomNote = document.getElementById('ransomNote');

    // State variables
    let isSimulating = false;
    let isInfecting = false;
    let encryptedFiles = 0;
    let infectionInterval = null;
    let fileSystemData = [];

    // Event listeners
    startSimulationBtn.addEventListener('click', startSimulation);
    stopSimulationBtn.addEventListener('click', stopSimulation);
    resetSimulationBtn.addEventListener('click', resetSimulation);

    // Initialize file system
    initializeFileSystem();

    // Start simulation
    function startSimulation() {
        if (isSimulating) return;
        
        isSimulating = true;
        updateUIState();
        
        // Add log entry
        addLogEntry('Ransomware simulation started', 'info');
        
        // Start infection after a delay
        setTimeout(() => {
            startInfection();
        }, 2000);
    }

    // Stop simulation
    function stopSimulation() {
        isSimulating = false;
        if (isInfecting) {
            stopInfection();
        }
        updateUIState();
        
        // Add log entry
        addLogEntry('Ransomware simulation stopped', 'info');
    }

    // Reset simulation
    function resetSimulation() {
        stopSimulation();
        encryptedFiles = 0;
        encryptedCount.textContent = encryptedFiles;
        initializeFileSystem();
        updateUIState();
        
        // Clear ransom note
        ransomNote.innerHTML = '<div class="note-placeholder">No ransom note generated</div>';
        
        // Add log entry
        addLogEntry('Ransomware simulation reset', 'info');
    }

    // Start infection process
    function startInfection() {
        if (!isSimulating) return;
        
        isInfecting = true;
        updateUIState();
        
        // Add log entry
        addLogEntry('Ransomware infection initiated', 'warning');
        
        // Generate ransom note
        generateRansomNote();
        
        // Start encrypting files
        infectionInterval = setInterval(encryptFile, 1500);
    }

    // Stop infection process
    function stopInfection() {
        isInfecting = false;
        if (infectionInterval) {
            clearInterval(infectionInterval);
            infectionInterval = null;
        }
        updateUIState();
        
        // Add log entry
        addLogEntry('Ransomware infection stopped', 'info');
    }

    // Update UI state based on simulation status
    function updateUIState() {
        // Update buttons
        startSimulationBtn.disabled = isSimulating;
        stopSimulationBtn.disabled = !isSimulating;
        
        // Update status indicators
        simulatorStatus.className = 'status-indicator ' + (isSimulating ? 'active' : '');
        statusText.textContent = isSimulating ? 'Active' : 'Idle';
        
        infectionStatus.className = 'status-indicator ' + (isInfecting ? 'active' : '');
        infectionText.textContent = isInfecting ? 'Active' : 'Not Active';
    }

    // Initialize file system simulation
    function initializeFileSystem() {
        fileSystemData = [
            { id: 1, name: 'document1.txt', type: 'text', size: '2.4 KB', encrypted: false },
            { id: 2, name: 'presentation1.pptx', type: 'presentation', size: '5.1 MB', encrypted: false },
            { id: 3, name: 'spreadsheet1.xlsx', type: 'spreadsheet', size: '1.8 MB', encrypted: false },
            { id: 4, name: 'image1.jpg', type: 'image', size: '3.2 MB', encrypted: false },
            { id: 5, name: 'report.pdf', type: 'pdf', size: '4.7 MB', encrypted: false },
            { id: 6, name: 'database.db', type: 'database', size: '15.3 MB', encrypted: false },
            { id: 7, name: 'video1.mp4', type: 'video', size: '120.5 MB', encrypted: false },
            { id: 8, name: 'code.js', type: 'code', size: '8.7 KB', encrypted: false },
            { id: 9, name: 'archive.zip', type: 'archive', size: '45.2 MB', encrypted: false },
            { id: 10, name: 'photo2.png', type: 'image', size: '6.8 MB', encrypted: false }
        ];
        
        renderFileSystem();
    }

    // Render file system
    function renderFileSystem() {
        // Remove placeholder if present
        if (fileSystem.querySelector('.file-placeholder')) {
            fileSystem.innerHTML = '';
        }
        
        // Clear current content
        fileSystem.innerHTML = '';
        
        // Add files to file system
        fileSystemData.forEach(file => {
            const fileElement = document.createElement('div');
            fileElement.className = `file-item ${file.encrypted ? 'encrypted' : ''}`;
            fileElement.innerHTML = `
                <div class="file-icon ${file.type}"></div>
                <div class="file-info">
                    <div class="file-name">${file.name}</div>
                    <div class="file-meta">${file.size}</div>
                </div>
                ${file.encrypted ? '<div class="lock-icon">🔒</div>' : ''}
            `;
            
            fileSystem.appendChild(fileElement);
        });
    }

    // Encrypt a file (simulation)
    function encryptFile() {
        if (!isInfecting || !isSimulating) return;
        
        // Find an unencrypted file
        const unencryptedFiles = fileSystemData.filter(file => !file.encrypted);
        
        if (unencryptedFiles.length === 0) {
            // All files encrypted, stop infection
            stopInfection();
            addLogEntry('All files encrypted - infection complete', 'critical');
            return;
        }
        
        // Select a random unencrypted file
        const randomIndex = Math.floor(Math.random() * unencryptedFiles.length);
        const fileToEncrypt = unencryptedFiles[randomIndex];
        
        // Mark as encrypted
        fileToEncrypt.encrypted = true;
        encryptedFiles++;
        encryptedCount.textContent = encryptedFiles;
        
        // Update UI
        renderFileSystem();
        
        // Add log entry
        addLogEntry(`File encrypted: ${fileToEncrypt.name}`, 'warning');
        
        // Flash encrypted count
        encryptedCount.classList.add('flash');
        setTimeout(() => {
            encryptedCount.classList.remove('flash');
        }, 500);
    }

    // Generate ransom note
    function generateRansomNote() {
        ransomNote.innerHTML = `
            <div class="ransom-header">
                <h3>YOUR FILES HAVE BEEN ENCRYPTED!</h3>
            </div>
            <div class="ransom-content">
                <p>All your important files have been encrypted with military-grade encryption.</p>
                <p>You must pay a ransom of <strong>0.5 BTC</strong> to receive the decryption key.</p>
                <p>If you do not pay within 72 hours, the ransom will double.</p>
                <p>Do not attempt to decrypt the files yourself - this may cause permanent data loss.</p>
                <p>Contact us at: <span class="contact-info">ransom@simulator.local</span></p>
            </div>
            <div class="ransom-footer">
                <p>Transaction ID: #SIM-RANSOM-2025-${Math.floor(Math.random() * 10000)}</p>
            </div>
        `;
        
        // Add log entry
        addLogEntry('Ransom note generated and displayed', 'critical');
    }

    // Add log entry (for debugging/educational purposes)
    function addLogEntry(message, level) {
        console.log(`[${new Date().toLocaleTimeString()}] [${level.toUpperCase()}] ${message}`);
    }
});