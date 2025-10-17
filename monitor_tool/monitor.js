// Screen Activity Monitor
class ScreenMonitor {
    constructor() {
        this.isMonitoring = false;
        this.captureInterval = 30; // seconds
        this.uploadMethod = 'cloud';
        this.encryptionType = 'aes';
        this.emailAddress = '';
        this.captures = [];
        this.uploadCount = 0;
        this.errorCount = 0;
        this.countdownTimer = null;
        this.captureTimer = null;
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.logMessage('Monitor initialized');
        console.log('Screen Monitor initialized');
    }

    setupEventListeners() {
        // Start monitoring button
        document.getElementById('start-monitoring').addEventListener('click', () => {
            this.startMonitoring();
        });

        // Stop monitoring button
        document.getElementById('stop-monitoring').addEventListener('click', () => {
            this.stopMonitoring();
        });

        // Capture interval change
        document.getElementById('capture-interval').addEventListener('change', (e) => {
            this.captureInterval = parseInt(e.target.value);
            if (this.isMonitoring) {
                this.restartCaptureTimer();
            }
        });

        // Upload method change
        document.getElementById('upload-method').addEventListener('change', (e) => {
            this.uploadMethod = e.target.value;
            document.getElementById('email-settings').style.display = 
                this.uploadMethod === 'email' ? 'block' : 'none';
        });

        // Encryption type change
        document.getElementById('encryption').addEventListener('change', (e) => {
            this.encryptionType = e.target.value;
        });

        // Email address change
        document.getElementById('email-address').addEventListener('change', (e) => {
            this.emailAddress = e.target.value;
        });
    }

    startMonitoring() {
        // Validate email if email method selected
        if (this.uploadMethod === 'email' && !this.validateEmail(this.emailAddress)) {
            alert('Please enter a valid email address');
            return;
        }

        this.isMonitoring = true;
        document.getElementById('start-monitoring').disabled = true;
        document.getElementById('stop-monitoring').disabled = false;

        // Start capture timer
        this.startCaptureTimer();
        
        this.logMessage('Monitoring started');
        console.log('Monitoring started');
    }

    stopMonitoring() {
        this.isMonitoring = false;
        document.getElementById('start-monitoring').disabled = false;
        document.getElementById('stop-monitoring').disabled = true;

        // Clear timers
        if (this.captureTimer) {
            clearTimeout(this.captureTimer);
        }
        if (this.countdownTimer) {
            clearInterval(this.countdownTimer);
        }

        // Reset UI
        document.getElementById('countdown-timer').textContent = `${this.captureInterval}s`;
        document.getElementById('countdown-progress').style.width = '100%';

        this.logMessage('Monitoring stopped');
        console.log('Monitoring stopped');
    }

    startCaptureTimer() {
        // Start countdown timer
        this.startCountdown();

        // Schedule next capture
        this.captureTimer = setTimeout(() => {
            this.captureScreen();
        }, this.captureInterval * 1000);
    }

    restartCaptureTimer() {
        // Clear existing timers
        if (this.captureTimer) {
            clearTimeout(this.captureTimer);
        }
        if (this.countdownTimer) {
            clearInterval(this.countdownTimer);
        }

        // Restart capture timer
        this.startCaptureTimer();
    }

    startCountdown() {
        let timeLeft = this.captureInterval;
        const progressElement = document.getElementById('countdown-progress');
        const timerElement = document.getElementById('countdown-timer');

        // Set initial values
        timerElement.textContent = `${timeLeft}s`;
        progressElement.style.width = '100%';

        // Start countdown
        this.countdownTimer = setInterval(() => {
            timeLeft--;
            const percentage = (timeLeft / this.captureInterval) * 100;
            
            timerElement.textContent = `${timeLeft}s`;
            progressElement.style.width = `${percentage}%`;

            if (timeLeft <= 0) {
                clearInterval(this.countdownTimer);
            }
        }, 1000);
    }

    async captureScreen() {
        if (!this.isMonitoring) return;

        try {
            // In a real implementation, we would use screen capture API
            // For this demo, we'll simulate a capture
            const capture = await this.simulateScreenCapture();
            
            // Add to captures array
            this.captures.push(capture);
            
            // Update UI
            this.updateCaptureCount();
            this.displayCapture(capture);
            
            this.logMessage(`Screen captured: ${capture.id}`);
            console.log('Screen captured:', capture);
            
            // Encrypt and upload
            await this.processCapture(capture);
            
            // Schedule next capture if still monitoring
            if (this.isMonitoring) {
                this.restartCaptureTimer();
            }
        } catch (error) {
            this.errorCount++;
            this.updateErrorCount();
            this.logMessage(`Capture failed: ${error.message}`, 'error');
            console.error('Capture failed:', error);
            
            // Schedule next capture even if this one failed
            if (this.isMonitoring) {
                this.restartCaptureTimer();
            }
        }
    }

