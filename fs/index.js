const fs = require('fs');
const path = require('path');

// ============================================
// SYNCHRONOUS FUNCTIONS
// ============================================

/**
 * Synchronous function to write data to a file
 * @param {string} filePath - Path to the file
 * @param {string} data - Data to write
 */
function writeFileSync(filePath, data) {
    fs.writeFileSync(filePath, data, 'utf8');
    console.log(`[Sync] Written to file: ${filePath}`);
}

/**
 * Synchronous function to read data from a file
 * @param {string} filePath - Path to the file
 * @returns {string} - File content
 */
function readFileSync(filePath) {
    const data = fs.readFileSync(filePath, 'utf8');
    console.log(`[Sync] Read from file: ${filePath}`);
    return data;
}

/**
 * Synchronous function to update (overwrite) file content
 * @param {string} filePath - Path to the file
 * @param {string} newData - New data to write
 */
function updateFileSync(filePath, newData) {
    fs.writeFileSync(filePath, newData, 'utf8');
    console.log(`[Sync] Updated file: ${filePath}`);
}

/**
 * Synchronous function to delete all content from a file
 * @param {string} filePath - Path to the file
 */
function deleteFileContentSync(filePath) {
    fs.writeFileSync(filePath, '', 'utf8');
    console.log(`[Sync] Deleted content from file: ${filePath}`);
}

/**
 * Synchronous function to remove all "noise" from file
 * (removes all digits, converts uppercase to lowercase)
 * @param {string} filePath - Path to the file
 */
function cleanFileSync(filePath) {
    let content = fs.readFileSync(filePath, 'utf8');
    // Remove all digits and convert uppercase to lowercase
    const cleaned = content.replace(/[0-9]/g, '').toLowerCase();
    fs.writeFileSync(filePath, cleaned, 'utf8');
    console.log(`[Sync] Cleaned file: ${filePath}`);
}

/**
 * Synchronous function to copy a file to another location
 * @param {string} sourcePath - Source file path
 * @param {string} destPath - Destination file path
 */
function copyFileSync(sourcePath, destPath) {
    fs.copyFileSync(sourcePath, destPath);
    console.log(`[Sync] Copied file from ${sourcePath} to ${destPath}`);
}

/**
 * Synchronous function to create a directory
 * @param {string} dirPath - Path to the directory
 */
function createDirSync(dirPath) {
    fs.mkdirSync(dirPath, { recursive: true });
    console.log(`[Sync] Created directory: ${dirPath}`);
}

/**
 * Synchronous function to delete a directory
 * @param {string} dirPath - Path to the directory
 */
function deleteDirSync(dirPath) {
    fs.rmdirSync(dirPath, { recursive: true });
    console.log(`[Sync] Deleted directory: ${dirPath}`);
}

/**
 * Synchronous function to get all file paths in the project
 * (excluding node_modules, .git, and other service files)
 * @param {string} rootPath - Root directory path
 * @returns {Array} - Array of file paths
 */
function getAllFilesSync(rootPath = '.') {
    const serviceDirs = ['node_modules', '.git', '.env', 'dist', 'build'];
    const serviceFiles = ['.gitignore', 'package-lock.json'];
    const allowedExtensions = ['.txt', '.json', '.rtf', '.js', '.env'];
    
    const files = [];
    
    function walkDir(dir) {
        const items = fs.readdirSync(dir);
        
        for (const item of items) {
            const fullPath = path.join(dir, item);
            const stat = fs.statSync(fullPath);
            
            if (stat.isDirectory()) {
                if (!serviceDirs.includes(item) && !item.startsWith('.')) {
                    walkDir(fullPath);
                }
            } else if (stat.isFile()) {
                const ext = path.extname(item);
                if (allowedExtensions.includes(ext) || !serviceFiles.includes(item)) {
                    files.push(fullPath);
                }
            }
        }
    }
    
    walkDir(rootPath);
    console.log(`[Sync] Found ${files.length} files in project`);
    return files;
}

/**
 * Synchronous function to delete all files and folders in the project
 * (excluding node_modules, .git, and other service files)
 * @param {string} rootPath - Root directory path
 */
