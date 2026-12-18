const codeBlocks = document.querySelectorAll("pre > code.language-mermaid");
const diagrams = [];
codeBlocks.forEach((code) => {
  const pre = code.parentElement;
  if (!pre) return;
  pre.classList.add("mermaid");
  pre.textContent = code.textContent || "";
  diagrams.push({ pre, textContent: code.textContent || "" });
});

if (diagrams.length) {
  try {
    const { default: mermaid } =
      await import("https://cdn.jsdelivr.net/npm/mermaid@11/dist/mermaid.esm.min.mjs");
    mermaid.initialize({ startOnLoad: false });
    for (const { pre, textContent } of diagrams) {
      try {
        await mermaid.run({ nodes: [pre] });
      } catch (err) {
        console.error(err);
        pre.textContent = textContent;
      }
    }
  } catch (err) {
    console.error(err);
    diagrams.forEach((diagram) => {
      diagram.pre.textContent = diagram.textContent;
    });
  }
}
