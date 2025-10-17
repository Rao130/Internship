# Ransomware Simulator - User Guide

This guide provides detailed instructions for using the Ransomware Simulator in controlled lab environments for educational purposes.

## ⚠️ CRITICAL SAFETY INSTRUCTIONS

### Before Using This Tool

1. **Authorized Use Only**
   - Only use with explicit written authorization
   - Ensure you have permission to run security simulations
   - Document all usage for compliance purposes

2. **Environment Requirements**
   - Use only in isolated lab environments
   - Ensure complete network isolation
   - Verify no production systems are accessible
   - Confirm proper virtual machine snapshots

3. **Legal Compliance**
   - Review local laws and regulations
   - Ensure compliance with organizational policies
   - Obtain necessary approvals before use

## Getting Started

### System Requirements

- Modern web browser (Chrome, Firefox, Safari, or Edge)
- No additional software installation required
- Minimum 4GB RAM recommended
- Stable internet connection for initial setup

### Installation Process

1. Download or clone the ransomeware repository
2. Extract files to your lab environment
3. Verify the warning banner is visible
4. Open `index.html` in your browser

### First Time Setup

1. Review all safety warnings
2. Confirm you're in a controlled environment
3. Take a snapshot of your VM (if applicable)
4. Open the simulator interface

## Understanding the Interface

### Dashboard Components

#### Status Bar
- **Simulator Status**: Shows if the simulator is active
- **Infection Status**: Indicates active infection process
- **Files Encrypted**: Counter of simulated encrypted files

#### Control Panel
- **Start Simulation**: Begins the ransomware simulation
- **Stop Simulation**: Halts the current simulation
- **Reset Simulation**: Returns to initial state

#### File System Panel
- Visual representation of target files
- Shows encryption status in real-time
- Displays various file types

#### Ransom Note Panel
- Displays generated ransom note
- Shows payment instructions
- Provides transaction details

#### Education Panel
- Detection strategies
- Backup recommendations
- Best practices

## Running Simulations

### Starting a Simulation

1. Click the "Start Simulation" button
2. Observe the status indicators change to active
3. Watch the infection process begin after a short delay
4. Monitor files as they become "encrypted"

### Monitoring the Infection

1. Watch the file system panel for changes
2. Observe the encryption counter increment
3. Note the ransom note generation
4. Review the educational information during the process

### Stopping a Simulation

1. Click the "Stop Simulation" button at any time
2. Observe the status indicators return to inactive
3. Note that the current state is preserved
4. Files remain in their current encrypted/unencrypted state

### Resetting a Simulation

1. Click the "Reset Simulation" button
2. All files return to unencrypted state
3. Ransom note is cleared
4. Counters reset to zero
5. Interface returns to initial state

## Educational Components

### Detection Strategies

The simulator demonstrates behaviors that security tools should detect:

1. **File System Activity**
   - Rapid file modifications
   - Unusual access patterns
   - Batch processing of multiple file types

2. **Process Behavior**
   - High CPU/memory consumption
   - Unusual parent-child process relationships
   - Suspicious command-line arguments

3. **Network Activity**
   - Communication with command and control servers
   - Upload of sensitive data
   - Download of additional payloads

### Backup Strategies

The simulator highlights the importance of proper backup procedures:

1. **Regular Backups**
   - Automated scheduling
   - Consistent intervals
   - Comprehensive coverage

2. **Versioned Backups**
   - Point-in-time recovery
   - Multiple restore points
   - Change tracking

3. **Isolated Backups**
   - Air-gapped storage
   - Write-once media
   - Physical separation

### Incident Response

The simulator can be used to practice response procedures:

1. **Identification**
   - Recognizing infection signs
   - Confirming the attack
   - Assessing scope

2. **Containment**
   - Isolating affected systems
   - Preventing lateral movement
   - Stopping further encryption

3. **Eradication**
   - Removing malicious components
   - Closing attack vectors
   - Verifying system integrity

4. **Recovery**
   - Restoring from clean backups
   - Validating restored data
   - Monitoring for reinfection

## Advanced Usage

### Customization Options

While the current version has fixed parameters, future versions could include:

1. **Infection Speed Control**
   - Adjustable encryption rates
   - Variable file targeting
   - Custom attack patterns

2. **Detection Evasion**
   - Anti-analysis techniques
   - Stealth modes
   - Process hollowing simulation

3. **Network Simulation**
   - C2 communication
   - Data exfiltration
   - Lateral movement

### Integration with Security Tools

The simulator can be used to test security solutions:

1. **Endpoint Detection and Response (EDR)**
   - Behavior monitoring
   - Threat detection
   - Automated response

2. **Security Information and Event Management (SIEM)**
   - Log correlation
   - Alert generation
   - Incident investigation

3. **Backup and Recovery Solutions**
   - Restore testing
   - Ransomware protection
   - Data integrity verification

## Troubleshooting

### Common Issues

#### Simulator Won't Start
1. Verify you're using a modern browser
2. Check that JavaScript is enabled
3. Ensure no browser extensions are blocking execution
4. Try refreshing the page

#### Files Not Encrypting
1. Confirm the simulation is active
2. Check that the infection process has started
3. Verify the file system panel is visible
4. Ensure sufficient time has passed

#### Interface Not Responding
1. Close other browser tabs to free resources
2. Refresh the page
3. Clear browser cache and cookies
4. Try a different browser

### Performance Optimization

1. **Resource Management**
   - Close unnecessary applications
   - Allocate sufficient VM resources
   - Monitor system performance

2. **Browser Optimization**
   - Disable unnecessary extensions
   - Clear browser cache regularly
   - Use private/incognito mode

## Best Practices

### For Instructors

1. **Preparation**
   - Test the simulator before class
   - Prepare discussion questions
   - Have backup plans ready

2. **Delivery**
   - Explain safety requirements clearly
   - Demonstrate proper usage
   - Encourage questions and discussion

3. **Follow-up**
   - Provide additional resources
   - Assign related exercises
   - Evaluate learning outcomes

### For Students

1. **Active Learning**
   - Observe carefully during demonstrations
   - Ask questions about unclear concepts
   - Take notes on key points

2. **Hands-on Practice**
   - Try different simulation scenarios
   - Experiment with controls
   - Practice incident response procedures

3. **Knowledge Application**
   - Connect simulation to real-world examples
   - Discuss prevention strategies
   - Share observations with peers

## Security Considerations

### During Use

1. **Access Control**
   - Limit access to authorized personnel only
   - Monitor usage during sessions
   - Log all activities

2. **Network Isolation**
   - Verify complete network separation
   - Block all unnecessary connections
   - Monitor for unexpected traffic

3. **Data Protection**
   - Use only test data
   - Avoid sensitive information
   - Implement proper data handling

### After Use

1. **Environment Cleanup**
   - Close all browser windows
   - Clear browser data
   - Shut down virtual machines

2. **Documentation**
   - Record usage details
   - Document any issues encountered
   - Update training materials as needed

3. **Review**
   - Assess learning outcomes
   - Gather feedback from participants
   - Plan for future sessions

## Technical Support

For issues with the simulator, please:
1. Verify you're following all safety instructions
2. Check that you're using a supported browser
3. Review this user guide for troubleshooting steps
4. Contact your instructor or system administrator

## Version Information

Current Version: 1.0
Release Date: 2025
Last Updated: October 2025

## Feedback and Suggestions

We welcome feedback to improve this educational tool:
- Report bugs or issues
- Suggest new features
- Share teaching experiences
- Recommend improvements

Contact: security-education@simulator.local

---

Remember: This tool is for educational purposes only. Always use in controlled environments with proper authorization.