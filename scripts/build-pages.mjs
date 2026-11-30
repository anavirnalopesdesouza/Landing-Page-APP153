import { build } from 'vite';

process.env.VITE_GITHUB_PAGES = 'true';
process.env.VITE_BASE_PATH ||= '/Landing-Page-APP153/';
await build({build:{outDir:'dist-pages'}});
