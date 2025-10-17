// Anomaly-Based Intrusion Detection System JavaScript

document.addEventListener('DOMContentLoaded', function() {
    // DOM Elements
    const startNetworkMonitorBtn = document.getElementById('startNetworkMonitor');
    const startFileMonitorBtn = document.getElementById('startFileMonitor');
    const stopMonitorBtn = document.getElementById('stopMonitor');
    const monitoringStatus = document.getElementById('monitoringStatus');
    const monitoringType = document.getElementById('monitoringType');
    const alertCount = document.getElementById('alertCount');
    const networkLog = document.getElementById('networkLog');
    const fileLog = document.getElementById('fileLog');
    const alertsContainer = document.getElementById('alertsContainer');

    // State variables
    let isMonitoring = false;
    let monitoringMode = null;
    let alertCounter = 0;
    let networkActivityInterval = null;
    let fileActivityInterval = null;

    // Event listeners
    startNetworkMonitorBtn.addEventListener('click', startNetworkMonitoring);
    startFileMonitorBtn.addEventListener('click', startFileSystemMonitoring);
    stopMonitorBtn.addEventListener('click', stopMonitoring);

    // Start network monitoring
    function startNetworkMonitoring() {
        if (isMonitoring) return;
        
        isMonitoring = true;
        monitoringMode = 'network';
        updateUIState();
        
        // Simulate network activity monitoring
        networkActivityInterval = setInterval(generateNetworkActivity, 2000);
        
        // Add initial log entry
        addNetworkLogEntry('Network monitoring started', 'info');
    }

    // Start file system monitoring
    function startFileSystemMonitoring() {
        if (isMonitoring) return;
        
        isMonitoring = true;
        monitoringMode = 'filesystem';
        updateUIState();
        
        // Simulate file system activity monitoring
        fileActivityInterval = setInterval(generateFileActivity, 3000);
        
        // Add initial log entry
        addFileLogEntry('File system monitoring started', 'info');
    }

    // Stop monitoring
    function stopMonitoring() {
        isMonitoring = false;
        monitoringMode = null;
        updateUIState();
        
        // Clear intervals
        if (networkActivityInterval) {
            clearInterval(networkActivityInterval);
            networkActivityInterval = null;
        }
        
        if (fileActivityInterval) {
            clearInterval(fileActivityInterval);
            fileActivityInterval = null;
        }
        
        // Add log entries
        if (monitoringMode === 'network') {
            addNetworkLogEntry('Network monitoring stopped', 'info');
        } else if (monitoringMode === 'filesystem') {
            addFileLogEntry('File system monitoring stopped', 'info');
        }
    }

    // Update UI state based on monitoring status
    function updateUIState() {
        // Update buttons
        startNetworkMonitorBtn.disabled = isMonitoring;
        startFileMonitorBtn.disabled = isMonitoring;
        stopMonitorBtn.disabled = !isMonitoring;
        
        // Update status indicators
        monitoringStatus.className = 'status-indicator ' + (isMonitoring ? 'active' : '');
        monitoringType.textContent = isMonitoring ? 
            (monitoringMode === 'network' ? 'Network' : 'File System') : 'None';
    }

    // Generate simulated network activity
    function generateNetworkActivity() {
        // Possible activities
        const activities = [
            'Incoming connection from 192.168.1.100:443',
            'Outgoing connection to external server 203.0.113.5:80',
            'DNS query for example.com',
            'File download initiated (1.2MB)',
            'SSL handshake completed',
            'HTTP GET request to api.example.com',
            'UDP packet received from 8.8.8.8:53'
        ];
        
        // Possible anomalies
        const anomalies = [
            'Multiple failed login attempts from 10.0.0.5',
            'Unusual data transfer volume detected',
            'Suspicious port scanning activity',
            'Unauthorized access attempt blocked',
            'Malware signature detected in network traffic',
            'DDoS attack pattern identified',
            'Brute force attack detected'
        ];
        
        // Randomly select activity or anomaly
        const isAnomaly = Math.random() < 0.2; // 20% chance of anomaly
        const messages = isAnomaly ? anomalies : activities;
        const message = messages[Math.floor(Math.random() * messages.length)];
        const type = isAnomaly ? 'anomaly' : 'normal';
        
        // Add to log
        addNetworkLogEntry(message, type);
        
        // If anomaly, generate alert
        if (isAnomaly) {
            generateAlert('Network', message);
        }
    }

    // Generate simulated file system activity
    function generateFileActivity() {
        // Possible activities
        const activities = [
            'File accessed: C:\\Users\\Documents\\report.pdf',
            'File created: C:\\Temp\\temp_data.txt',
            'File modified: C:\\Program Files\\app\\config.ini',
            'Directory scanned: C:\\Windows\\System32',
            'File permissions changed: C:\\important\\data.db',
            'Backup file created: D:\\Backup\\system_backup.zip',
            'Log file updated: C:\\Logs\\application.log'
        ];
        
        // Possible anomalies
        const anomalies = [
            'Unauthorized access to system files detected',
            'Suspicious file encryption activity',
            'Ransomware pattern identified',
            'Mass file deletion detected',
            'Hidden file creation in system directory',
            'Executable file created in temp directory',
            'Registry modification attempt detected'
        ];
        
        // Randomly select activity or anomaly
        const isAnomaly = Math.random() < 0.15; // 15% chance of anomaly
        const messages = isAnomaly ? anomalies : activities;
        const message = messages[Math.floor(Math.random() * messages.length)];
        const type = isAnomaly ? 'anomaly' : 'normal';
        
        // Add to log
        addFileLogEntry(message, type);
        
        // If anomaly, generate alert
        if (isAnomaly) {
            generateAlert('File System', message);
        }
    }

    // Add entry to network log
    function addNetworkLogEntry(message, type) {
        // Remove placeholder if present
        if (networkLog.querySelector('.log-placeholder')) {
            networkLog.innerHTML = '';
        }
        
        // Create log entry
        const entry = document.createElement('div');
        entry.className = `log-entry ${type}`;
        entry.innerHTML = `
            <span class="timestamp">${new Date().toLocaleTimeString()}</span>
            <span class="message">${message}</span>
        `;
        
        // Add to top of log
        networkLog.insertBefore(entry, networkLog.firstChild);
        
        // Limit log size
        if (networkLog.children.length > 50) {
            networkLog.removeChild(networkLog.lastChild);
        }
    }

    // Add entry to file system log
    function addFileLogEntry(message, type) {
        // Remove placeholder if present
        if (fileLog.querySelector('.log-placeholder')) {
            fileLog.innerHTML = '';
        }
        
        // Create log entry
        const entry = document.createElement('div');
        entry.className = `log-entry ${type}`;
        entry.innerHTML = `
            <span class="timestamp">${new Date().toLocaleTimeString()}</span>
            <span class="message">${message}</span>
        `;
        
        // Add to top of log
        fileLog.insertBefore(entry, fileLog.firstChild);
        
        // Limit log size
        if (fileLog.children.length > 50) {
            fileLog.removeChild(fileLog.lastChild);
        }
    }

    // Generate security alert
    function generateAlert(source, message) {
        alertCounter++;
        alertCount.textContent = alertCounter;
        
        // Remove placeholder if present
        if (alertsContainer.querySelector('.alert-placeholder')) {
            alertsContainer.innerHTML = '';
        }
        
        // Create alert element
        const alert = document.createElement('div');
        alert.className = 'alert-item';
        alert.innerHTML = `
            <div class="alert-header">
                <span class="alert-type">SECURITY ALERT</span>
                <span class="alert-time">${new Date().toLocaleTimeString()}</span>
            </div>
            <div class="alert-source">${source}</div>
            <div class="alert-message">${message}</div>
            <div class="alert-actions">
                <button class="acknowledge-btn">Acknowledge</button>
                <button class="investigate-btn">Investigate</button>
            </div>
        `;
        
        // Add event listeners to buttons
        const ackBtn = alert.querySelector('.acknowledge-btn');
        const invBtn = alert.querySelector('.investigate-btn');
        
        ackBtn.addEventListener('click', function() {
            alert.classList.add('acknowledged');
            ackBtn.disabled = true;
            ackBtn.textContent = 'Acknowledged';
        });
        
        invBtn.addEventListener('click', function() {
            alert.classList.add('investigating');
            invBtn.disabled = true;
            invBtn.textContent = 'Investigating...';
        });
        
        // Add to top of alerts
        alertsContainer.insertBefore(alert, alertsContainer.firstChild);
        
        // Limit alerts display
        if (alertsContainer.children.length > 20) {
            alertsContainer.removeChild(alertsContainer.lastChild);
        }
        
        // Flash alert count
        alertCount.classList.add('flash');
        setTimeout(() => {
            alertCount.classList.remove('flash');
        }, 1000);
    }
});