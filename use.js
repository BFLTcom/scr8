require('dotenv').config();
const { fetchUsers } = require('./modules/dataLoader');
const { sortStringsWithoutSpaces } = require('./modules/stringSorter');
const fsModule = require('./fs');

console.log('=== Use.js - Demonstrating Custom Modules ===\n');

// ============================================
// 1. Fetch users from JSONPlaceholder
// ============================================
console.log('--- Fetching Users from JSONPlaceholder ---');

async function main() {
    const result = await fetchUsers();
    
    console.log(`isLoading: ${result.isLoading}`);
    console.log(`Error: ${result.error}`);
    console.log(`Data received: ${result.data.length} users\n`);
    
    // ============================================/
    // 2. Sort users by name using string sorter module
    // ============================================
    console.log('--- Sorting Users by Name ---');
    
    const userNames = result.data.map(user => user.name);
    console.log('Original names:', userNames);
    
    const sortedNames = sortStringsWithoutSpaces([...userNames]);
    console.log('Sorted names:', sortedNames);
    
    // ============================================/
    // 3. Create folder structure and write files
    // ============================================
    console.log('\n--- Creating Folder Structure ---');
    
    // Create users directory
    await fsModule.createDir('./users');
    
    // Get user emails
    const userEmails = result.data.map(user => user.email);
    
    // Write names to names.txt
    await fsModule.writeFile('./users/names.txt', sortedNames.join('\n'));
    console.log('Written names to users/names.txt');
    
    // Write emails to emails.txt
    await fsModule.writeFile('./users/emails.txt', userEmails.join('\n'));
    console.log('Written emails to users/emails.txt');
    
    // Verify files
    console.log('\n--- Verifying Created Files ---');
    console.log('names.txt content:');
    console.log(await fsModule.readFile('./users/names.txt'));
    console.log('emails.txt content:');
    console.log(await fsModule.readFile('./users/emails.txt'));
    
    console.log('\n=== Use.js Complete ===');
}

main().catch(console.error);
