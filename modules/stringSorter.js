/**
 * Module that exports a function to sort strings without considering spaces
 * @param {Array<string>} strings - Array of strings to sort
 * @returns {Array<string>} - Sorted array of strings
 */
function sortStringsWithoutSpaces(strings) {
    return strings.sort((a, b) => {
        // Remove spaces from both strings for comparison
        const aNoSpaces = a.replace(/\s/g, '');
        const bNoSpaces = b.replace(/\s/g, '');
        return aNoSpaces.localeCompare(bNoSpaces);
    });
}

module.exports = {
    sortStringsWithoutSpaces
};
