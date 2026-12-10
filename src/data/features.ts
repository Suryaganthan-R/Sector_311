export const technicalSpecs = [
  { label: "BASE", value: "Linux From Scratch (LFS)" },
  { label: "SYSTEM TYPE", value: "Minimal custom Linux operating system" },
  { label: "INTERFACE", value: "CLI-based TTY session" },
  { label: "SHELL", value: "Bash" },
  { label: "ROOT FILESYSTEM", value: "SquashFS" },
  { label: "BOOT MECHANISM", value: "Initramfs-based live ISO boot" },
  { label: "EXECUTION MODE", value: "RAM-based live environment" },
  { label: "ISO SIZE", value: "995 MB" },
  { label: "SUPPORTED BOOT MODES", value: "UEFI and Legacy BIOS" },
  { label: "DEVELOPMENT STAGE", value: "Build v1.0" },
];

export const userspaceComponents = [
  {
    name: "GNU COREUTILS",
    description: "Provides fundamental file and text-processing utilities.",
  },
  {
    name: "GCC",
    description: "Provides compiler toolchain functionality.",
  },
  {
    name: "SYSTEM LIBRARIES",
    description: "Includes glibc and other required libraries.",
  },
  {
    name: "BASH",
    description: "Provides the interactive command-line shell.",
  },
  {
    name: "SYSTEMD",
    description: "Provides system initialization and service management functionality.",
  },
];

export const directoryHierarchy = [
  { name: "bin", path: "/bin", description: "Essential user command binaries" },
  { name: "sbin", path: "/sbin", description: "Essential system command binaries" },
  { name: "lib", path: "/lib", description: "Essential shared libraries" },
  { name: "lib64", path: "/lib64", description: "64-bit essential shared libraries" },
  { name: "usr", path: "/usr", description: "Secondary hierarchy for user utilities", children: [
    { name: "bin", path: "/usr/bin", description: "Non-essential user command binaries" },
    { name: "sbin", path: "/usr/sbin", description: "Non-essential system command binaries" },
    { name: "lib", path: "/usr/lib", description: "Non-essential shared libraries" },
  ]},
  { name: "etc", path: "/etc", description: "System configuration files" },
  { name: "var", path: "/var", description: "Variable data files" },
  { name: "home", path: "/home", description: "User home directories" },
  { name: "root", path: "/root", description: "Root user home directory" },
  { name: "dev", path: "/dev", description: "Device files" },
  { name: "proc", path: "/proc", description: "Process and kernel information" },
  { name: "sys", path: "/sys", description: "Kernel and system information" },
  { name: "run", path: "/run", description: "Runtime variable data" },
  { name: "tmp", path: "/tmp", description: "Temporary files" },
  { name: "boot", path: "/boot", description: "Boot loader files" },
  { name: "mnt", path: "/mnt", description: "Mount point for temporary filesystems" },
  { name: "media", path: "/media", description: "Mount point for removable media" },
  { name: "opt", path: "/opt", description: "Optional application software packages" },
];

export const bootFlowSteps = [
  {
    step: 1,
    title: "INITRAMFS INITIALIZATION",
    description: "The initial RAM filesystem loads into memory, providing the minimal environment needed to locate and mount the real root filesystem.",
  },
  {
    step: 2,
    title: "EARLY USERSPACE PREPARATION",
    description: "Early userspace tools and scripts execute to detect hardware, load kernel modules, and prepare the system for the transition to the real root.",
  },
  {
    step: 3,
    title: "SQUASHFS LIVE FILESYSTEM",
    description: "The compressed, read-only SquashFS root filesystem is mounted. This contains the complete operating system environment.",
  },
  {
    step: 4,
    title: "SYSTEM INITIALIZATION",
    description: "systemd initializes the system, starts services, and prepares the runtime environment.",
  },
  {
    step: 5,
    title: "TTY SESSION",
    description: "The system presents a command-line TTY interface. The user can now interact with the live environment.",
  },
];

export const currentFoundation = [
  "Linux From Scratch base",
  "Minimal CLI-based TTY environment",
  "SquashFS root filesystem",
  "Initramfs-based live boot",
  "RAM-based execution",
];

export const futureDevelopment = [
  {
    title: "WAYLAND",
    description: "Introducing Wayland support and required supporting components.",
    status: "planned" as const,
  },
  {
    title: "HYPRLAND",
    description: "Planned window manager and compositor.",
    status: "planned" as const,
  },
  {
    title: "GRAPHICAL UTILITIES",
    description: "Additional graphical utilities and desktop functionality.",
    status: "planned" as const,
  },
  {
    title: "INSTALLATION",
    description: "Installation scripts and expanded deployment options.",
    status: "planned" as const,
  },
  {
    title: "OPTIMIZATION",
    description: "Further system optimization, testing and feature development.",
    status: "planned" as const,
  },
];

export const safetyNotices = [
  "Testing must be performed inside VirtualBox.",
  "USB flash drive boot support remains experimental.",
  "Do not flash the current image to a USB drive.",
  "Do not run the current image on physical hardware.",
  "Features and behavior may change as development progresses.",
];

export const installationSteps = [
  {
    number: "01",
    title: "OBTAIN THE ISO",
    description: "Download the SECTOR #311 v1.0 image from the official Google Drive link once available.",
  },
  {
    number: "02",
    title: "PREPARE VIRTUALBOX",
    description: "Create a virtual machine for controlled testing.",
  },
  {
    number: "03",
    title: "BOOT THE LIVE SYSTEM",
    description: "Boot the ISO inside VirtualBox.",
  },
  {
    number: "04",
    title: "EXPLORE THE TTY",
    description: "Interact with the command-line environment.",
  },
];

export const terminalCommands = {
  help: `Available commands:
  about      - Display project information
  version    - Display build version
  hostname   - Display system hostname
  os-release - Display OS release information
  filesystem - Display filesystem information
  boot       - Display boot architecture
  components - Display userspace components
  clear      - Clear the terminal
  help       - Show this help message`,

  about: `SECTOR #311
Custom Linux Operating System
Built using Linux From Scratch.
Department of CSE (Cybersecurity)
Sri Eshwar College of Engineering.`,

  version: `SECTOR #311
BUILD v1.0`,

  hostname: `Department of CSE(Cybersecurity) SECE`,

  "os-release": `NAME="SECE Cyber Dept Linux"`,

  filesystem: `Filesystem: SquashFS (read-only, compressed)
Execution: RAM-based live environment
Boot: Initramfs-based live ISO boot
Size: 995 MB`,

  boot: `Boot Architecture:
1. INITRAMFS INITIALIZATION
2. EARLY USERSPACE PREPARATION
3. SQUASHFS LIVE FILESYSTEM
4. SYSTEM INITIALIZATION
5. TTY SESSION`,

  components: `Userspace Components:
- GNU COREUTILS
- GCC
- SYSTEM LIBRARIES (glibc)
- BASH
- SYSTEMD`,

  clear: "",
};

export type TerminalCommandKey = keyof typeof terminalCommands;