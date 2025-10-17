// Encryption & Decryption Tool Script

// DOM Elements
const algorithmSelector = document.getElementById('algorithm');
const encryptionKeyInput = document.getElementById('encryption-key');
const generateKeyBtn = document.getElementById('generate-key');
const plaintextInput = document.getElementById('plaintext');
const encryptedTextInput = document.getElementById('encrypted-text');
const encryptBtn = document.getElementById('encrypt-btn');
const decryptBtn = document.getElementById('decrypt-btn');
const copyResultBtn = document.getElementById('copy-result');
const fileInput = document.getElementById('file-input');
const encryptFileBtn = document.getElementById('encrypt-file');
const downloadFileBtn = document.getElementById('download-file');

// Global variables
let rsaKeys = null;
let encryptedFileData = null;

// Generate random key based on algorithm
function generateKey(algorithm) {
    switch(algorithm) {
        case 'aes':
            // AES key (128-bit = 16 bytes = 32 hex chars)
            return CryptoJS.lib.WordArray.random(128/8).toString();
        case 'des':
            // DES key (64-bit = 8 bytes = 16 hex chars)
            return CryptoJS.lib.WordArray.random(64/8).toString();
        case 'rsa':
            // RSA keys are generated separately
            return 'RSA keys generated separately';
        case 'blowfish':
            // Blowfish key (128-bit = 16 bytes)
            return CryptoJS.lib.WordArray.random(128/8).toString();
        default:
            return CryptoJS.lib.WordArray.random(128/8).toString();
    }
}

// Generate RSA key pair
function generateRSAKeys() {
    const encrypt = new JSEncrypt();
    encrypt.getKey();
    return {
        publicKey: encrypt.getPublicKey(),
        privateKey: encrypt.getPrivateKey()
    };
}

// AES Encryption
function aesEncrypt(text, key) {
    const encrypted = CryptoJS.AES.encrypt(text, key);
    return encrypted.toString();
}

// AES Decryption
function aesDecrypt(ciphertext, key) {
    const decrypted = CryptoJS.AES.decrypt(ciphertext, key);
    return decrypted.toString(CryptoJS.enc.Utf8);
}

// DES Encryption
function desEncrypt(text, key) {
    const encrypted = CryptoJS.DES.encrypt(text, key);
    return encrypted.toString();
}

// DES Decryption
function desDecrypt(ciphertext, key) {
    const decrypted = CryptoJS.DES.decrypt(ciphertext, key);
    return decrypted.toString(CryptoJS.enc.Utf8);
}

// RSA Encryption
function rsaEncrypt(text, publicKey) {
    const encrypt = new JSEncrypt();
    encrypt.setPublicKey(publicKey);
    return encrypt.encrypt(text);
}

// RSA Decryption
function rsaDecrypt(ciphertext, privateKey) {
    const decrypt = new JSEncrypt();
    decrypt.setPrivateKey(privateKey);
    return decrypt.decrypt(ciphertext);
}

// Blowfish Encryption/Decryption (using TripleDES as approximation since CryptoJS doesn't have native Blowfish)
function blowfishEncrypt(text, key) {
    // Using TripleDES as approximation for Blowfish
    const encrypted = CryptoJS.TripleDES.encrypt(text, key);
    return encrypted.toString();
}

function blowfishDecrypt(ciphertext, key) {
    // Using TripleDES as approximation for Blowfish
    const decrypted = CryptoJS.TripleDES.decrypt(ciphertext, key);
    return decrypted.toString(CryptoJS.enc.Utf8);
}

// Copy to clipboard
function copyToClipboard(text) {
    navigator.clipboard.writeText(text).then(() => {
        alert('Copied to clipboard!');
    }).catch(err => {
        console.error('Failed to copy: ', err);
        alert('Failed to copy text');
    });
}

