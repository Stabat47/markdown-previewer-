import { useState, useEffect } from "react";
import { marked } from "marked";
import hljs from "highlight.js";
import "highlight.js/styles/github-dark.css";
import "./index.css";

const sampleMarkdown = `# 📝 Markdown Previewer

Welcome to the **Markdown Previewer App**.  
Easily write markdown on the left and see a live preview on the right!

---

## ✨ Features
- **Live preview** as you type
- Syntax highlighting for code
- Responsive & clean design
- Dark / Light theme toggle

---

## 📦 Code Example
\`\`\`javascript
// Simple JS function
function greet(name) {
  return \`Hello, \${name}!\`;
}
console.log(greet("World"));
\`\`\`

---

### 🔗 Links
[Visit My GitHub](https://github.com/your-username)

---

> "Good design is as little design as possible." – Dieter Rams

---

![Markdown Logo](https://upload.wikimedia.org/wikipedia/commons/4/48/Markdown-mark.svg)
`;

export default function MarkdownPreviewer() {
  const [markdown, setMarkdown] = useState(sampleMarkdown);
  const [darkMode, setDarkMode] = useState(false);

  // Configure marked
  marked.setOptions({
    breaks: true,
    highlight: function (code, lang) {
      return hljs.highlightAuto(code, [lang]).value;
    },
  });

  useEffect(() => {
    document.title = "Markdown Previewer";
  }, []);

  return (
    <div className={`app-container ${darkMode ? "dark" : ""}`}>
      <header className="header">
        <h1>Markdown Previewer</h1>
        <button
          className="toggle-theme-btn"
          onClick={() => setDarkMode(!darkMode)}
        >
          {darkMode ? "☀️ Light Mode" : "🌙 Dark Mode"}
        </button>
      </header>

      <main className="previewer-container">
        <section className="editor-section">
          <h2>Editor</h2>
          <textarea
            id="editor"
            value={markdown}
            onChange={(e) => setMarkdown(e.target.value)}
          />
        </section>

        <section className="preview-section">
          <h2>Preview</h2>
          <div
            id="preview"
            dangerouslySetInnerHTML={{ __html: marked.parse(markdown) }}
          />
        </section>
      </main>

      <footer className="footer">
        Built with ❤️ using React & Markdown |
        <a href="https://www.freecodecamp.org/" target="_blank" rel="noreferrer">
          Acknowledgment: freeCodeCamp
        </a>
      </footer>
    </div>
  );
}
