import React from "react";

const codeLines = [
  "const x = 42;",
  "function greet() {",
  "  return 'Hello, World!';",
  "}",
  "let arr = [1,2,3];",
  "console.log(arr);",
  "export default App;",
];

const CodeBackground = () => (
  <div className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none z-0">
    <div className="flex flex-col gap-2 h-full justify-center animate-moveCode">
      {codeLines.map((line, i) => (
        <span
          key={i}
          className="text-xs md:text-sm font-mono text-gray-400 opacity-30 whitespace-nowrap px-4"
          style={{
            animation: `moveCode 10s linear infinite`,
            animationDelay: `${i * 1.2}s`,
          }}
        >
          {line}
        </span>
      ))}
    </div>
  </div>
);

export default CodeBackground;