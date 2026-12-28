/** @typedef {keyof typeof import('./model').Languages} Languages */

/** @type {(opts: {language: Languages, source: string}) => string} */
const codeBoilerplate = ({ language, source }) => {
  switch (language) {
    case "html": {
      return source;
    }
    case "javascript": {
      return `<script type="module">${source}</script>`;
    }
    case "markdown": {
      return `
        <head>
          <link href="/assets/css/prism.css" rel="stylesheet" />
          <link href="/markdown/markdown.css" rel="stylesheet" />
          <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/katex@0.18.10/dist/katex.min.css">
        </head>
        <body>
          <div id="content">${source}</div>
          <script type="module" src="/markdown/mermaid.js"></script>
        </body>
      `;
    }
    case "jsx": {
      return (
        `<body><div id="root"></div><script type="module">\n` +
        `import "/assets/react@19.2.0/bundle.js";\n` +
        `${source}\n` +
        `try { ReactDOM.createRoot(document.getElementById("root")).render(React.createElement(App, null)); }` +
        `catch (e) { console.error(e); document.getElementById("root").innerHTML = '<pre style="color:red;">' + String(e) + '</pre>';}` +
        `</script></body>`
      );
    }
    case "mermaid": {
      return source?.trim()
        ? `
        <body><pre class="mermaid">${source}</pre>
        <script type="module">
          import mermaid from 'https://cdn.jsdelivr.net/npm/mermaid@13.0.0/dist/mermaid.esm.min.mjs';
          mermaid.initialize({ startOnLoad: false });
          mermaid.run().catch((err)=>{
            console.error(err);
            document.querySelector('pre').innerHTML = err?.error?.stack ?? err?.message ?? String(err);
          });
        </script></body>`
        : "";
    }
    default: {
      return "";
    }
  }
};

self["codeBoilerplate"] = codeBoilerplate;

/** @typedef {typeof codeBoilerplate} codeBoilerplateFn */
