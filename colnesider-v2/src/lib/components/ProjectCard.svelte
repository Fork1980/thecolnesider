<script lang="ts">
    // The information displayed on each of my project cards
    let { title, slug, category, image, description }: {
        title: string;
        slug: string;
        category: string;
        image: string;
        description: string;
    } = $props();
</script>

<a class="project-card" href="/workshop/{slug}">
    <img src={image} alt={title} loading="lazy" />

    <div class="card-content">
        <span class="category">{category}</span>
        <h3>{title}</h3>
        <p>{description}</p>
        <span class="read-more">View project →</span>
    </div>
</a>

<style>
    /* My workshop project cards */

    .project-card {
        display: flex;
        flex-direction: column;
        height: 100%;
        border: 1px solid var(--divider);
        border-radius: 6px;
        overflow: hidden;
        color: var(--text);
        text-decoration: none;
        transition: box-shadow 0.2s ease;
    }

    .project-card:hover {
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.12);
    }

    .project-card img {
        width: 100%;
        aspect-ratio: 4 / 3;
        object-fit: cover;
    }

    .card-content {
        padding: 1rem;
        flex: 1;
        display: flex;
        flex-direction: column;
    }

    .category {
        font-size: 0.8rem;
        font-style: italic;
        color: var(--accent);
    }

    h3 {
        margin: 0.4rem 0;
        line-height: 1.3;
    }

    p {
        font-size: 0.9rem;
        margin: 0.5rem 0 1rem;
    }

    .read-more {
        margin-top: auto;
        font-size: 0.85rem;
        color: var(--link);
        text-decoration: underline;
    }

    @media (prefers-reduced-motion: reduce) {
        .project-card {
            transition: none;
        }
    }
</style>