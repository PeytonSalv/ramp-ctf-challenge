// Script to extract the hidden URL from the Ramp CTF challenge HTML

const fs = require('fs');

// Read the HTML file
const html = fs.readFileSync('challenge.html', 'utf8');

// Pattern to match: section[data-id="92*"] > article[data-class="*45"] > div[data-tag="*78*"] > b.ref[value]
// The asterisk (*) is a wildcard for any characters

const pattern = /<section[^>]*data-id="92[^"]*"[^>]*>[\s\S]*?<article[^>]*data-class="[^"]*45"[^>]*>[\s\S]*?<div[^>]*data-tag="[^"]*78[^"]*"[^>]*>[\s\S]*?<b[^>]*class="[^"]*ref[^"]*"[^>]*value="([^"]*)"[^>]*>/g;

let matches = [];
let match;

// Find all matches
while ((match = pattern.exec(html)) !== null) {
    matches.push({
        char: match[1],
        index: match.index
    });
}

// Sort by index to maintain order
matches.sort((a, b) => a.index - b.index);

// Extract just the characters
const url = matches.map(m => m.char).join('');

console.log('Extracted URL:', url);
console.log('Number of characters found:', matches.length);

// Write to file for reference
fs.writeFileSync('extracted_url.txt', url);
console.log('URL saved to extracted_url.txt');