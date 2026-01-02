### **LeetCode Emotional Support Extension**

A Chrome Extension (Manifest V3) that reacts to LeetCode submission results in real time and displays contextual, humorous feedback based on the verdict. The extension runs automatically on LeetCode problem pages and provides light-hearted emotional support during problem solving.

Features

- Automatically detects LeetCode submission results
- Supports multiple verdicts:
  - Accepted
  - Wrong Answer
  - Time Limit Exceeded
  - Runtime Error
- Displays a floating notification card with Hinglish, developer-style humor
- Shows a confetti animation for Accepted submissions
- Randomized messages for each verdict
- Fully client-side, no backend or authentication
- Works seamlessly with LeetCode’s dynamic page updates

Installation

Clone or download this repository.

Load the extension in Chrome:

1. Open Chrome and navigate tochrome://extensions/
2. Enable **Developer mode** (toggle in the top-right corner)
3. Click **Load unpacked**
4. Select the project directory containing `manifest.json`

The extension will now appear in your Chrome extensions list.

Usage

- Open any LeetCode problem page (URL must include `/problems/`)
- Submit a solution (use Submit, not Run)
- Once the verdict appears, the extension will automatically display a contextual message
- No user interaction or configuration is required

How It Works

The extension injects a content script into LeetCode problem pages. It uses a MutationObserver to monitor DOM changes after a submission. When LeetCode dynamically renders a verdict such as “Accepted” or “Wrong Answer”, the extension detects the text and displays a notification card with the appropriate message and styling.

Animations and UI elements are created dynamically using JavaScript and styled using CSS.

Files

- `manifest.json` – Chrome extension configuration (Manifest V3)
- `content.js` – Core logic for detecting submission results and rendering feedback
- `style.css` – Confetti animation and UI-related styles
- `icon.png` – Optional extension icon

Tech Stack

- JavaScript
- Chrome Extensions API (Manifest V3)
- DOM MutationObserver
- CSS animations

Motivation

Solving LeetCode problems can be mentally exhausting, especially during repeated failures. This project was built to make the experience lighter and more relatable, while also serving as a practical learning exercise for Chrome extension development, DOM observation, and dynamic UI injection.

Disclaimer

This extension is not affiliated with or endorsed by LeetCode. It runs entirely on the client side and does not collect, store, or transmit any user data.

License

This project is open source and available under the MIT License.
