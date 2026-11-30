export const pagesPreview = import.meta.env.VITE_GITHUB_PAGES === 'true';
export const publicAsset = path => `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`;
