const https = require('http');

const data = JSON.stringify({
    type: 'screenplay',
    story: 'A test story about a robot that discovers it has feelings for a toaster. They embark on a journey across the galaxy to find a planet where appliances are free.',
    genre: 'Sci-Fi',
    duration: 'Short (1-5 min)'
});

const options = {
    hostname: 'localhost',
    port: 3000,
    path: '/api/generate',
    method: 'POST',
    headers: {
        'Content-Type': 'application/json',
        'Content-Length': data.length
    }
};

console.log('Sending request...');

const req = https.request(options, (res) => {
    console.log(`STATUS: ${res.statusCode}`);
    res.setEncoding('utf8');
    res.on('data', (chunk) => {
        console.log(`BODY: ${chunk.substring(0, 100)}...`); // First 100 chars
    });
    res.on('end', () => {
        console.log('No more data in response.');
    });
});

req.on('error', (e) => {
    console.error(`problem with request: ${e.message}`);
});

req.write(data);
req.end();
