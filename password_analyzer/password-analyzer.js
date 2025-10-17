// Password Analyzer Tool JavaScript

document.addEventListener('DOMContentLoaded', function() {
    const passwordInput = document.getElementById('passwordInput');
    const analyzeBtn = document.getElementById('analyzeBtn');
    const resultContainer = document.getElementById('resultContainer');
    const strengthBar = document.getElementById('strengthBar');
    const strengthText = document.getElementById('strengthText');
    const entropyValue = document.getElementById('entropyValue');
    const crackTime = document.getElementById('crackTime');
    const suggestionsList = document.getElementById('suggestionsList');
    
    const passwordList = document.getElementById('passwordList');
    const scanBtn = document.getElementById('scanBtn');
    const scanResults = document.getElementById('scanResults');
    const weakPasswordsList = document.getElementById('weakPasswordsList');
    const scanSummary = document.getElementById('scanSummary');

    // Event listeners
    analyzeBtn.addEventListener('click', analyzePassword);
    scanBtn.addEventListener('click', scanPasswords);

    // Analyze single password
    function analyzePassword() {
        const password = passwordInput.value;
        if (!password) {
            alert('Please enter a password to analyze');
            return;
        }

        const analysis = getPasswordAnalysis(password);
        displayAnalysis(analysis);
    }

    // Scan multiple passwords
    function scanPasswords() {
        const passwordsText = passwordList.value;
        if (!passwordsText) {
            alert('Please paste passwords to scan');
            return;
        }

        const passwords = passwordsText.split('\n').filter(p => p.trim() !== '');
        if (passwords.length === 0) {
            alert('No valid passwords found');
            return;
        }

        const results = scanPasswordList(passwords);
        displayScanResults(results);
    }

    // Calculate password entropy
    function calculateEntropy(password) {
        // Character set sizes
        const lowercase = /[a-z]/.test(password) ? 26 : 0;
        const uppercase = /[A-Z]/.test(password) ? 26 : 0;
        const digits = /[0-9]/.test(password) ? 10 : 0;
        const special = /[^a-zA-Z0-9]/.test(password) ? 32 : 0; // Approximation

        const charsetSize = lowercase + uppercase + digits + special;
        
        if (charsetSize === 0 || password.length === 0) {
            return 0;
        }

        // Entropy formula: log2(charsetSize^length) = length * log2(charsetSize)
        return password.length * Math.log2(charsetSize);
    }

    // Estimate crack time based on entropy
    function estimateCrackTime(entropy) {
        // Assume 10 billion guesses per second (modern GPU)
        const guessesPerSecond = 1e10;
        
        // Average time to crack = 2^(entropy-1) / guessesPerSecond
        const secondsToCrack = Math.pow(2, entropy - 1) / guessesPerSecond;
        
        if (secondsToCrack < 1) return 'Instantly';
        if (secondsToCrack < 60) return `${Math.round(secondsToCrack)} seconds`;
        if (secondsToCrack < 3600) return `${Math.round(secondsToCrack / 60)} minutes`;
        if (secondsToCrack < 86400) return `${Math.round(secondsToCrack / 3600)} hours`;
        if (secondsToCrack < 31536000) return `${Math.round(secondsToCrack / 86400)} days`;
        if (secondsToCrack < 31536000000) return `${Math.round(secondsToCrack / 31536000)} years`;
        return 'Centuries';
    }

    // Get password strength level
    function getPasswordStrength(entropy) {
        if (entropy < 28) return { level: 'Very Weak', class: 'very-weak' };
        if (entropy < 36) return { level: 'Weak', class: 'weak' };
        if (entropy < 60) return { level: 'Reasonable', class: 'reasonable' };
        if (entropy < 128) return { level: 'Strong', class: 'strong' };
        return { level: 'Very Strong', class: 'very-strong' };
    }

    // Generate password suggestions
    function generateSuggestions(password) {
        const suggestions = [];
        
        if (password.length < 8) {
            suggestions.push('Make your password at least 8 characters long');
        }
        
        if (!/[a-z]/.test(password)) {
            suggestions.push('Add lowercase letters');
        }
        
        if (!/[A-Z]/.test(password)) {
            suggestions.push('Add uppercase letters');
        }
        
        if (!/[0-9]/.test(password)) {
            suggestions.push('Add numbers');
        }
        
        if (!/[^a-zA-Z0-9]/.test(password)) {
            suggestions.push('Add special characters (!@#$%^&* etc.)');
        }
        
        if (password.length < 12) {
            suggestions.push('Consider making it longer (12+ characters)');
        }
        
        // Check for common patterns
        if (/(.)\1{2,}/.test(password)) {
            suggestions.push('Avoid repeating characters (like aaa)');
        }
        
        if (/123|abc|qwe/.test(password.toLowerCase())) {
            suggestions.push('Avoid common sequences (123, abc, etc.)');
        }
        
        if (suggestions.length === 0) {
            suggestions.push('Your password is strong! Consider using a passphrase for even better security.');
        }
        
        return suggestions;
    }

    // Analyze a single password
    function getPasswordAnalysis(password) {
        const entropy = calculateEntropy(password);
        const strength = getPasswordStrength(entropy);
        const crackTimeEstimate = estimateCrackTime(entropy);
        const suggestions = generateSuggestions(password);
        
        return {
            password: password,
            entropy: entropy,
            strength: strength,
            crackTime: crackTimeEstimate,
            suggestions: suggestions
        };
    }

    // Display analysis results
    function displayAnalysis(analysis) {
        // Update entropy
        entropyValue.textContent = analysis.entropy.toFixed(2);
        
        // Update crack time
        crackTime.textContent = analysis.crackTime;
        
        // Update strength meter
        strengthText.textContent = analysis.strength.level;
        strengthBar.className = 'strength-bar ' + analysis.strength.class;
        
        // Update suggestions
        suggestionsList.innerHTML = '';
        analysis.suggestions.forEach(suggestion => {
            const li = document.createElement('li');
            li.textContent = suggestion;
            suggestionsList.appendChild(li);
        });
        
        // Show results
        resultContainer.style.display = 'block';
    }

    // Scan a list of passwords
    function scanPasswordList(passwords) {
        const results = {
            total: passwords.length,
            weak: 0,
            reasonable: 0,
            strong: 0,
            veryStrong: 0,
            weakPasswords: []
        };
        
        passwords.forEach(password => {
            const analysis = getPasswordAnalysis(password.trim());
            const strengthLevel = analysis.strength.level.toLowerCase().replace(' ', '-');
            
            switch (strengthLevel) {
                case 'very-weak':
                case 'weak':
                    results.weak++;
                    results.weakPasswords.push({
                        password: password,
                        entropy: analysis.entropy,
                        strength: analysis.strength.level
                    });
                    break;
                case 'reasonable':
                    results.reasonable++;
                    break;
                case 'strong':
                    results.strong++;
                    break;
                case 'very-strong':
                    results.veryStrong++;
                    break;
            }
        });
        
        return results;
    }

    // Display scan results
    function displayScanResults(results) {
        // Show weak passwords
        weakPasswordsList.innerHTML = '';
        if (results.weakPasswords.length > 0) {
            const weakHeader = document.createElement('h4');
            weakHeader.textContent = 'Weak Passwords Found:';
            weakPasswordsList.appendChild(weakHeader);
            
            const weakList = document.createElement('ul');
            results.weakPasswords.forEach(item => {
                const li = document.createElement('li');
                li.innerHTML = `<strong>${item.password}</strong> - ${item.strength} (${item.entropy.toFixed(2)} bits)`;
                weakList.appendChild(li);
            });
            weakPasswordsList.appendChild(weakList);
        } else {
            weakPasswordsList.innerHTML = '<p>No weak passwords found. Great job!</p>';
        }
        
        // Show summary
        scanSummary.innerHTML = `
            <h4>Scan Summary:</h4>
            <p>Total Passwords: ${results.total}</p>
            <p>Very Strong: ${results.veryStrong}</p>
            <p>Strong: ${results.strong}</p>
            <p>Reasonable: ${results.reasonable}</p>
            <p>Weak: ${results.weak}</p>
        `;
        
        // Show results section
        scanResults.style.display = 'block';
    }
});