// More precise script to extract the hidden URL from the Ramp CTF challenge HTML

const fs = require('fs');

// Read the HTML file
const html = fs.readFileSync('challenge.html', 'utf8');

// Parse HTML and find all matching elements
// Pattern: section[data-id="92*"] > article[data-class="*45"] > div[data-tag="*78*"] > b.ref[value]

// First, let's find all b tags with class containing "ref" (but not "ref0")
const bTags = html.match(/<b[^>]*class="[^"]*\bref\b[^0][^"]*"[^>]*value="([^"]*)"[^>]*>/g) || [];

console.log('Found', bTags.length, 'b.ref tags');

// Now let's check each one to see if it follows the pattern
let validChars = [];

bTags.forEach(bTag => {
    // Extract the value
    const valueMatch = bTag.match(/value="([^"]*)"/);
    if (!valueMatch) return;
    
    const value = valueMatch[1];
    
    // Find the position of this b tag in the HTML
    const bTagIndex = html.indexOf(bTag);
    
    // Look backwards to verify the pattern
    // We need to find: div[data-tag="*78*"] > b.ref
    const beforeB = html.substring(Math.max(0, bTagIndex - 500), bTagIndex);
    
    // Check if there's a div with data-tag containing "78" before this b tag
    if (beforeB.match(/<div[^>]*data-tag="[^"]*78[^"]*"[^>]*>(?:[^<]*<(?!\/div)[^>]*>)*$/)) {
        // Now check if this div is inside an article with data-class containing "45"
        const beforeDiv = html.substring(Math.max(0, bTagIndex - 1000), bTagIndex);
        
        if (beforeDiv.match(/<article[^>]*data-class="[^"]*45"[^>]*>(?:(?!<\/article>).)*<div[^>]*data-tag="[^"]*78[^"]*"[^>]*>(?:[^<]*<(?!\/div)[^>]*>)*$/)) {
            // Finally check if this article is inside a section with data-id starting with "92"
            const beforeArticle = html.substring(Math.max(0, bTagIndex - 1500), bTagIndex);
            
            if (beforeArticle.match(/<section[^>]*data-id="92[^"]*"[^>]*>(?:(?!<\/section>).)*<article[^>]*data-class="[^"]*45"[^>]*>(?:(?!<\/article>).)*<div[^>]*data-tag="[^"]*78[^"]*"[^>]*>(?:[^<]*<(?!\/div)[^>]*>)*$/)) {
                validChars.push({
                    char: value,
                    index: bTagIndex
                });
                console.log('Found valid character:', value, 'at index', bTagIndex);
            }
        }
    }
});

// Sort by index to maintain order
validChars.sort((a, b) => a.index - b.index);

// Extract just the characters
const url = validChars.map(m => m.char).join('');

console.log('\nExtracted URL:', url);
console.log('Number of characters found:', validChars.length);

// Write to file for reference
fs.writeFileSync('extracted_url_v2.txt', url);
console.log('URL saved to extracted_url_v2.txt');