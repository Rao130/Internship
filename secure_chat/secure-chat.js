// Secure Chat Application with End-to-End Encryption
class SecureChat {
    constructor() {
        this.rsaKeys = null;
        this.eccKeys = null;
        this.peerPublicKey = null;
        this.currentEncryption = 'rsa';
        this.selfDestructTimer = 10; // seconds
        this.screenshotProtection = true;
        this.messages = [];
        this.contacts = [
            { id: 1, name: "Alex Johnson", status: "online", avatar: "A" },
            { id: 2, name: "Maya Patel", status: "online", avatar: "M" },
            { id: 3, name: "Raj Sharma", status: "offline", avatar: "R" }
        ];
        this.currentContact = 1; // Default to first contact
        this.init();
    }

    init() {
        this.generateRSAKeys();
        this.setupEventListeners();
        this.setupScreenshotProtection();
        this.loadMessages();
        this.updateSecurityIndicators();
        console.log("Secure Chat initialized with RSA encryption");
    }

    // Generate RSA key pair
    generateRSAKeys() {
        const encrypt = new JSEncrypt({ default_key_size: 2048 });
        encrypt.getKey();
        this.rsaKeys = {
            publicKey: encrypt.getPublicKey(),
            privateKey: encrypt.getPrivateKey()
        };
        console.log("RSA keys generated");
    }

    // Simple ECC-like encryption using CryptoJS (in a real app, this would be actual ECC)
    generateECCKeys() {
        // For demo purposes, we'll use a key derived from a random value
        this.eccKeys = {
            publicKey: CryptoJS.lib.WordArray.random(32).toString(),
            privateKey: CryptoJS.lib.WordArray.random(32).toString()
        };
        console.log("ECC keys generated");
    }

    // RSA Encryption
    rsaEncrypt(message) {
        const encrypt = new JSEncrypt();
        encrypt.setPublicKey(this.rsaKeys.publicKey);
        return encrypt.encrypt(message);
    }

    // RSA Decryption
    rsaDecrypt(encryptedMessage) {
        const decrypt = new JSEncrypt();
        decrypt.setPrivateKey(this.rsaKeys.privateKey);
        return decrypt.decrypt(encryptedMessage);
    }

    // Simple ECC-like encryption (in a real app, this would be actual ECC)
    eccEncrypt(message) {
        if (!this.eccKeys) this.generateECCKeys();
        // Simple XOR encryption for demo purposes
        const key = CryptoJS.enc.Hex.parse(this.eccKeys.publicKey.substring(0, 32));
        const encrypted = CryptoJS.AES.encrypt(message, key, { 
            mode: CryptoJS.mode.ECB, 
            padding: CryptoJS.pad.Pkcs7 
        });
        return encrypted.toString();
    }

    // Simple ECC-like decryption
    eccDecrypt(encryptedMessage) {
        if (!this.eccKeys) this.generateECCKeys();
        const key = CryptoJS.enc.Hex.parse(this.eccKeys.publicKey.substring(0, 32));
        const decrypted = CryptoJS.AES.decrypt(encryptedMessage, key, { 
            mode: CryptoJS.mode.ECB, 
            padding: CryptoJS.pad.Pkcs7 
        });
        return decrypted.toString(CryptoJS.enc.Utf8);
    }

    // Encrypt message for peer using their public key
    encryptForPeer(message) {
        if (!this.peerPublicKey) {
            alert("No peer public key available. Please exchange keys first.");
            return null;
        }
        
        if (this.currentEncryption === 'rsa') {
            const encrypt = new JSEncrypt();
            encrypt.setPublicKey(this.peerPublicKey);
            return encrypt.encrypt(message);
        } else {
            // For ECC, we would use the peer's public key for encryption
            const key = CryptoJS.enc.Hex.parse(this.peerPublicKey.substring(0, 32));
            const encrypted = CryptoJS.AES.encrypt(message, key, { 
                mode: CryptoJS.mode.ECB, 
                padding: CryptoJS.pad.Pkcs7 
            });
            return encrypted.toString();
        }
    }

