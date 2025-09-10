# Ramp CTF Challenge Solution

## 🎯 Captured Flag: `heroics`

## 🔗 Extracted URL
```
https://wgg522pwivhvi5gqsn675gth3q0otdja.lambda-url.us-east-1.on.aws/686572
```

## 🚀 Quick Start

### For CodeSandbox:
1. Import this repository directly into CodeSandbox
2. The app will automatically run and display the flag with typewriter effect

### For Local Development:
```bash
npm install
npm start
```

## 📝 Submission Format
```
heroics - [Your CodeSandbox Link]
```

## 🛠️ Implementation Details

- ✅ Fetches flag from extracted URL using browser Fetch API
- ✅ Shows "Loading..." while request is in progress  
- ✅ Typewriter effect with 500ms delay between characters
- ✅ Renders flag as list with each character as list item
- ✅ Animation triggers after load and runs only once
- ✅ No external libraries - React APIs only
- ✅ Includes extraction script as comment in App.js