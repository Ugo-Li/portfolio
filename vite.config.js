import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// Politique de sécurité du contenu : le navigateur n'accepte que les ressources listées ici.
// Elle n'est ajoutée qu'à la version publiée (build), pour ne pas gêner le mode développement.
const csp = [
  "default-src 'self'",
  "script-src 'self'",
  "worker-src 'self' blob:",
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
  "font-src 'self' https://fonts.gstatic.com",
  "img-src 'self' data:",
  "frame-src https://www.youtube-nocookie.com",
  "connect-src 'self' https://formspree.io https://godbolt.org https://wandbox.org",
  "form-action 'self' https://formspree.io",
  "base-uri 'self'",
  "object-src 'none'",
  "upgrade-insecure-requests",
].join("; ");

const securityMeta = () => ({
  name: "security-meta",
  apply: "build",
  transformIndexHtml() {
    return [
      {
        tag: "meta",
        attrs: { "http-equiv": "Content-Security-Policy", content: csp },
        injectTo: "head-prepend",
      },
      {
        tag: "meta",
        attrs: { name: "referrer", content: "strict-origin-when-cross-origin" },
        injectTo: "head",
      },
    ];
  },
});

export default defineConfig({
  base: "/portfolio/",
  plugins: [react(), tailwindcss(), securityMeta()],
});