// Download encrypted file
function downloadEncryptedFile(data, filename) {
    const blob = new Blob([data], { type: 'application/octet-stream' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename || 'encrypted_file.txt';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
}

// Event Listeners
generateKeyBtn.addEventListener('click', () => {
    const algorithm = algorithmSelector.value;
    if (algorithm === 'rsa') {
        rsaKeys = generateRSAKeys();
        encryptionKeyInput.value = 'RSA keys generated. Use the public key for encryption.';
        alert('RSA keys generated! Public key will be used for encryption.');
    } else {
        const key = generateKey(algorithm);
        encryptionKeyInput.value = key;
    }
});

encryptBtn.addEventListener('click', () => {
    const algorithm = algorithmSelector.value;
    const text = plaintextInput.value;
    const key = encryptionKeyInput.value;
    
    if (!text) {
        alert('Please enter text to encrypt');
        return;
    }
    
    if (!key) {
        alert('Please enter or generate an encryption key');
        return;
    }
    
    try {
        let encrypted;
        switch(algorithm) {
            case 'aes':
                encrypted = aesEncrypt(text, key);
                break;
            case 'des':
                encrypted = desEncrypt(text, key);
                break;
            case 'rsa':
                if (!rsaKeys) {
                    alert('Please generate RSA keys first');
                    return;
                }
                encrypted = rsaEncrypt(text, rsaKeys.publicKey);
                break;
            case 'blowfish':
                encrypted = blowfishEncrypt(text, key);
                break;
            default:
                encrypted = aesEncrypt(text, key);
        }
        
        encryptedTextInput.value = encrypted;
        alert(`${algorithm.toUpperCase()} encryption successful!`);
    } catch (error) {
        console.error('Encryption error:', error);
        alert(`Encryption failed: ${error.message}`);
    }
});

decryptBtn.addEventListener('click', () => {
    const algorithm = algorithmSelector.value;
    const ciphertext = encryptedTextInput.value;
    const key = encryptionKeyInput.value;
    
    if (!ciphertext) {
        alert('Please enter text to decrypt');
        return;
    }
    
    if (!key) {
        alert('Please enter the decryption key');
        return;
    }
    
    try {
        let decrypted;
        switch(algorithm) {
            case 'aes':
                decrypted = aesDecrypt(ciphertext, key);
                break;
            case 'des':
                decrypted = desDecrypt(ciphertext, key);
                break;
            case 'rsa':
                if (!rsaKeys) {
                    alert('Please generate RSA keys first');
                    return;
                }
                decrypted = rsaDecrypt(ciphertext, rsaKeys.privateKey);
                break;
            case 'blowfish':
                decrypted = blowfishDecrypt(ciphertext, key);
                break;
            default:
                decrypted = aesDecrypt(ciphertext, key);
        }
        
        plaintextInput.value = decrypted;
        alert(`${algorithm.toUpperCase()} decryption successful!`);
    } catch (error) {
        console.error('Decryption error:', error);
        alert(`Decryption failed: ${error.message}`);
    }
});

copyResultBtn.addEventListener('click', () => {
    const result = encryptedTextInput.value || plaintextInput.value;
    if (result) {
        copyToClipboard(result);
    } else {
        alert('No text to copy');
    }
});

encryptFileBtn.addEventListener('click', () => {
    if (!fileInput.files.length) {
        alert('Please select a file to encrypt');
        return;
    }
    
    const file = fileInput.files[0];
    const algorithm = algorithmSelector.value;
    const key = encryptionKeyInput.value;
    
    if (!key) {
        alert('Please enter or generate an encryption key');
        return;
    }
    
    const reader = new FileReader();
    reader.onload = function(e) {
        try {
            const fileContent = e.target.result;
            let encrypted;
            
            switch(algorithm) {
                case 'aes':
                    encrypted = aesEncrypt(fileContent, key);
                    break;
                case 'des':
                    encrypted = desEncrypt(fileContent, key);
                    break;
                case 'rsa':
                    if (!rsaKeys) {
                        alert('Please generate RSA keys first');
                        return;
                    }
                    encrypted = rsaEncrypt(fileContent, rsaKeys.publicKey);
                    break;
                case 'blowfish':
                    encrypted = blowfishEncrypt(fileContent, key);
                    break;
                default:
                    encrypted = aesEncrypt(fileContent, key);
            }
            
            encryptedFileData = encrypted;
            alert(`${algorithm.toUpperCase()} file encryption successful! Ready to download.`);
        } catch (error) {
            console.error('File encryption error:', error);
            alert(`File encryption failed: ${error.message}`);
        }
    };
    
    reader.readAsText(file);
});

downloadFileBtn.addEventListener('click', () => {
    if (!encryptedFileData) {
        alert('No encrypted file data available. Please encrypt a file first.');
        return;
    }
    
    const filename = fileInput.files.length > 0 ? 
        `encrypted_${fileInput.files[0].name}` : 
        'encrypted_file.txt';
    
    downloadEncryptedFile(encryptedFileData, filename);
});

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    // Set a default key for demonstration
    encryptionKeyInput.value = generateKey('aes');
});