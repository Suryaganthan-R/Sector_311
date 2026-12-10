"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { terminalCommands, type TerminalCommandKey } from "@/data/features";

export function Terminal() {
  const [history, setHistory] = useState<Array<{ type: "input" | "output"; content: string }>>([]);
  const [input, setInput] = useState("");
  const [cursorVisible, setCursorVisible] = useState(true);
  const terminalRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const commandHistory: string[] = [];
  const historyIndex = useRef(-1);

  useEffect(() => {
    const interval = setInterval(() => setCursorVisible((prev) => !prev), 530);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (terminalRef.current) {
      terminalRef.current.scrollTop = terminalRef.current.scrollHeight;
    }
    inputRef.current?.focus();
  }, [history]);

  const focusInput = useCallback(() => {
    inputRef.current?.focus();
  }, []);

  const executeCommand = (cmd: string) => {
    const trimmed = cmd.trim();
    if (!trimmed) return;

    setHistory((prev) => [...prev, { type: "input", content: `root@sector311:~# ${trimmed}` }]);
    commandHistory.push(trimmed);
    historyIndex.current = commandHistory.length;

    const commandKey = trimmed.split(" ")[0] as TerminalCommandKey;
    const output = terminalCommands[commandKey];

    if (output !== undefined) {
      setHistory((prev) => [...prev, { type: "output", content: output }]);
    } else {
      setHistory((prev) => [
        ...prev,
        { type: "output", content: `bash: ${commandKey}: command not found` },
        { type: "output", content: `Type 'help' for available commands.` },
      ]);
    }

    setInput("");
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      executeCommand(input);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (historyIndex.current > 0) {
        historyIndex.current--;
        setInput(commandHistory[historyIndex.current]);
      }
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (historyIndex.current < commandHistory.length - 1) {
        historyIndex.current++;
        setInput(commandHistory[historyIndex.current]);
      } else {
        historyIndex.current = commandHistory.length;
        setInput("");
      }
    } else if (e.key === "Tab") {
      e.preventDefault();
      const commands = Object.keys(terminalCommands);
      const matches = commands.filter((c) => c.startsWith(input.trim()));
      if (matches.length === 1) {
        setInput(matches[0] + " ");
      } else if (matches.length > 1) {
        setHistory((prev) => [...prev, { type: "output", content: matches.join("  ") }]);
      }
    }
  };

  const handleClick = () => {
    inputRef.current?.focus();
  };

  const availableCommands = Object.keys(terminalCommands);

  return (
    <section id="terminal" className="relative py-24 md:py-32 px-6 bg-bg-primary">
      <div className="absolute inset-0 bg-grid opacity-50" aria-hidden="true" />

      <div className="relative z-10 max-w-7xl mx-auto">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          <span className="font-mono text-xs uppercase tracking-widest text-accent-primary">INTERACTIVE TERMINAL</span>
          <h2 className="font-display font-bold uppercase tracking-tight mt-4 text-4xl md:text-5xl lg:text-6xl text-text-primary">
            LIVE<br />SESSION
          </h2>
        </motion.div>

        <motion.div
          className="relative"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94], delay: 0.1 }}
          onClick={focusInput}
        >
          <div className="terminal-glow bg-bg-secondary border border-border rounded-lg overflow-hidden">
            <div className="flex items-center gap-2 px-4 py-3 bg-bg-primary border-b border-border">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-warning" />
                <div className="w-3 h-3 rounded-full bg-yellow-500" />
                <div className="w-3 h-3 rounded-full bg-green-500" />
              </div>
              <div className="font-mono text-xs text-text-muted ml-4">root@sector311:~#</div>
            </div>

            <div
              ref={terminalRef}
              className="p-4 md:p-6 font-mono text-sm leading-relaxed min-h-[400px] max-h-[500px] overflow-y-auto"
              role="log"
              aria-live="polite"
            >
              <AnimatePresence mode="popLayout">
                {history.map((entry, index) => (
                  <motion.div
                    key={index}
                    className={`whitespace-pre-wrap break-all ${entry.type === "input" ? "text-accent-primary" : "text-text-primary"}`}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.2 }}
                  >
                    {entry.content}
                  </motion.div>
                ))}
              </AnimatePresence>

              <div className="flex items-start gap-2 mt-2">
                <span className="text-accent-primary shrink-0">root@sector311:~#</span>
                <input
                  ref={inputRef}
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                  className="flex-1 bg-transparent border-none outline-none font-mono text-sm text-text-primary caret-accent-primary"
                  placeholder="Type a command..."
                  spellCheck={false}
                  autoComplete="off"
                />
                <span className={`${cursorVisible ? "opacity-100" : "opacity-0"} text-accent-primary animate-pulse`}>
                  █
                </span>
              </div>
            </div>

            <div className="px-4 py-3 bg-bg-primary border-t border-border text-center">
              <div className="font-mono text-xs uppercase tracking-wider text-text-muted mb-2">AVAILABLE COMMANDS</div>
              <div className="flex flex-wrap justify-center gap-2 text-xs">
                {availableCommands.map((cmd) => (
                  <kbd key={cmd} className="px-2 py-1 bg-bg-secondary border border-border rounded text-text-muted hover:text-accent-primary hover:border-accent-primary/50 transition-colors cursor-pointer">
                    {cmd}
                  </kbd>
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          className="mt-12 text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94], delay: 0.2 }}
        >
          <p className="font-mono text-sm uppercase tracking-wider text-text-muted">
            This is a simulated terminal. No commands are executed on your system.
          </p>
        </motion.div>
      </div>
    </section>
  );
}