# Browser Extension Security Analyzer

A browser extension that analyzes and rates the permissions of other browser extensions, detects privacy risks, and identifies data leak potentials.

## Features

1. **Extension Permission Analysis**
   - Analyzes all installed browser extensions
   - Rates each extension based on requested permissions
   - Categorizes extensions by risk level (High, Medium, Low)

2. **Privacy Risk Detection**
   - Identifies extensions with high-risk permissions
   - Flags potential privacy violations
   - Highlights data collection permissions

3. **Data Leak Potential Identification**
   - Detects extensions that can access sensitive data
   - Warns about extensions with broad host permissions
   - Shows extensions that can read clipboard or browsing history

## How It Works

### Permission Risk Classification

Permissions are categorized into three risk levels:

**High Risk Permissions:**
- `<all_urls>` - Access to all websites
- `tabs` - Access browser tab information
- `history` - Read browser history
- `bookmarks` - Access bookmarks
- `clipboardRead` - Read clipboard data
- `geolocation` - Access location data
- `identity` - Access user identity

**Medium Risk Permissions:**
- `storage` - Access local storage
- `notifications` - Display notifications
- `contextMenus` - Modify context menus
- `cookies` - Access cookies
- `management` - Manage other extensions

**Low Risk Permissions:**
- `activeTab` - Access current tab only
- `alarms` - Schedule background tasks
- `idle` - Detect user idle status

### Security Rating System

Each extension receives a risk score (0-100) based on:
- Number of high-risk permissions (weighted heavily)
- Number of medium-risk permissions (moderate weighting)
- Number of low-risk permissions (light weighting)

Extensions are then categorized as:
- **High Risk** (70-100): Requires immediate attention
- **Medium Risk** (40-69): Should be reviewed
- **Low Risk** (0-39): Generally safe

## Installation

1. Download or clone this repository
2. Open your Chromium-based browser (Chrome, Edge, Brave, etc.)
3. Navigate to `chrome://extensions/`
4. Enable "Developer mode" (toggle in top right)
5. Click "Load unpacked"
6. Select the browser_extension folder

## Usage

1. Click the extension icon in your browser toolbar
2. Click "Analyze Installed Extensions"
3. Review the security rating and risk summary
4. Examine individual extensions in the detailed analysis
5. Remove or disable high-risk extensions as needed

## Privacy & Security

This extension:
- Runs entirely locally in your browser
- Does not collect or transmit any data
- Only analyzes publicly available extension information
- Cannot modify or remove other extensions

## Technical Details

- Built with Manifest V3
- Uses Chrome Extension APIs (management, storage)
- Pure HTML, CSS, and vanilla JavaScript
- Responsive design for popup window

## File Structure

```
browser_extension/
├── manifest.json       # Extension manifest
├── popup.html          # Main interface
├── popup.js            # Analysis logic
├── styles.css          # Styling
├── icons/              # Extension icons (to be added)
└── README.md           # This file
```

## Browser Compatibility

Works on Chromium-based browsers:
- Google Chrome 88+
- Microsoft Edge 88+
- Brave Browser 1.20+
- Opera 74+

## Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a pull request

## License

This project is licensed under the MIT License - see the LICENSE file for details.