function cleanProjectSync(rootPath = '.') {
    const serviceDirs = ['node_modules', '.git'];
    const serviceFiles = ['.gitignore', 'package.json', 'package-lock.json', '.env', '.env.production', '.env.development', '.env.domain'];
    
    function walkDir(dir) {
        if (!fs.existsSync(dir)) return;
        
        const items = fs.readdirSync(dir);
        
        for (const item of items) {
            const fullPath = path.join(dir, item);
            const stat = fs.statSync(fullPath);
            
            if (stat.isDirectory()) {
                if (!serviceDirs.includes(item) && !item.startsWith('.')) {
                    walkDir(fullPath);
                    fs.rmdirSync(fullPath);
                    console.log(`[Sync] Deleted directory: ${fullPath}`);
                }
            } else if (stat.isFile()) {
                if (!serviceFiles.includes(item) && !item.startsWith('.env')) {
                    fs.unlinkSync(fullPath);
                    console.log(`[Sync] Deleted file: ${fullPath}`);
                }
            }
        }
    }
    
    walkDir(rootPath);
    console.log(`[Sync] Cleaned project (kept service files/directories)`);
}

// ============================================
// ASYNCHRONOUS FUNCTIONS (Promises)
// ============================================

/**
 * Asynchronous function to write data to a file
 * @param {string} filePath - Path to the file
 * @param {string} data - Data to write
 * @returns {Promise}
 */
function writeFile(filePath, data) {
    return new Promise((resolve, reject) => {
        fs.writeFile(filePath, data, 'utf8', (err) => {
            if (err) reject(err);
            else {
                console.log(`[Async] Written to file: ${filePath}`);
                resolve();
            }
        });
    });
}

/**
 * Asynchronous function to read data from a file
 * @param {string} filePath - Path to the file
 * @returns {Promise<string>} - File content
 */
function readFile(filePath) {
    return new Promise((resolve, reject) => {
        fs.readFile(filePath, 'utf8', (err, data) => {
            if (err) reject(err);
            else {
                console.log(`[Async] Read from file: ${filePath}`);
                resolve(data);
            }
        });
    });
}

/**
 * Asynchronous function to update (overwrite) file content
 * @param {string} filePath - Path to the file
 * @param {string} newData - New data to write
 * @returns {Promise}
 */
function updateFile(filePath, newData) {
    return new Promise((resolve, reject) => {
        fs.writeFile(filePath, newData, 'utf8', (err) => {
            if (err) reject(err);
            else {
                console.log(`[Async] Updated file: ${filePath}`);
                resolve();
            }
        });
    });
}

/**
 * Asynchronous function to delete all content from a file
 * @param {string} filePath - Path to the file
 * @returns {Promise}
 */
function deleteFileContent(filePath) {
    return new Promise((resolve, reject) => {
        fs.writeFile(filePath, '', 'utf8', (err) => {
            if (err) reject(err);
            else {
                console.log(`[Async] Deleted content from file: ${filePath}`);
                resolve();
            }
        });
    });
}

/**
 * Asynchronous function to remove all "noise" from file
 * (removes all digits, converts uppercase to lowercase)
 * @param {string} filePath - Path to the file
 * @returns {Promise}
 */
function cleanFile(filePath) {
    return new Promise((resolve, reject) => {
        fs.readFile(filePath, 'utf8', (err, content) => {
            if (err) reject(err);
            else {
                const cleaned = content.replace(/[0-9]/g, '').toLowerCase();
                fs.writeFile(filePath, cleaned, 'utf8', (err) => {
                    if (err) reject(err);
                    else {
                        console.log(`[Async] Cleaned file: ${filePath}`);
                        resolve();
                    }
                });
            }
        });
    });
}

/**
 * Asynchronous function to copy a file to another location
 * @param {string} sourcePath - Source file path
 * @param {string} destPath - Destination file path
 * @returns {Promise}
 */
function copyFile(sourcePath, destPath) {
    return new Promise((resolve, reject) => {
        fs.copyFile(sourcePath, destPath, (err) => {
            if (err) reject(err);
            else {
                console.log(`[Async] Copied file from ${sourcePath} to ${destPath}`);
                resolve();
            }
        });
    });
}

