export const distro = {
  name: "SECTOR #311",
  version: "v1.0",
  downloadUrl:
    "https://drive.google.com/file/d/1yA7WaP9LwHcDxls2Wx7bAvhYahk2xQhc/view?usp=sharing",
  specs: [
    ["Base", "Linux From Scratch"],
    ["Interface", "CLI · TTY session"],
    ["Shell", "Bash"],
    ["Init", "systemd"],
    ["Root FS", "SquashFS"],
    ["Boot", "initramfs live ISO"],
    ["Runtime", "RAM-based live"],
    ["ISO size", "995 MB"],
    ["Firmware", "UEFI + legacy BIOS"],
    ["Stage", "build v1.0"],
  ],
  userspace: [
    ["coreutils", "GNU file & text utilities"],
    ["gcc", "compiler toolchain"],
    ["glibc", "system libraries"],
    ["bash", "interactive shell"],
    ["systemd", "init & service manager"],
  ],
  boot: [
    ["BIOS / UEFI", "firmware hands off to bootloader"],
    ["initramfs", "early userspace is initialised"],
    ["SquashFS", "compressed read-only root is mounted"],
    ["RAM", "system runs fully in memory, no install"],
    ["systemd → TTY", "services start, Bash prompt appears"],
  ],
  dirs: [
    "/", "/bin", "/sbin", "/lib", "/lib64", "/usr", "/etc", "/var", "/home", "/root",
    "/dev", "/proc", "/sys", "/run", "/tmp", "/boot", "/mnt", "/media", "/opt",
  ],
  roadmap: [
    { t: "v1.0", d: "Minimal TTY live system on LFS", done: true },
    { t: "next", d: "Wayland ecosystem + Hyprland compositor", done: false },
    { t: "next", d: "Graphical utilities & desktop functionality", done: false },
    { t: "next", d: "Installation scripts & wider deployment", done: false },
    { t: "next", d: "Optimisation, testing, new features", done: false },
  ],
} as const;
