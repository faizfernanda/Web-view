// .eslintrc.js
require('dotenv').config(); // Load .env

console.log('NODE_ENV:', process.env.NODE_ENV); // Opsional, untuk debugging

module.exports = {
  env: {
    browser: true,
    es2021: true,
  },
  extends: [
    'react-app', // jika kamu pakai create-react-app atau babel-preset-react-app
    'eslint:recommended',
  ],
  parserOptions: {
    ecmaVersion: 12,
    sourceType: 'module',
  },
  rules: {
    // aturan tambahan di sini
  },
};
