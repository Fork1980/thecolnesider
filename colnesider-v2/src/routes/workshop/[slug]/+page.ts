import { error } from '@sveltejs/kit';
import type { PageLoad, EntryGenerator } from './$types';

// Find all my workshop projects
const projects = import.meta.glob<{
    metadata: {
        title: string;
        slug: string;
        category: string;
        image: string;
        description: string;
    };
}>('#lib/projects/*.svx', { eager: true });

// Tell SvelteKit which project pages to build
export const entries: EntryGenerator = () => {
    return Object.values(projects).map(project => ({
        slug: project.metadata.slug
    }));
};

// Find the project requested by the visitor
export const load: PageLoad = ({ params }) => {
    const project = Object.values(projects).find(
        project => project.metadata.slug === params.slug
    );

    if (!project) {
        error(404, 'Workshop project not found');
    }

    return {
        project: project.metadata
    };
};