# Kindergarten Education Web App

A fun, interactive, and educational web application for kindergarteners.

## Features
- **Literacy & Phonics**: Learn letters and words.
- **Numeracy**: Counting and patterns.
- **Shapes & Colors**: Visual recognition.
- **Science**: World around us.
- **Art & Music**: Creativity tools.
- **Progress Tracking**: Stars and badges (saved locally).
- **Parent Dashboard**: Monitor progress.

## Setup & Running
This project uses **Vanilla HTML, CSS, and JavaScript**. No build tools or installation required!

1.  **Open the folder** in your file explorer.
2.  **Double-click `index.html`** to open it in your web browser.
    *   *Tip: For the best experience, use Chrome, Edge, or Firefox.*
    *   *Tip: For the best experience, use Chrome, Edge, or Firefox.*

## 📱 How to Install on Android
This app is a **Progressive Web App (PWA)**, meaning you can install it without an APK file!

1.  **Host the App**: You need to serve the files. You can use a simple local server or upload the folder to a site like GitHub Pages or Netlify.
    *   *Local Option*: If you have Python installed, run `python -m http.server` in the folder.
2.  **Open in Chrome**: Navigate to the app's URL on your Android phone.
3.  **Install**:
    *   Tap the **three dots** (menu) in the top right.
    *   Select **"Add to Home Screen"** or **"Install App"**.
4.  **Done!** The app will appear on your home screen and run like a native app.
- **`index.html`**: Main entry point.
- **`css/style.css`**: Global styles.
- **`js/app.js`**: Main router and logic.
- **`js/screens/`**: Individual learning modules.

## Adding a New Activity
1.  Create a new file in `js/screens/` (e.g., `new-activity.js`).
2.  Define the screen object:
    ```javascript
    window.NewActivityScreen = {
        render() {
            const div = document.createElement('div');
            div.textContent = 'Hello World';
            return div;
        }
    };
    ```
3.  Register it in `js/app.js` under `routes`.
4.  Add a card in `js/screens/home.js`.
