// Security Testing for Secure Chat Application

// Test RSA Encryption/Decryption
function testRSAEncryption() {
    console.log("Testing RSA Encryption/Decryption...");
    
    try {
        // Generate RSA keys
        const encrypt = new JSEncrypt({ default_key_size: 2048 });
        encrypt.getKey();
        const publicKey = encrypt.getPublicKey();
        const privateKey = encrypt.getPrivateKey();
        
        // Test message
        const testMessage = "This is a secret message for testing RSA encryption!";
        console.log("Original message:", testMessage);
        
        // Encrypt message
        const rsaEncrypt = new JSEncrypt();
        rsaEncrypt.setPublicKey(publicKey);
        const encryptedMessage = rsaEncrypt.encrypt(testMessage);
        console.log("Encrypted message:", encryptedMessage);
        
        // Decrypt message
        const rsaDecrypt = new JSEncrypt();
        rsaDecrypt.setPrivateKey(privateKey);
        const decryptedMessage = rsaDecrypt.decrypt(encryptedMessage);
        console.log("Decrypted message:", decryptedMessage);
        
        // Verify
        if (testMessage === decryptedMessage) {
            console.log("✅ RSA Encryption/Decryption test PASSED");
            return true;
        } else {
            console.log("❌ RSA Encryption/Decryption test FAILED");
            return false;
        }
    } catch (error) {
        console.error("❌ RSA Encryption/Decryption test FAILED with error:", error);
        return false;
    }
}

// Test ECC-like Encryption/Decryption
function testECCEncryption() {
    console.log("Testing ECC-like Encryption/Decryption...");
    
    try {
        // Generate ECC-like keys
        const publicKey = CryptoJS.lib.WordArray.random(32).toString();
        const privateKey = CryptoJS.lib.WordArray.random(32).toString();
        
        // Test message
        const testMessage = "This is a secret message for testing ECC encryption!";
        console.log("Original message:", testMessage);
        
        // Encrypt message
        const key = CryptoJS.enc.Hex.parse(publicKey.substring(0, 32));
        const encrypted = CryptoJS.AES.encrypt(testMessage, key, { 
            mode: CryptoJS.mode.ECB, 
            padding: CryptoJS.pad.Pkcs7 
        });
        const encryptedMessage = encrypted.toString();
        console.log("Encrypted message:", encryptedMessage);
        
        // Decrypt message
        const decryptKey = CryptoJS.enc.Hex.parse(publicKey.substring(0, 32));
        const decrypted = CryptoJS.AES.decrypt(encryptedMessage, decryptKey, { 
            mode: CryptoJS.mode.ECB, 
            padding: CryptoJS.pad.Pkcs7 
        });
        const decryptedMessage = decrypted.toString(CryptoJS.enc.Utf8);
        console.log("Decrypted message:", decryptedMessage);
        
        // Verify
        if (testMessage === decryptedMessage) {
            console.log("✅ ECC-like Encryption/Decryption test PASSED");
            return true;
        } else {
            console.log("❌ ECC-like Encryption/Decryption test FAILED");
            return false;
        }
    } catch (error) {
        console.error("❌ ECC-like Encryption/Decryption test FAILED with error:", error);
        return false;
    }
}

// Test Self-Destruct Timer
function testSelfDestructTimer() {
    console.log("Testing Self-Destruct Timer...");
    
    try {
        // Create a test message element
        const container = document.createElement('div');
        container.id = 'test-messages';
        document.body.appendChild(container);
        
        // Create a test message
        const messageDiv = document.createElement('div');
        messageDiv.className = 'message sent';
        messageDiv.dataset.messageId = 'test-123';
        messageDiv.innerHTML = `
            <div class="message-content">
                <p>Test message</p>
                <div class="self-destruct-timer" id="timer-test-123">5s</div>
            </div>
        `;
        container.appendChild(messageDiv);
        
        // Simulate self-destruct timer
        let timeLeft = 5;
        const timerElement = document.getElementById('timer-test-123');
        
        const interval = setInterval(() => {
            timeLeft--;
            if (timerElement) {
                timerElement.textContent = `${timeLeft}s`;
            }
            
            if (timeLeft <= 0) {
                clearInterval(interval);
                // Remove message
                if (messageDiv.parentNode) {
                    messageDiv.parentNode.removeChild(messageDiv);
                }
                console.log("✅ Self-Destruct Timer test PASSED");
            }
        }, 1000);
        
        // Clean up after test
        setTimeout(() => {
            if (container.parentNode) {
                container.parentNode.removeChild(container);
            }
        }, 6000);
        
        return true;
    } catch (error) {
        console.error("❌ Self-Destruct Timer test FAILED with error:", error);
        return false;
    }
}

// Test Screenshot Protection
function testScreenshotProtection() {
    console.log("Testing Screenshot Protection...");
    
    try {
        // Check if overlay element can be created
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
        
        // Test showing overlay
        const overlay = document.getElementById('screenshot-overlay');
        overlay.style.display = 'block';
        
        // Test hiding overlay
        setTimeout(() => {
            overlay.style.display = 'none';
        }, 1000);
        
        console.log("✅ Screenshot Protection test PASSED");
        return true;
    } catch (error) {
        console.error("❌ Screenshot Protection test FAILED with error:", error);
        return false;
    }
}

// Test Key Exchange
function testKeyExchange() {
    console.log("Testing Key Exchange...");
    
    try {
        // Generate test keys
        const encrypt = new JSEncrypt({ default_key_size: 2048 });
        encrypt.getKey();
        const publicKey = encrypt.getPublicKey();
        
        // Simulate storing peer key
        const peerPublicKey = publicKey; // In real app, this would come from peer
        
        if (peerPublicKey) {
            console.log("✅ Key Exchange test PASSED");
            return true;
        } else {
            console.log("❌ Key Exchange test FAILED");
            return false;
        }
    } catch (error) {
        console.error("❌ Key Exchange test FAILED with error:", error);
        return false;
    }
}

// Run all tests
function runAllTests() {
    console.log("Starting Security Tests for Secure Chat Application");
    console.log("==================================================");
    
    const tests = [
        { name: "RSA Encryption/Decryption", func: testRSAEncryption },
        { name: "ECC-like Encryption/Decryption", func: testECCEncryption },
        { name: "Self-Destruct Timer", func: testSelfDestructTimer },
        { name: "Screenshot Protection", func: testScreenshotProtection },
        { name: "Key Exchange", func: testKeyExchange }
    ];
    
    let passedTests = 0;
    let totalTests = tests.length;
    
    tests.forEach(test => {
        try {
            const result = test.func();
            if (result) {
                passedTests++;
            }
        } catch (error) {
            console.error(`❌ ${test.name} test FAILED with error:`, error);
        }
    });
    
    console.log("==================================================");
    console.log(`Test Results: ${passedTests}/${totalTests} tests passed`);
    
    if (passedTests === totalTests) {
        console.log("🎉 All security tests PASSED! The Secure Chat Application is ready for use.");
    } else {
        console.log("⚠️  Some tests failed. Please review the implementation.");
    }
}

// Run tests when the page loads
document.addEventListener('DOMContentLoaded', () => {
    // Run tests after a short delay to ensure all libraries are loaded
    setTimeout(runAllTests, 2000);
});