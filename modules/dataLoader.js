const https = require('https');

/**
 * Module that implements data loading functionality
 * Returns an object: {data: [], isLoading: true | false, error: Error}
 * @param {string} url - URL to fetch data from
 * @returns {Promise<Object>} - Object with data, isLoading, and error
 */
function loadData(url) {
    return new Promise((resolve) => {
        let data = '';
        let isLoading = true;
        let error = null;
        
        // Make the actual HTTP request
        const req = https.get(url, (res) => {
            res.on('data', (chunk) => {
                data += chunk;
            });

            res.on('end', () => {
                try {
                    const parsedData = JSON.parse(data);
                    isLoading = false;
                    resolve({
                        data: parsedData,
                        isLoading: isLoading,
                        error: null
                    });
                } catch (err) {
                    isLoading = false;
                    resolve({
                        data: [],
                        isLoading: isLoading,
                        error: err
                    });
                }
            });
        });
        
        req.on('error', (err) => {
            isLoading = false;
            resolve({
                data: [],
                isLoading: isLoading,
                error: err
            });
        });
    });
}

/**
 * Fetch users from JSONPlaceholder
 * @returns {Promise<Object>} - Object with users data
 */
function fetchUsers() {
    return loadData('https://jsonplaceholder.typicode.com/users');
}

/**
 * Fetch posts from JSONPlaceholder
 * @returns {Promise<Object>} - Object with posts data
 */
function fetchPosts() {
    return loadData('https://jsonplaceholder.typicode.com/posts');
}

/**
 * Fetch comments from JSONPlaceholder
 * @returns {Promise<Object>} - Object with comments data
 */
function fetchComments() {
    return loadData('https://jsonplaceholder.typicode.com/comments');
}

module.exports = {
    loadData,
    fetchUsers,
    fetchPosts,
    fetchComments
};
