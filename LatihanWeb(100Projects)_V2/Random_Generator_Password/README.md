# Random Password Generator

A simple, interactive web-based Random Password Generator built with vanilla HTML, CSS, and JavaScript. It features an animated generation process and a convenient one-click copy to clipboard functionality.

---

## 🚀 Features

- **Animated Password Generation**: Displays a brief "Proses..." loading animation while generating the password.
- **8-Character Secure Password**: Generates random passwords containing a blend of lowercase letters, uppercase letters, numbers, and standard QWERTY symbols.
- **One-Click Copy**: Built-in copy icon allows users to easily copy the generated password to their clipboard.
- **Interactive UI Feedback**: Button status visually changes (turns red/disabled during generation, black when ready) to prevent duplicate clicks while processing.

---

## 🛠️ Tech Stack

- **HTML5**: Markup and layout structure.
- **CSS3**: Custom styling with responsive layout and shadow elements.
- **JavaScript (ES6)**: Asynchronous logic (`async/await`, `Promise`), array manipulation, and Clipboard API integration.

---

## 📂 Project Structure

```text
├── Icon/
│   └── duplicate.svg      # Copy button icon
├── Index.html             # Main HTML file
├── script.js              # Password generation & interactivity logic
├── styles.css             # Page styling
└── README.md              # Project documentation