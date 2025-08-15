const crypto = require('crypto');
const fs = require('fs');

// Generate RSA key pair
const { publicKey, privateKey } = crypto.generateKeyPairSync('rsa', {
  modulusLength: 2048,
  publicKeyEncoding: {
    type: 'spki',
    format: 'pem'
  },
  privateKeyEncoding: {
    type: 'pkcs8',
    format: 'pem'
  }
});

console.log('=== JWT Private Key ===');
console.log(privateKey);

console.log('\n=== JWT Public Key ===');
console.log(publicKey);

console.log('\n=== Environment Variables for Vercel ===');
console.log(`JWT_PRIVATE_KEY="${privateKey.replace(/\n/g, '\\n')}"`);
console.log(`JWT_PUBLIC_KEY="${publicKey.replace(/\n/g, '\\n')}"`);

// Save to .env.local file for local development
const envContent = `
# JWT Configuration
JWT_PRIVATE_KEY="${privateKey.replace(/\n/g, '\\n')}"
JWT_PUBLIC_KEY="${publicKey.replace(/\n/g, '\\n')}"
JWT_EXPIRES_IN=1h

# MongoDB
MONGODB_URI=your_mongodb_uri_here

# CORS
CORS_ORIGIN=*
`;

fs.writeFileSync('.env.local', envContent);
console.log('\n✅ Keys saved to .env.local file');
console.log('⚠️  Remember to add these environment variables to Vercel dashboard');
