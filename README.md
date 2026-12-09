# Pratham Patel · IT, Networking & Systems Portfolio

An IT portfolio with documented university and personal projects in systems administration, networking, cybersecurity, virtualization, and enterprise architecture. [Visit the portfolio](https://pratham-patel.com/).

The site uses React, Vite, Framer Motion, and CSS, with Space Grotesk, Inter, and JetBrains Mono. GitHub Pages serves the static production build.

## Projects

1. [Linux Server Hardening & Security](https://pratham-patel.com/#/projects/linux-server-hardening) · Linux and Apache hardening with access controls, audit tools, and lab verification.
2. [Proxmox Home Lab](https://pratham-patel.com/#/projects/homelab) · Ubuntu and Windows Server guests with Active Directory, DNS, and DHCP.
3. [Network Protocol & Packet Analysis](https://pratham-patel.com/#/projects/network-packet-analysis) · Wireshark analysis of TCP/TLS, DNS, QUIC, and SSH across a VirtualBox lab.
4. [Secure Linux Web Server Deployment](https://pratham-patel.com/#/projects/linux-web-server) · Apache, PHP, MySQL, and phpMyAdmin setup with TLS and service verification.
5. [Linux Administration & Bash Automation](https://pratham-patel.com/#/projects/linux-bash-automation) · Device inventory, report generation, and local log collection. The [Bash project README](public/projects/linux-bash-automation/README.md) documents the original script and lab requirements.
6. [Axon Evidence AI — Enterprise Architecture & Strategy](https://pratham-patel.com/#/projects/axon-evidence-ai) · Independent Wayne State University proposal for digital evidence workflows, cloud architecture, security controls, Power BI reporting, and financial planning.

The portfolio includes project filters, interactive architecture diagrams, zoomable evidence, a terminal, System View, a selectable server rack, and a scroll-linked hardware sequence. Motion-sensitive visitors can use a static hardware view.

## Local development and deployment

```sh
npm ci
npm run dev
npm run build
npm run preview
```

The production build is written to `dist/`. When a release is approved, `npm run deploy` builds and publishes it to the repository’s `gh-pages` branch. The custom domain is carried by `public/CNAME`. See [DEPLOY.md](DEPLOY.md) for the existing GitHub Pages setup.

## Repository structure

```text
src/
  App.jsx               section composition and hash routes
  components/           portfolio sections, case studies, diagrams, evidence
  data/                 project order, facts, and evidence metadata
  styles/               design tokens, interaction styles, responsive layouts
public/
  projects/<slug>/      reviewed screenshots and downloadable project files
  portfolio-share.png  social sharing image
  robots.txt           sitemap declaration
  sitemap.xml          indexable homepage
```

## Evidence and privacy

Store an evidence image in the matching project folder and add its source, caption, description, technology, and alt text to the project’s evidence list. Crop or permanently mask account names, addresses, hardware identifiers, authentication details, session values, and private activity. Review the exported pixels and metadata before adding the image. Keep captures, unapproved academic documents, archives, and raw logs outside `public/` and Git.

The Axon research figures retain their source numbers and paper page references. Financial values and dashboard data are projections or simulations. The [author-approved research paper](public/projects/axon-evidence-ai/research-paper.pdf) includes the full paper and its Works Cited.

## Project search and sharing

Case-study links use the existing `#/projects/<slug>` routes. These links open individual cases in the browser, and the canonical URL, sitemap, and static social card describe the homepage. Fragment URLs share the same initial HTML, so crawlers and social preview services cannot rely on them for independently indexable case studies or separate preview cards. [Google’s URL guidance](https://developers.google.com/search/docs/crawling-indexing/url-structure)

A future release could generate one static HTML case study per project from the same data and publish it at `/projects/<slug>/` alongside the existing assets. Each page would have its own canonical URL, metadata, and sitemap entry. Existing fragment links could continue to resolve for compatibility. The current GitHub Pages publishing branch and custom domain can support this approach. Turning on these paths requires approval for the routing and build changes. [GitHub Pages hosting](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages)