/**
 * Asynchronous function to create a directory
 * @param {string} dirPath - Path to the directory
 * @returns {Promise}
 */
function createDir(dirPath) {
    return new Promise((resolve, reject) => {
        fs.mkdir(dirPath, { recursive: true }, (err) => {
            if (err) reject(err);
            else {
                console.log(`[Async] Created directory: ${dirPath}`);
                resolve();
            }
        });
    });
}

/**
 * Asynchronous function to delete a directory
 * @param {string} dirPath - Path to the directory
 * @returns {Promise}
 */
function deleteDir(dirPath) {
    return new Promise((resolve, reject) => {
        fs.rmdir(dirPath, { recursive: true }, (err) => {
            if (err) reject(err);
            else {
                console.log(`[Async] Deleted directory: ${dirPath}`);
                resolve();
            }
        });
    });
}

/**
 * Asynchronous function to get all file paths in the project
 * @param {string} rootPath - Root directory path
 * @returns {Promise<Array>} - Array of file paths
 */
function getAllFiles(rootPath = '.') {
    return new Promise((resolve, reject) => {
        try {
            const serviceDirs = ['node_modules', '.git', '.env', 'dist', 'build'];
            const serviceFiles = ['.gitignore', 'package-lock.json'];
            const allowedExtensions = ['.txt', '.json', '.rtf', '.js', '.env'];
            
            const files = [];
            
            function walkDir(dir) {
                const items = fs.readdirSync(dir);
                
                for (const item of items) {
                    const fullPath = path.join(dir, item);
                    const stat = fs.statSync(fullPath);
                    
                    if (stat.isDirectory()) {
                        if (!serviceDirs.includes(item) && !item.startsWith('.')) {
                            walkDir(fullPath);
                        }
                    } else if (stat.isFile()) {
                        const ext = path.extname(item);
                        if (allowedExtensions.includes(ext) || !serviceFiles.includes(item)) {
                            files.push(fullPath);
                        }
                    }
                }
            }
            
            walkDir(rootPath);
            console.log(`[Async] Found ${files.length} files in project`);
            resolve(files);
        } catch (err) {
            reject(err);
        }
    });
}

/**
 * Asynchronous function to delete all files and folders in the project
 * @param {string} rootPath - Root directory path
 * @returns {Promise}
 */
function cleanProject(rootPath = '.') {
    return new Promise((resolve, reject) => {
        try {
            const serviceDirs = ['node_modules', '.git'];
            const serviceFiles = ['.gitignore', 'package.json', 'package-lock.json', '.env', '.env.production', '.env.development', '.env.domain'];
            
            function walkDir(dir) {
                if (!fs.existsSync(dir)) return;
                
                const items = fs.readdirSync(dir);
                
                for (const item of items) {
                    const fullPath = path.join(dir, item);
                    const stat = fs.statSync(fullPath);
                    
                    if (stat.isDirectory()) {
                        if (!serviceDirs.includes(item) && !item.startsWith('.')) {
                            walkDir(fullPath);
                            fs.rmdirSync(fullPath);
                            console.log(`[Async] Deleted directory: ${fullPath}`);
                        }
                    } else if (stat.isFile()) {
                        if (!serviceFiles.includes(item) && !item.startsWith('.env')) {
                            fs.unlinkSync(fullPath);
                            console.log(`[Async] Deleted file: ${fullPath}`);
                        }
                    }
                }
            }
            
            walkDir(rootPath);
            console.log(`[Async] Cleaned project (kept service files/directories)`);
            resolve();
        } catch (err) {
            reject(err);
        }
    });
}

module.exports = {
    // Sync versions
    writeFileSync,
    readFileSync,
    updateFileSync,
    deleteFileContentSync,
    cleanFileSync,
    copyFileSync,
    createDirSync,
    deleteDirSync,
    getAllFilesSync,
    cleanProjectSync,
    // Async versions
    writeFile,
    readFile,
    updateFile,
    deleteFileContent,
    cleanFile,
    copyFile,
    createDir,
    deleteDir,
    getAllFiles,
    cleanProject
};
