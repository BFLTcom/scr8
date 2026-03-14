// Determine which script is running and load the appropriate .env file
const path = require('path');
const fs = require('fs');

// Get command line arguments
const args = process.argv.slice(2);
const scriptName = args[0] || 'default';

// Determine which .env file to load
let envFile = '.env';
if (scriptName === 'build') {
    envFile = '.env.production';
} else if (scriptName === 'deploy') {
    envFile = '.env.domain';
} else if (scriptName === 'start') {
    envFile = '.env.development';
}

// Load the appropriate .env file
require('dotenv').config({
    path: path.resolve(process.cwd(), envFile)
});

const bcrypt = require('bcrypt');
const osModule = require('./os');
const fsModule = require('./fs');

console.log('=== L8 NodeBase Lab Work ===\n');

// ============================================
// Display current mode
// ============================================
console.log('--- Current Mode ---');
console.log(`Current MODE: ${process.env.MODE || 'not set'}`);
console.log('');

// Display which script is running
if (scriptName === 'build') {
    console.log('Running in PRODUCTION mode (build script)\n');
} else if (scriptName === 'deploy') {
    console.log('Running in DOMAIN mode (deploy script)\n');
} else if (scriptName === 'start') {
    console.log('Running in DEVELOPMENT mode (start script)\n');
} else {
    console.log('Running in DEFAULT mode\n');
}

// ============================================
// 1. Display personal info from .env using process
// ============================================
console.log('--- Personal Info from .env ---');
console.log(`Name: ${process.env.NAME}`);
console.log(`Surname: ${process.env.SURNAME}`);
console.log(`Group: ${process.env.GROUP}`);
console.log(`Number in group: ${process.env.NUMBER}`);
console.log('');

// ============================================
// 2. OS Module Tests
// ============================================
console.log('--- OS Module Tests ---');
osModule.getOSInfo();
console.log('');
osModule.checkFreeMemory();
console.log('');
osModule.getOSInfoIfAllowed('admin');
console.log('');

// ============================================
// 3. File System Module Tests (Sync)
// ============================================
console.log('--- File System Module Tests (Sync) ---');

// Create test directory
fsModule.createDirSync('./test_dir');

// Write to file
fsModule.writeFileSync('./test_dir/test.txt', 'Hello World! This is a test file.\nWith multiple lines.\nAnd numbers 12345.');

// Read from file
const content = fsModule.readFileSync('./test_dir/test.txt');
console.log('Content:', content);

// Update file
fsModule.updateFileSync('./test_dir/test.txt', 'Updated content!');

// Copy file
fsModule.copyFileSync('./test_dir/test.txt', './test_dir/test_copy.txt');

// Clean file (remove digits, lowercase)
fsModule.writeFileSync('./test_dir/noise.txt', 'HELLO123 WORLD456 TEST789');
fsModule.cleanFileSync('./test_dir/noise.txt');
console.log('Cleaned content:', fsModule.readFileSync('./test_dir/noise.txt'));

// Delete file content
fsModule.deleteFileContentSync('./test_dir/test_copy.txt');

// Get all files in project
console.log('Project files:');
const allFiles = fsModule.getAllFilesSync();
console.log(allFiles);

// Delete test directory
fsModule.deleteDirSync('./test_dir');
console.log('');

// ============================================
// 4. File System Module Tests (Async)
// ============================================
console.log('--- File System Module Tests (Async) ---');

async function testAsyncFS() {
    // Create test directory
    await fsModule.createDir('./test_async_dir');
    
    // Write to file
    await fsModule.writeFile('./test_async_dir/async_test.txt', 'Async test content');
    
    // Read from file
    const asyncContent = await fsModule.readFile('./test_async_dir/async_test.txt');
    console.log('Async content:', asyncContent);
    
    // Update file
    await fsModule.updateFile('./test_async_dir/async_test.txt', 'Updated async content');
    
    // Copy file
    await fsModule.copyFile('./test_async_dir/async_test.txt', './test_async_dir/async_copy.txt');
    
    // Clean file
    await fsModule.writeFile('./test_async_dir/noise_async.txt', 'TEST123 ABC456');
    await fsModule.cleanFile('./test_async_dir/noise_async.txt');
    console.log('Async cleaned:', await fsModule.readFile('./test_async_dir/noise_async.txt'));
    
    // Delete file content
    await fsModule.deleteFileContent('./test_async_dir/async_copy.txt');
    
    // Delete test directory
    await fsModule.deleteDir('./test_async_dir');
}

testAsyncFS().then(() => {
    console.log('\n=== Async FS Tests Complete ===\n');
    
    // ============================================/
    // 5. Bcrypt Password Encryption Test
    // ============================================
    console.log('--- Bcrypt Password Encryption Test ---');
    
    const passwords = [
        'password1', 'password2', 'password3', 'password4', 'password5',
        'password6', 'password7', 'password8', 'password9', 'password10',
        'password11', 'password12', 'password13'
    ];
    
    async function encryptPasswords() {
        for (let i = 0; i < passwords.length; i++) {
            const startTime = Date.now();
            await bcrypt.hash(passwords[i], 10);
            const endTime = Date.now();
            console.log(`Password ${i + 1} encrypted in: ${endTime - startTime}ms`);
        }
        
        console.log('\n--- Analysis ---');
        console.log('The encryption times vary due to:');
        console.log('1. Bcrypt uses a cost factor (10) which makes it intentionally slow');
        console.log('2. The hashing is CPU-intensive and timing can be affected by system load');
        console.log('3. Each hash includes a random salt, so even identical passwords have different hash times');
        console.log('4. Node.js event loop may cause slight variations in timing');
        
        console.log('\n=== All Tests Complete ===');
    }
    
    encryptPasswords();
});
