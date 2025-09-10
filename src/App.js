import React, { useState, useEffect } from 'react';

function App() {
  const [flag, setFlag] = useState('');
  const [displayedFlag, setDisplayedFlag] = useState('');
  const [loading, setLoading] = useState(true);
  const [currentIndex, setCurrentIndex] = useState(0);

  // Fetch the flag on component mount
  useEffect(() => {
    const fetchFlag = async () => {
      try {
        const response = await fetch('https://wgg522pwivhvi5gqsn675gth3q0otdja.lambda-url.us-east-1.on.aws/686572');
        const text = await response.text();
        setFlag(text);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching flag:', error);
        setLoading(false);
      }
    };

    fetchFlag();
  }, []);

  // Typewriter effect
  useEffect(() => {
    if (!loading && flag && currentIndex < flag.length) {
      const timer = setTimeout(() => {
        setDisplayedFlag(prev => prev + flag[currentIndex]);
        setCurrentIndex(prev => prev + 1);
      }, 500); // Half second delay between characters

      return () => clearTimeout(timer);
    }
  }, [loading, flag, currentIndex]);

  if (loading) {
    return <div>Loading...</div>;
  }

  return (
    <div>
      <ul>
        {displayedFlag.split('').map((char, index) => (
          <li key={index}>{char}</li>
        ))}
      </ul>
    </div>
  );
}

export default App;

/*
// Script used to extract the URL from the challenge HTML:

const fs = require('fs');
const html = fs.readFileSync('challenge.html', 'utf8');

// Pattern: section[data-id="92*"] > article[data-class="*45"] > div[data-tag="*78*"] > b.ref[value]
const regex = /<section[^>]*data-id="92[^"]*"[^>]*>(?:(?!<\/section>)[\s\S])*?<article[^>]*data-class="[^"]*45"[^>]*>(?:(?!<\/article>)[\s\S])*?<div[^>]*data-tag="[^"]*78[^"]*"[^>]*>(?:(?!<\/div>)[\s\S])*?<b[^>]*class="ramp ref"[^>]*value="([^"]*)"[^>]*>/g;

const matches = [];
let match;
while ((match = regex.exec(html)) !== null) {
    matches.push({ char: match[1], index: match.index });
}

matches.sort((a, b) => a.index - b.index);
const url = matches.map(m => m.char).join('');
console.log('Extracted URL:', url);
// Result: https://wgg522pwivhvi5gqsn675gth3q0otdja.lambda-url.us-east-1.on.aws/686572
*/