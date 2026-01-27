// Mock authentication utility

/**
 * Simulates a Google Sign-In process.
 * Returns a promise that resolves with user data after a delay.
 */
export const signInWithGoogle = () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        email: 'user@gmail.com',
        displayName: 'Demo User',
        photoURL: 'https://via.placeholder.com/150',
        token: 'mock-google-token-123'
      });
    }, 2000); // 2 second delay to simulate network request
  });
};

/**
 * Simulates an Email/Password login process.
 * @param {string} email 
 * @param {string} password 
 */
export const loginWithEmail = (email, password) => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (email && password) {
                resolve({
                     email: email,
                     token: 'mock-jwt-token-456'
                });
            } else {
                reject(new Error('Invalid credentials'));
            }
        }, 1500);
    });
};