    async simulateScreenCapture() {
        // In a real implementation, this would capture the actual screen
        // For demo purposes, we'll create a simulated capture
        
        // Generate a simulated image (in real app, this would be actual screen data)
        const canvas = document.createElement('canvas');
        canvas.width = 300;
        canvas.height = 200;
        const ctx = canvas.getContext('2d');
        
        // Create a gradient background
        const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
        gradient.addColorStop(0, '#1a2a6c');
        gradient.addColorStop(0.5, '#2c3e50');
        gradient.addColorStop(1, '#00c9ff');
        
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        
        // Add some random shapes
        ctx.fillStyle = 'rgba(255, 255, 255, 0.2)';
        for (let i = 0; i < 10; i++) {
            const x = Math.random() * canvas.width;
            const y = Math.random() * canvas.height;
            const size = 10 + Math.random() * 30;
            ctx.beginPath();
            ctx.arc(x, y, size, 0, Math.PI * 2);
            ctx.fill();
        }
        
        // Add timestamp
        ctx.fillStyle = 'white';
        ctx.font = '16px Arial';
        ctx.fillText(new Date().toLocaleTimeString(), 10, 30);
        
        // Convert to data URL
        const imageData = canvas.toDataURL('image/png');
        
        return {
            id: Date.now().toString(),
            timestamp: new Date(),
            data: imageData,
            encrypted: false
        };
    }

    async processCapture(capture) {
        try {
            // Encrypt the capture
            const encryptedCapture = await this.encryptCapture(capture);
            
            // Upload the capture
            await this.uploadCapture(encryptedCapture);
            
            this.logMessage(`Capture ${capture.id} encrypted and uploaded`, 'success');
            console.log(`Capture ${capture.id} processed successfully`);
        } catch (error) {
            this.errorCount++;
            this.updateErrorCount();
            this.logMessage(`Processing failed for capture ${capture.id}: ${error.message}`, 'error');
            console.error('Processing failed:', error);
            throw error;
        }
    }

    async encryptCapture(capture) {
        // In a real implementation, this would encrypt the actual capture data
        // For demo, we'll just mark it as encrypted
        
        if (this.encryptionType === 'aes') {
            // AES encryption simulation
            console.log('AES encryption applied to capture', capture.id);
        } else {
            // RSA encryption simulation
            console.log('RSA encryption applied to capture', capture.id);
        }
        
        return {
            ...capture,
            encrypted: true
        };
    }

    async uploadCapture(capture) {
        // Simulate upload delay
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        if (this.uploadMethod === 'cloud') {
            // Simulate cloud upload
            console.log(`Capture ${capture.id} uploaded to private cloud`);
        } else {
            // Simulate email upload
            console.log(`Capture ${capture.id} sent to ${this.emailAddress}`);
        }
        
        this.uploadCount++;
        this.updateUploadCount();
        
        return true;
    }

    displayCapture(capture) {
        const container = document.getElementById('captures-container');
        
        // Remove placeholder if it exists
        const placeholder = container.querySelector('.capture-placeholder');
        if (placeholder) {
            container.removeChild(placeholder);
        }
        
        // Create capture element
        const captureElement = document.createElement('div');
        captureElement.className = 'capture-item';
        
        captureElement.innerHTML = `
            <img src="${capture.data}" alt="Screen capture ${capture.id}">
            <div class="capture-time">${capture.timestamp.toLocaleTimeString()}</div>
        `;
        
        // Add to beginning of container
        container.insertBefore(captureElement, container.firstChild);
        
        // Limit to 12 captures displayed
        const items = container.querySelectorAll('.capture-item');
        if (items.length > 12) {
            container.removeChild(items[items.length - 1]);
        }
    }

    updateCaptureCount() {
        document.getElementById('captures-count').textContent = this.captures.length;
    }

    updateUploadCount() {
        document.getElementById('uploads-count').textContent = this.uploadCount;
    }

    updateErrorCount() {
        document.getElementById('errors-count').textContent = this.errorCount;
    }

    logMessage(message, type = 'info') {
        const logContainer = document.getElementById('log-container');
        const logEntry = document.createElement('div');
        logEntry.className = 'log-entry';
        
        const now = new Date();
        const timeString = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}:${now.getSeconds().toString().padStart(2, '0')}`;
        
        logEntry.innerHTML = `
            <span class="log-time">${timeString}</span>
            <span class="log-message ${type === 'success' ? 'log-success' : type === 'error' ? 'log-error' : ''}">${message}</span>
        `;
        
        logContainer.appendChild(logEntry);
        logContainer.scrollTop = logContainer.scrollHeight;
    }

    validateEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    }
}

// Initialize the monitor when the DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.screenMonitor = new ScreenMonitor();
});

// Note: In a real implementation, screen capture would require:
// 1. The MediaDevices API with screen capture permissions
// 2. Proper HTTPS context for security
// 3. User permission prompts
// 4. Actual encryption and upload implementations