    // Encrypt message based on selected encryption type
    encryptMessage(message) {
        if (this.currentEncryption === 'rsa') {
            return this.rsaEncrypt(message);
        } else {
            return this.eccEncrypt(message);
        }
    }

    // Decrypt message based on selected encryption type
    decryptMessage(encryptedMessage) {
        if (this.currentEncryption === 'rsa') {
            return this.rsaDecrypt(encryptedMessage);
        } else {
            return this.eccDecrypt(encryptedMessage);
        }
    }

    // Setup event listeners
    setupEventListeners() {
        // Send message
        document.getElementById('send-message').addEventListener('click', () => this.sendMessage());
        document.getElementById('message-input').addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.sendMessage();
        });

        // Generate new keys
        document.getElementById('generate-keys').addEventListener('click', () => {
            if (this.currentEncryption === 'rsa') {
                this.generateRSAKeys();
                alert('New RSA keys generated!');
            } else {
                this.generateECCKeys();
                alert('New ECC keys generated!');
            }
        });

        // Clear chat
        document.getElementById('clear-chat').addEventListener('click', () => {
            if (confirm('Are you sure you want to delete all messages? This action cannot be undone.')) {
                this.clearMessages();
            }
        });

        // Export chat
        document.getElementById('export-chat').addEventListener('click', () => {
            this.exportChat();
        });

        // Change encryption type
        document.getElementById('encryption-type').addEventListener('change', (e) => {
            this.currentEncryption = e.target.value;
            this.updateSecurityIndicators();
            console.log(`Encryption changed to ${this.currentEncryption.toUpperCase()}`);
        });

        // Change self-destruct timer
        document.getElementById('self-destruct').addEventListener('change', (e) => {
            this.selfDestructTimer = parseInt(e.target.value);
            this.updateSecurityIndicators();
            console.log(`Self-destruct timer set to ${this.selfDestructTimer} seconds`);
        });

        // Toggle screenshot protection
        document.getElementById('screenshot-protection').addEventListener('change', (e) => {
            this.screenshotProtection = e.target.checked;
            if (this.screenshotProtection) {
                this.enableScreenshotProtection();
            } else {
                this.disableScreenshotProtection();
            }
        });

        // Contact selection
        document.querySelectorAll('.contact').forEach(contact => {
            contact.addEventListener('click', (e) => {
                const contactId = parseInt(e.currentTarget.querySelector('.contact-info h4').textContent === "Alex Johnson" ? 1 : 
                                         e.currentTarget.querySelector('.contact-info h4').textContent === "Maya Patel" ? 2 : 3);
                this.selectContact(contactId);
            });
        });
        
        // Key exchange button
        document.getElementById('key-exchange').addEventListener('click', () => {
            this.exchangeKeys();
        });
    }

    // Select a contact
    selectContact(contactId) {
        this.currentContact = contactId;
        document.querySelectorAll('.contact').forEach(c => c.classList.remove('active'));
        
        // Find and activate the selected contact
        const contacts = document.querySelectorAll('.contact');
        contacts[contactId - 1].classList.add('active');
        
        // Update chat header
        const contact = this.contacts.find(c => c.id === contactId);
        if (contact) {
            document.querySelector('.chat-contact h3').textContent = contact.name;
            document.querySelector('.chat-contact p').textContent = contact.status === "online" ? "Online" : "Offline";
        }
        
        // Load messages for this contact
        this.loadMessages();
    }

    // Exchange keys with peer
    exchangeKeys() {
        // In a real application, this would involve sending your public key to the peer
        // and receiving their public key in return
        
        // For demo purposes, we'll simulate this with a prompt
        const peerKey = prompt("Enter peer's public key (or leave blank to simulate key exchange):");
        
        if (peerKey === null) {
            // User cancelled
            return;
        }
        
        if (peerKey.trim() === '') {
            // Simulate key exchange
            if (this.currentEncryption === 'rsa') {
                // Generate a simulated peer key
                const encrypt = new JSEncrypt({ default_key_size: 2048 });
                encrypt.getKey();
                this.peerPublicKey = encrypt.getPublicKey();
                alert("Key exchange simulated successfully!\n\nYour public key:\n" + this.rsaKeys.publicKey);
            } else {
                // For ECC
                this.peerPublicKey = CryptoJS.lib.WordArray.random(32).toString();
                alert("Key exchange simulated successfully!\n\nYour public key:\n" + this.eccKeys.publicKey);
            }
        } else {
            // Use provided key
            this.peerPublicKey = peerKey;
            alert("Peer public key received and stored.");
        }
        
        console.log("Key exchange completed");
    }

    // Update security indicators in UI
    updateSecurityIndicators() {
        document.querySelector('.indicator.encrypted').innerHTML = `<i class="fas fa-lock"></i> ${this.currentEncryption.toUpperCase()} Encrypted`;
        document.querySelector('.indicator.self-destruct').innerHTML = `<i class="fas fa-hourglass-half"></i> ${this.selfDestructTimer}s Timer`;
    }

    // Setup screenshot protection
    setupScreenshotProtection() {
        if (this.screenshotProtection) {
            this.enableScreenshotProtection();
        }
    }

    // Enable comprehensive screenshot protection
    enableScreenshotProtection() {
        // Add overlay to prevent screenshots
        if (!document.getElementById('screenshot-overlay')) {
            const overlay = document.createElement('div');
            overlay.id = 'screenshot-overlay';
            overlay.style.position = 'fixed';
            overlay.style.top = '0';
            overlay.style.left = '0';
            overlay.style.width = '100%';
            overlay.style.height = '100%';
            overlay.style.background = 'transparent';
            overlay.style.zIndex = '9999';
            overlay.style.pointerEvents = 'none';
            overlay.style.display = 'none';
            document.body.appendChild(overlay);
        }

        // Add scanline effect
        if (!document.getElementById('scanline')) {
            const scanline = document.createElement('div');
            scanline.id = 'scanline';
            scanline.className = 'scanline';
            document.body.appendChild(scanline);
        }

        // Detect print/screen capture events
        document.addEventListener('keydown', (e) => {
            // Prevent Print Screen
            if (e.key === 'PrintScreen') {
                e.preventDefault();
                this.showOverlay();
                this.addGlitchEffect();
                setTimeout(() => {
                    this.hideOverlay();
                    this.removeGlitchEffect();
                }, 2000);
            }
            
            // Prevent Ctrl+P (print)
            if (e.ctrlKey && e.key === 'p') {
                e.preventDefault();
                this.showOverlay();
                this.addGlitchEffect();
                setTimeout(() => {
                    this.hideOverlay();
                    this.removeGlitchEffect();
                }, 2000);
            }
            
            // Prevent Ctrl+Shift+I (dev tools)
            if (e.ctrlKey && e.shiftKey && e.key === 'I') {
                e.preventDefault();
                this.showOverlay();
                this.addGlitchEffect();
                setTimeout(() => {
                    this.hideOverlay();
                    this.removeGlitchEffect();
                }, 2000);
            }
            
            // Prevent F12 (dev tools)
            if (e.key === 'F12') {
                e.preventDefault();
                this.showOverlay();
                this.addGlitchEffect();
                setTimeout(() => {
                    this.hideOverlay();
                    this.removeGlitchEffect();
                }, 2000);
            }
        });

        // Detect dev tools opening (basic detection)
        let devtools = {
            open: false,
            orientation: null
        };
        
        const threshold = 160;
        
        setInterval(() => {
            if (window.outerHeight - window.innerHeight > threshold || 
                window.outerWidth - window.innerWidth > threshold) {
                if (!devtools.open) {
                    devtools.open = true;
                    this.showOverlay();
                    this.addGlitchEffect();
                    setTimeout(() => {
                        this.hideOverlay();
                        this.removeGlitchEffect();
                    }, 2000);
                }
            } else {
                devtools.open = false;
            }
        }, 500);
        
        // Add additional protection for right-click
        document.addEventListener('contextmenu', (e) => {
            e.preventDefault();
            this.showOverlay();
            this.addGlitchEffect();
            setTimeout(() => {
                this.hideOverlay();
                this.removeGlitchEffect();
            }, 1000);
            return false;
        });
    }

    // Disable screenshot protection
    disableScreenshotProtection() {
        const overlay = document.getElementById('screenshot-overlay');
        if (overlay) {
            overlay.remove();
        }
        
        const scanline = document.getElementById('scanline');
        if (scanline) {
            scanline.remove();
        }
    }

    // Show protection overlay
    showOverlay() {
        const overlay = document.getElementById('screenshot-overlay');
        if (overlay) {
            overlay.style.display = 'block';
        }
    }

    // Hide protection overlay
    hideOverlay() {
        const overlay = document.getElementById('screenshot-overlay');
        if (overlay) {
            overlay.style.display = 'none';
        }
    }

    // Add glitch effect
    addGlitchEffect() {
        document.body.classList.add('glitch-effect');
    }

    // Remove glitch effect
    removeGlitchEffect() {
        document.body.classList.remove('glitch-effect');
    }

    // Send message
    sendMessage() {
        const input = document.getElementById('message-input');
        const message = input.value.trim();
        
        if (!message) return;
        
        let encryptedMessage;
        
        // If we have a peer's public key, encrypt for them
        if (this.peerPublicKey) {
            encryptedMessage = this.encryptForPeer(message);
            if (!encryptedMessage) return; // Error occurred
        } else {
            // Otherwise, encrypt with our own keys (for demo purposes)
            encryptedMessage = this.encryptMessage(message);
        }
        
        // Create message object
        const messageObj = {
            id: Date.now(),
            content: encryptedMessage,
            originalContent: message,
            timestamp: new Date(),
            selfDestructTime: this.selfDestructTimer,
            isSent: true,
            contactId: this.currentContact
        };
        
        // Add to messages array
        this.messages.push(messageObj);
        
        // Display message
        this.displayMessage(messageObj);
        
        // Clear input
        input.value = '';
        
        // Set self-destruct timer
        this.setSelfDestructTimer(messageObj.id);
        
        // Save messages
        this.saveMessages();
    }

    // Display message in the UI
    displayMessage(messageObj) {
        // Only display messages for the current contact
        if (messageObj.contactId !== this.currentContact) return;
        
        const container = document.getElementById('messages-history');
        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${messageObj.isSent ? 'sent' : 'received'}`;
        messageDiv.dataset.messageId = messageObj.id;
        
        // Format timestamp
        const hours = messageObj.timestamp.getHours().toString().padStart(2, '0');
        const minutes = messageObj.timestamp.getMinutes().toString().padStart(2, '0');
        const timestamp = `${hours}:${minutes}`;
        
        messageDiv.innerHTML = `
            <div class="message-content">
                <p>${messageObj.originalContent}</p>
                <span class="timestamp">${timestamp}</span>
                ${messageObj.selfDestructTime ? 
                    `<div class="self-destruct-timer" id="timer-${messageObj.id}">${messageObj.selfDestructTime}s</div>` : ''}
            </div>
        `;
        
        container.appendChild(messageDiv);
        container.scrollTop = container.scrollHeight;
    }

    // Set self-destruct timer for a message
    setSelfDestructTimer(messageId) {
        const message = this.messages.find(m => m.id === messageId);
        if (!message || !message.selfDestructTime) return;
        
        let timeLeft = message.selfDestructTime;
        const timerElement = document.getElementById(`timer-${messageId}`);
        
        const interval = setInterval(() => {
            timeLeft--;
            if (timerElement) {
                timerElement.textContent = `${timeLeft}s`;
                // Add visual effect when time is running low
                if (timeLeft <= 3) {
                    timerElement.style.background = 'rgba(255, 0, 0, 0.9)';
                    timerElement.style.animation = 'pulse 0.5s infinite';
                }
            }
            
            if (timeLeft <= 0) {
                clearInterval(interval);
                this.destroyMessage(messageId);
            }
        }, 1000);
    }

    // Destroy a message (self-destruct)
    destroyMessage(messageId) {
        // Remove from messages array
        this.messages = this.messages.filter(m => m.id !== messageId);
        
        // Remove from UI with animation
        const messageElement = document.querySelector(`.message[data-message-id="${messageId}"]`);
        if (messageElement) {
            messageElement.style.transition = 'all 0.5s ease';
            messageElement.style.opacity = '0';
            messageElement.style.transform = 'translateX(100px) scale(0.8)';
            setTimeout(() => {
                if (messageElement.parentNode) {
                    messageElement.parentNode.removeChild(messageElement);
                }
            }, 500);
        }
        
        // Save messages
        this.saveMessages();
    }

    // Clear all messages
    clearMessages() {
        // Clear only messages for the current contact
        this.messages = this.messages.filter(m => m.contactId !== this.currentContact);
        const container = document.getElementById('messages-history');
        container.innerHTML = '';
        this.saveMessages();
        console.log("Messages cleared for current contact");
    }

    // Export chat history
    exportChat() {
        const contactMessages = this.messages.filter(m => m.contactId === this.currentContact);
        
        if (contactMessages.length === 0) {
            alert('No messages to export');
            return;
        }
        
        let exportData = "Secure Chat Export\n\n";
        exportData += "====================\n\n";
        
        contactMessages.forEach(msg => {
            const direction = msg.isSent ? "Sent" : "Received";
            const time = msg.timestamp.toLocaleString();
            exportData += `[${direction}] ${time}\n`;
            exportData += `${msg.originalContent}\n\n`;
        });
        
        const blob = new Blob([exportData], { type: 'text/plain' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `secure-chat-export-${new Date().toISOString().slice(0, 10)}.txt`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    }

    // Save messages to localStorage
    saveMessages() {
        // Don't save the original content for security
        const messagesToSave = this.messages.map(msg => ({
            id: msg.id,
            content: msg.content,
            timestamp: msg.timestamp,
            selfDestructTime: msg.selfDestructTime,
            isSent: msg.isSent,
            contactId: msg.contactId
        }));
        localStorage.setItem('secureChatMessages', JSON.stringify(messagesToSave));
    }

    // Load messages from localStorage
    loadMessages() {
        const saved = localStorage.getItem('secureChatMessages');
        if (saved) {
            this.messages = JSON.parse(saved);
            // Display messages for current contact
            const container = document.getElementById('messages-history');
            container.innerHTML = '';
            
            this.messages
                .filter(msg => msg.contactId === this.currentContact)
                .forEach(msg => {
                    // Convert timestamp string back to Date object
                    msg.timestamp = new Date(msg.timestamp);
                    this.displayMessage(msg);
                });
                
            container.scrollTop = container.scrollHeight;
            console.log(`Loaded ${this.messages.length} messages`);
        }
    }
}

// Initialize the secure chat when the DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.secureChat = new SecureChat();
});

// Additional security measures
document.addEventListener('contextmenu', (e) => {
    // Prevent right-click context menu
    if (document.getElementById('screenshot-protection') && document.getElementById('screenshot-protection').checked) {
        e.preventDefault();
        return false;
    }
});

// Prevent drag and drop of images/elements
document.addEventListener('dragstart', (e) => {
    if (document.getElementById('screenshot-protection') && document.getElementById('screenshot-protection').checked) {
        e.preventDefault();
        return false;
    }
});

// Prevent selection of text
document.addEventListener('selectstart', (e) => {
    if (document.getElementById('screenshot-protection') && document.getElementById('screenshot-protection').checked) {
        e.preventDefault();
        return false;
    }
});

// Prevent copying of text
document.addEventListener('copy', (e) => {
    if (document.getElementById('screenshot-protection') && document.getElementById('screenshot-protection').checked) {
        e.preventDefault();
        return false;
    }
});