import { io } from "socket.io-client";

// Paste your onlinecompiler.io API key here
const API_KEY = "adecc28a2042df26fc32312461d67a6f"; 

const COMPILERS = {
  javascript: "typescript-deno", // Deno runs standard JavaScript natively
  python: "python-3.14",
  java: "openjdk-25",
  cpp: "g++-15",
  c: "gcc-15",
  rust: "rust-1.93",
  go: "go-1.26",
  typescript: "typescript-deno",
  csharp: "dotnet-csharp-9"
};

export async function executeCode(language, code) {
  return new Promise((resolve) => {
    const targetCompiler = COMPILERS[language] || language;

    const socket = io("wss://api.onlinecompiler.io", {
  auth: { token: API_KEY },
  transports: ["websocket"] // <--- ADD THIS LINE
});

    const timeout = setTimeout(() => {
      socket.disconnect();
      resolve({
        success: false,
        error: "Execution timed out. The server took too long to respond."
      });
    }, 15000); 

    socket.on("connect", () => {
      socket.emit("runcode", {
        api_key: API_KEY,
        compiler: targetCompiler,
        code: code,
        input: ""
      });
    });

    socket.on("codeoutput", (result) => {
      clearTimeout(timeout);
      socket.disconnect(); 

      if (result.error || result.status !== "success") {
        resolve({
          success: false,
          output: result.output || "",
          error: result.error || "Execution Error"
        });
      } else {
        resolve({
          success: true,
          output: result.output || "No Output"
        });
      }
    });

    socket.on("connect_error", (err) => {
      clearTimeout(timeout);
      socket.disconnect();
      resolve({
        success: false,
        error: `Socket Connection Error: ${err.message}`
      });
    });
  });
}

export function getFileExtension(language) {
  const extensions = {
    javascript: "js",
    python: "py",
    java: "java",
    go: "go",
    rust: "rs",
    typescript: "ts",
    c: "c",
    cpp: "cpp",
    csharp: "cs",
  };

  return extensions[language] || "txt";
}