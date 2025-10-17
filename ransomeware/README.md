# Ransomware Simulator - Educational Tool

A controlled lab environment tool that simulates ransomware behavior to teach detection and backup strategies. This tool is designed for educational purposes only and should only be used in isolated, controlled environments.

## ⚠️ IMPORTANT WARNING

**THIS TOOL IS FOR EDUCATIONAL PURPOSES ONLY**
- Use only in isolated lab environments
- Never run on production systems
- Never run on personal computers
- Always ensure proper network isolation
- Only use with explicit authorization

## Features

1. **Ransomware Behavior Simulation**
   - File encryption simulation
   - Ransom note generation
   - System behavior mimicry

2. **Educational Components**
   - Detection strategy examples
   - Backup strategy guidance
   - Real-time visualization of infection process

3. **Controlled Environment**
   - Safe simulation with no actual file damage
   - Start/stop/reset controls
   - Detailed logging for analysis

## How It Works

### Simulation Process

1. **Initialization**
   - Creates a virtual file system with sample files
   - Establishes baseline system state

2. **Infection Phase**
   - Simulates ransomware executable launch
   - Begins scanning for target files
   - Starts encryption process

3. **Encryption Simulation**
   - Marks files as "encrypted" in the interface
   - Updates file system visualization
   - Maintains encryption counter

4. **Ransom Note Generation**
   - Creates authentic-looking ransom note
   - Displays payment instructions
   - Shows transaction details

### Educational Elements

**Detection Strategies:**
- Monitor for unusual file encryption patterns
- Watch for rapid file modifications across directories
- Detect unauthorized access to file system APIs
- Look for suspicious network connections
- Identify processes with unusual resource consumption

**Backup Strategies:**
- Regular automated backups to separate storage
- Versioned backups to recover from any point
- Offline/air-gapped backups for critical data
- Test backup restoration regularly
- Follow the 3-2-1 backup rule (3 copies, 2 media, 1 offsite)

## Installation

1. Clone or download this repository
2. Ensure you're in a controlled lab environment
3. Open `index.html` in a modern web browser
4. No additional software installation required

## Usage

### Starting the Simulation

1. Open the simulator in your browser
2. Click "Start Simulation"
3. Observe the infection process
4. Monitor file encryption in real-time
5. Review the generated ransom note

### Stopping the Simulation

1. Click "Stop Simulation" at any time
2. The infection process will halt immediately
3. Current state is preserved

### Resetting the Simulation

1. Click "Reset Simulation"
2. All files return to unencrypted state
3. Ransom note is cleared
4. Counters reset to zero

## Technical Details

### Frontend Components

- **HTML5**: Structure and layout
- **CSS3**: Styling with cybersecurity theme and matrix effects
- **Vanilla JavaScript**: Core simulation functionality

### Simulation Architecture

```
Ransomware Simulator
├── UI Controller
│   ├── Status Management
│   ├── User Input Handling
│   └── Visualization Updates
├── Infection Engine
│   ├── File System Simulation
│   ├── Encryption Process
│   └── Ransom Note Generator
└── Educational Module
    ├── Detection Strategies
    └── Backup Guidance
```

### File Types Simulated

- Text documents (.txt)
- Presentations (.pptx)
- Spreadsheets (.xlsx)
- Images (.jpg, .png)
- PDF documents (.pdf)
- Database files (.db)
- Video files (.mp4)
- Source code (.js)
- Archives (.zip)

## Safety Features

1. **No Actual Encryption**
   - Files are only marked as encrypted in the interface
   - No real file modifications occur
   - Safe for educational use

2. **Controlled Execution**
   - Manual start/stop controls
   - Immediate halt capability
   - Reset functionality

3. **Isolated Environment**
   - Browser-based execution
   - No system-level access
   - No network communication

## Educational Applications

### Training Scenarios

1. **Incident Response Training**
   - Recognizing ransomware infection signs
   - Initial response procedures
   - Containment strategies

2. **Detection Training**
   - Identifying abnormal system behavior
   - Using monitoring tools
   - Alert correlation

3. **Recovery Planning**
   - Backup restoration procedures
   - Business continuity planning
   - Post-incident analysis

### Learning Objectives

1. Understand how ransomware operates
2. Recognize infection indicators
3. Implement effective backup strategies
4. Develop incident response procedures
5. Practice recovery techniques

## File Structure

```
ransomeware/
├── index.html          # Main simulator interface
├── simulator.js        # Core simulation functionality
├── styles.css          # Cybersecurity-themed styling
├── README.md           # This file
├── USER_GUIDE.md       # Detailed usage instructions
├── EDUCATION.md        # Educational materials
└── open-simulator.bat  # Launcher script
```

## Browser Compatibility

Works on all modern browsers:
- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+

## Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a pull request

## License

This educational tool is provided for authorized training purposes only. Unauthorized use is prohibited.

## Disclaimer

This tool is provided "as is" for educational purposes only. The creators are not responsible for any misuse or damage caused by this tool. Always ensure proper authorization and isolation before use.