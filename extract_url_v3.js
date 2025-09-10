// Script to extract the hidden URL from the Ramp CTF challenge HTML
// Pattern: section[data-id="92*"] > article[data-class="*45"] > div[data-tag="*78*"] > b.ref[value]

const fs = require('fs');

// Read the HTML file
const html = fs.readFileSync('challenge.html', 'utf8');

// Find all b tags with class="ramp ref" (not ref0) and extract their values
const matches = [];

// Use a more precise regex that captures the full structure
const regex = /<section[^>]*data-id="92[^"]*"[^>]*>(?:(?!<\/section>)[\s\S])*?<article[^>]*data-class="[^"]*45"[^>]*>(?:(?!<\/article>)[\s\S])*?<div[^>]*data-tag="[^"]*78[^"]*"[^>]*>(?:(?!<\/div>)[\s\S])*?<b[^>]*class="ramp ref"[^>]*value="([^"]*)"[^>]*>/g;

let match;
while ((match = regex.exec(html)) !== null) {
    matches.push({
        char: match[1],
        index: match.index
    });
    console.log('Found character:', match[1]);
}

// Sort by index to maintain order
matches.sort((a, b) => a.index - b.index);

// Extract just the characters
const url = matches.map(m => m.char).join('');

console.log('\nExtracted URL:', url);
console.log('Number of characters found:', matches.length);

// Write to file for reference
fs.writeFileSync('extracted_url.txt', url);
console.log('URL saved to extracted_url.txt');

// Try to validate it's a URL
if (url.startsWith('http')) {
    console.log('\nThis looks like a valid URL!');
}