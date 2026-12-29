import type { RequestHandler } from './$types';

// Build my sitemap along with the rest of the website
export const prerender = true;

const website = 'https://thecolnesider.com';

// My main pages
const pages = [
    '/',
    '/workshop/',
    '/blog/',
    '/guestbook/',
    '/about/'
];

// Find all my workshop projects
const projects = import.meta.glob<{
    metadata: { slug: string }
}>('/src/lib/projects/*.svx', { eager: true });

// Add each project to the sitemap
const projectPages = Object.values(projects).map(
    (project) => `/workshop/${encodeURIComponent(project.metadata.slug)}/`
);

export const GET: RequestHandler = () => {
    const urls = [...pages, ...projectPages];

    const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((url) => `    <url><loc>${website}${url}</loc></url>`).join('\n')}
</urlset>`;

    return new Response(sitemap, {
        headers: {
            'Content-Type': 'application/xml'
        }
    });
};