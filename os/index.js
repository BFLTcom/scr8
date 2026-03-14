const os = require('os');

/**
 * Function that displays basic OS information
 * (platform, free memory, home directory, hostname, network interfaces)
 */
function getOSInfo() {
    const info = {
        platform: os.platform(),
        freeMemory: os.freemem(),
        totalMemory: os.totalmem(),
        homeDir: os.homedir(),
        hostname: os.hostname(),
        networkInterfaces: os.networkInterfaces()
    };

    console.log('=== OS Information ===');
    console.log(`Platform: ${info.platform}`);
    console.log(`Free Memory: ${info.freeMemory} bytes (${(info.freeMemory / (1024 * 1024 * 1024)).toFixed(2)} GB)`);
    console.log(`Total Memory: ${info.totalMemory} bytes (${(info.totalMemory / (1024 * 1024 * 1024)).toFixed(2)} GB)`);
    console.log(`Home Directory: ${info.homeDir}`);
    console.log(`Hostname: ${info.hostname}`);
    console.log('Network Interfaces:', info.networkInterfaces);
    
    return info;
}

/**
 * Function that checks if free memory is greater than 4GB
 * @returns {boolean} - true if free memory > 4GB
 */
function checkFreeMemory() {
    const freeMemoryGB = os.freemem() / (1024 * 1024 * 1024);
    const result = freeMemoryGB > 4;
    console.log(`Free memory check (> 4GB): ${result} (Current: ${freeMemoryGB.toFixed(2)} GB)`);
    return result;
}

/**
 * Function that displays OS info only if access mode allows it
 * @param {string} requiredMode - The mode required to view OS info (e.g., 'admin', 'user')
 */
function getOSInfoIfAllowed(requiredMode) {
    const currentMode = process.env.MODE || 'user';
    
    if (currentMode === requiredMode || currentMode === 'admin') {
        getOSInfo();
    } else {
        console.log(`Access denied. Current mode: ${currentMode}, Required: ${requiredMode}`);
    }
}

module.exports = {
    getOSInfo,
    checkFreeMemory,
    getOSInfoIfAllowed
};
