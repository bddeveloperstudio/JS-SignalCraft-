import { bindToolGate, trackPageVisit } from "./main.js";

trackPageVisit("code-decoder", "Code Decoder", location.href);

function runMode(mode, input) {
  const clean = input.trim();
  if (mode === "base64-decode") return decodeURIComponent(escape(atob(clean.replace(/\s+/g, ""))));
  if (mode === "base64-encode") return btoa(unescape(encodeURIComponent(input)));
  if (mode === "url-decode") return decodeURIComponent(clean);
  if (mode === "url-encode") return encodeURIComponent(input);
  if (mode === "hex-decode") {
    const hex = clean.replace(/[^0-9a-fA-F]/g, "");
    const bytes = new Uint8Array(hex.match(/.{1,2}/g).map((b) => parseInt(b, 16)));
    return new TextDecoder().decode(bytes);
  }
  if (mode === "binary-decode") {
    const bits = clean.replace(/[^01]/g, "").match(/.{1,8}/g) || [];
    return bits.map((b) => String.fromCharCode(parseInt(b, 2))).join("");
  }
  if (mode === "json-pretty") return JSON.stringify(JSON.parse(clean), null, 2);
  return input;
}

bindToolGate("codeDecoder", (tool) => {
  document.getElementById("tool-heading").textContent = tool.title;
  document.getElementById("run-decode-btn").onclick = () => {
    const out = document.getElementById("decoder-output");
    const status = document.getElementById("decoder-status");
    try {
      out.value = runMode(document.getElementById("decode-mode").value, document.getElementById("decoder-input").value);
      status.textContent = "Decoded successfully.";
    } catch (err) {
      out.value = "";
      status.textContent = `Error: ${err.message}`;
    }
  };
  document.getElementById("copy-decode-btn").onclick = () => {
    navigator.clipboard?.writeText(document.getElementById("decoder-output").value);
  };
});