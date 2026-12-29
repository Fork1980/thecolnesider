<script lang="ts">
    import type { Component } from 'svelte';
    import type { PageProps } from './$types';

    let { data }: PageProps = $props();

    // Load my workshop articles
    const projects = import.meta.glob<{
        default: Component;
        metadata: { slug: string };
    }>('#lib/projects/*.svx', { eager: true });

    // Find the article for the current project
    let Article = $derived(
        Object.values(projects).find(
            project => project.metadata.slug === data.project.slug
        )?.default
    );
</script>

<svelte:head>
    <title>{data.project.title} · The Colnesider</title>
</svelte:head>

<a class="back-link" href="/workshop">← Back to workshop</a>

<h2>{data.project.title}</h2>

<p class="category">{data.project.category}</p>

<article class="project-article">
    {#if Article}
        <Article />
    {/if}
</article>

<a class="back-link" href="/workshop">← Back to workshop</a>

<style>
    /* My individual workshop project pages */

    h2 {
        margin-bottom: 0;
    }

    .category {
        font-style: italic;
        color: var(--accent);
        margin-top: 0;
    }

    .back-link {
        display: inline-block;
        margin: 1rem 0;
        font-size: 0.9rem;
    }

    .project-article {
        border-top: 1px solid var(--divider);
        padding-top: 1rem;
    }

    /* My project photograph galleries */

    .project-article :global(.project-gallery) {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 1rem;
        margin: 1.5rem 0;
    }

    .project-article :global(figure) {
        margin: 1.5rem 0;
    }

    .project-article :global(.project-gallery figure) {
        margin: 0;
    }

    .project-article :global(img) {
        display: block;
        width: 100%;
        height: auto;
        border-radius: 4px;
    }

    .project-article :global(figcaption) {
        font-size: 0.85rem;
        font-style: italic;
        margin-top: 0.5rem;
    }

    .project-article :global(h2) {
        margin-top: 2rem;
    }

    /* Single column photographs on smaller screens */

    @media (max-width: 550px) {
        .project-article :global(.project-gallery) {
            grid-template-columns: 1fr;
        }
    }
</style>