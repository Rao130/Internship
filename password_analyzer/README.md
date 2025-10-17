# Password Analyzer Tool

A comprehensive tool for analyzing password strength using entropy calculations, providing suggestions for stronger alternatives, and scanning saved passwords for weaknesses.

## Features

1. **Password Strength Analysis**
   - Calculates password entropy to determine strength
   - Provides visual strength meter
   - Estimates time to crack password with modern hardware
   - Offers specific suggestions for improvement

2. **Saved Passwords Scanner**
   - Analyze multiple passwords at once
   - Identifies weak passwords in your list
   - Provides summary statistics
   - Highlights specific passwords that need attention

## How It Works

### Entropy Calculation
The tool calculates password entropy using the formula:
```
Entropy = L * log₂(N)
```
Where:
- L = password length
- N = character set size (lowercase, uppercase, digits, special characters)

### Strength Levels
Passwords are categorized as:
- Very Weak (< 28 bits)
- Weak (28-35 bits)
- Reasonable (36-59 bits)
- Strong (60-127 bits)
- Very Strong (≥ 128 bits)

### Crack Time Estimation
Estimates how long it would take to crack a password using a modern GPU (10 billion guesses/second):
- Instantly
- Seconds
- Minutes
- Hours
- Days
- Years
- Centuries

## Usage

1. **Single Password Analysis**
   - Enter a password in the input field
   - Click "Analyze Password"
   - View strength, entropy, crack time, and suggestions

2. **Saved Passwords Scan**
   - Paste your saved passwords (one per line) in the text area
   - Click "Scan Passwords"
   - Review weak passwords and summary statistics

## Security Recommendations

1. Use passwords with at least 12 characters
2. Include uppercase, lowercase, numbers, and special characters
3. Avoid common patterns and dictionary words
4. Use unique passwords for each account
5. Consider using a password manager

## Technical Details

- Built with HTML, CSS, and vanilla JavaScript
- No external dependencies
- Client-side only (no data is sent to any server)
- Responsive design for all devices

## File Structure

```
password_analyzer/
├── index.html          # Main interface
├── password-analyzer.js # Analysis logic
├── styles.css          # Styling
└── README.md           # This file
```

## Browser Compatibility

Works on all modern browsers:
- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+

## Privacy

This tool runs entirely in your browser. No password data is transmitted to any server or stored anywhere. All analysis happens locally on your device.