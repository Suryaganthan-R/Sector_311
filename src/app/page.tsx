import Image from "next/image";
import { distro } from "@/config/distribution";

const NAV = [
  ["About", "#about"],
  ["Specs", "#specs"],
  ["Boot", "#boot"],
  ["Install", "#install"],
  ["Download", "#download"],
];

const FEATURES = [
  ["Built from scratch", "Assembled with Linux From Scratch. No parent distribution underneath."],
  ["Runs in RAM", "A SquashFS root and initramfs boot a live system with no installation."],
  ["Terminal first", "Boots to a TTY with Bash. No desktop environment, nothing extra."],
  ["UEFI and BIOS", "One ISO that starts on both modern and legacy firmware."],
];

const STEPS = [
  ["Download the ISO", "Get the image from Google Drive (995 MB)."],
  ["Create a VM", "In VirtualBox, add a new machine of type Linux, version Other Linux (64-bit)."],
  ["Attach the image", "Select the ISO as the virtual optical drive. No virtual disk is needed."],
  ["Boot", "Start the machine. SECTOR #311 loads into memory and drops you at a Bash prompt."],
];

function Download({ children }: { children: React.ReactNode }) {
  return (
    <a className="btn primary" href={distro.downloadUrl} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  );
}

export default function Page() {
  return (
    <>
      <header className="nav">
        <div className="wrap">
          <a className="brand" href="#top">
            <Image src="/icon.png" alt="" width={28} height={28} unoptimized />
            {distro.name}
          </a>
          <nav aria-label="Main">
            {NAV.map(([label, href]) => (
              <a key={href} href={href}>{label}</a>
            ))}
          </nav>
        </div>
      </header>

      <main id="top">
        <section className="wrap hero">
          <div>
            <p className="eyebrow">Linux From Scratch · {distro.version}</p>
            <h1>{distro.name}</h1>
            <p className="lead">
              A minimal Linux distribution built from scratch. It boots from a live ISO, runs entirely
              in memory and takes you straight to the shell.
            </p>
            <div className="actions">
              <Download>Download {distro.version}</Download>
              <a className="btn" href="#install">Installation guide</a>
            </div>
            <p className="meta">995 MB · live ISO · UEFI + legacy BIOS</p>
          </div>
          <Image className="tux" src="/logo.png" alt="SECTOR #311 badge" width={1254} height={1254} preload />
        </section>

        <section className="wrap">
          <blockquote className="motto">
            <p>
              Linux of the <b>SECE</b>. By the <b>SECE</b>. For the <b>SECE</b>.
            </p>
            <cite>Sri Eshwar&rsquo;s Linux Distribution</cite>
          </blockquote>
        </section>

        <section id="about" className="wrap">
          <h2>About</h2>
          <p className="sub">Intentionally small, so every part of the system can be understood.</p>
          <div className="cards">
            {FEATURES.map(([title, text]) => (
              <article key={title} className="card">
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="specs" className="wrap">
          <h2>Specifications</h2>
          <p className="sub">What ships in the {distro.version} image.</p>
          <div className="columns">
            <dl className="card table">
              {distro.specs.map(([k, v]) => (
                <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
              ))}
            </dl>
            <dl className="card table">
              {distro.userspace.map(([k, v]) => (
                <div key={k}><dt><code>{k}</code></dt><dd>{v}</dd></div>
              ))}
            </dl>
          </div>
        </section>

        <section id="boot" className="wrap">
          <h2>Boot process</h2>
          <p className="sub">From firmware to prompt.</p>
          <ol className="steps five">
            {distro.boot.map(([title, text]) => (
              <li key={title} className="card">
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ol>
        </section>

        <section id="install" className="wrap">
          <h2>Installation guide</h2>
          <p className="sub">Run it as a live system inside VirtualBox.</p>
          <ol className="steps">
            {STEPS.map(([title, text]) => (
              <li key={title} className="card">
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ol>
          <p className="notice">
            <strong>Development build.</strong> Test inside VirtualBox only. Do not flash it to a USB
            drive or run it on physical hardware. Changes are lost on reboot unless persistence is
            configured.
          </p>
        </section>

        <section id="download" className="wrap">
          <div className="card cta">
            <h2>Get {distro.name}</h2>
            <p className="sub">ISO {distro.version} · 995 MB · hosted on Google Drive</p>
            <Download>Download ISO</Download>
          </div>
        </section>
      </main>

      <footer>
        <div className="wrap">
          <p>{distro.name} — Department of CSE (Cybersecurity), Sri Eshwar College of Engineering</p>
          <p>
            <a href="https://github.com/Suryaganthan-R/Sector_311">Source on GitHub</a>
          </p>
        </div>
      </footer>
    </>
  );
}
