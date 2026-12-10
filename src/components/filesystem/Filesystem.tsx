"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { directoryHierarchy } from "@/data/features";

type DirectoryNode = typeof directoryHierarchy[0];

export function Filesystem() {
  const [expandedPaths, setExpandedPaths] = useState<Set<string>>(new Set(["/"]));
  const [selectedPath, setSelectedPath] = useState<string | null>("/");

  const toggleExpand = (path: string) => {
    const newExpanded = new Set(expandedPaths);
    if (newExpanded.has(path)) {
      newExpanded.delete(path);
    } else {
      newExpanded.add(path);
    }
    setExpandedPaths(newExpanded);
  };

  const isExpanded = (path: string) => expandedPaths.has(path);

  const renderNode = (node: DirectoryNode, depth: number = 0, parentPath: string = "") => {
    const fullPath = parentPath ? `${parentPath}/${node.name}` : `/${node.name}`;
    const hasChildren = node.children && node.children.length > 0;
    const expanded = isExpanded(fullPath);

    return (
      <motion.div
        key={fullPath}
        className="relative"
        initial={{ opacity: 0, x: -10 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.2, delay: depth * 0.02 }}
      >
        <div className="flex items-center gap-2 px-2 py-1.5 rounded hover:bg-accent-primary/5 transition-colors cursor-pointer" style={{ paddingLeft: `${depth * 1.5 + 1}rem` }}>
          <motion.button
            onClick={(e) => {
              e.stopPropagation();
              if (hasChildren) toggleExpand(fullPath);
            }}
            className="p-1 flex items-center justify-center text-text-muted hover:text-accent-primary transition-colors"
            aria-label={expanded ? `Collapse ${node.name}` : `Expand ${node.name}`}
            whileTap={{ scale: 0.9 }}
          >
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              className={`transition-transform ${expanded ? "rotate-90" : ""}`}
            >
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </motion.button>
          
          <span
            onClick={() => setSelectedPath(fullPath)}
            className={`font-mono text-sm ${selectedPath === fullPath ? "text-accent-primary" : "text-text-primary"} transition-colors`}
          >
            {node.name}
          </span>
        </div>

        {hasChildren && expanded && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="border-l border-border/30 ml-7"
          >
            {node.children!.map((child) => renderNode(child, depth + 1, fullPath))}
          </motion.div>
        )}
      </motion.div>
    );
  };

  const getDescription = (path: string) => {
    const findNode = (nodes: DirectoryNode[], targetPath: string, currentPath: string = ""): DirectoryNode | null => {
      for (const node of nodes) {
        const fullPath = currentPath ? `${currentPath}/${node.name}` : `/${node.name}`;
        if (fullPath === targetPath) return node;
        if (node.children) {
          const found = findNode(node.children, targetPath, fullPath);
          if (found) return found;
        }
      }
      return null;
    };

    const node = findNode(directoryHierarchy, path);
    return node?.description || "No description available";
  };

  return (
    <section id="filesystem" className="relative py-24 md:py-32 px-6 bg-bg-secondary/30">
      <div className="absolute inset-0 bg-grid opacity-30" aria-hidden="true" />

      <div className="relative z-10 max-w-7xl mx-auto">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          <span className="font-mono text-xs uppercase tracking-widest text-accent-primary">INSIDE THE FILESYSTEM</span>
          <h2 className="font-display font-bold uppercase tracking-tight mt-4 text-4xl md:text-5xl lg:text-6xl text-text-primary">
            DIRECTORY<br />HIERARCHY
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          <motion.div
            className="lg:col-span-2"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94], delay: 0.1 }}
          >
            <div className="bg-bg-primary/50 backdrop-blur-sm border border-border rounded-lg overflow-hidden">
              <div className="px-4 py-3 border-b border-border bg-bg-secondary/50 flex items-center justify-between">
                <div className="font-mono text-xs uppercase tracking-wider text-accent-primary">ROOT FILESYSTEM</div>
                <div className="font-mono text-xs text-text-muted">Click directories to expand</div>
              </div>
              <div className="p-4 max-h-[600px] overflow-y-auto font-mono text-sm">
                {directoryHierarchy.map((node) => renderNode(node))}
              </div>
            </div>
          </motion.div>

          <motion.div
            className="lg:col-span-1"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94], delay: 0.2 }}
          >
            <div className="bg-bg-primary/50 backdrop-blur-sm border border-border rounded-lg p-6 h-fit sticky top-24">
              <div className="font-mono text-xs uppercase tracking-wider text-accent-primary mb-4">DIRECTORY DETAILS</div>
              <div className="min-h-[200px]">
                <div className="font-display font-medium text-lg text-text-primary mb-2">
                  {selectedPath || "/"}
                </div>
                <div className="text-text-muted leading-relaxed text-sm">
                  {selectedPath ? getDescription(selectedPath) : "Select a directory to view its description."}
                </div>
              </div>
              
              <div className="mt-6 pt-6 border-t border-border">
                <div className="font-mono text-xs uppercase tracking-wider text-text-muted mb-3">LEGEND</div>
                <div className="space-y-2 text-sm text-text-muted">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded bg-accent-primary" />
                    <span>Current selection</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-text-muted">
                      <polyline points="9 18 15 12 9 6" />
                    </svg>
                    <span>Expandable directory</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 border border-border rounded" />
                    <span>Standard directory</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        <motion.div
          className="mt-12 text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94], delay: 0.3 }}
        >
          <p className="font-mono text-sm uppercase tracking-wider text-text-muted">
            Directory structure reflects the current experimental build. Contents not fully documented.
          </p>
        </motion.div>
      </div>
    </section>
  );
}