export const distributionConfig = {
  name: "SECTOR #311",
  version: "v1.0",
  base: "Linux From Scratch",
  interface: "CLI-based TTY session",
  shell: "Bash",
  rootFilesystem: "SquashFS",
  bootMechanism: "Initramfs-based live ISO boot",
  executionMode: "RAM-based live environment",
  isoSize: "995 MB",
  supportedBootModes: "UEFI and Legacy BIOS",
  developmentStage: "Experimental development build",
  downloadUrl: "https://drive.google.com/file/d/1yA7WaP9LwHcDxls2Wx7bAvhYahk2xQhc/view?usp=sharing",
  checksum: null,
  releaseNotesUrl: null,
  department: "Department of CSE (Cybersecurity)",
  college: "Sri Eshwar College of Engineering",
  githubUrl: null,
  documentationUrl: null,
} as const;

export type DistributionConfig = typeof distributionConfig;