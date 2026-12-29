<script lang="ts">
    import ProjectCard from '#lib/components/ProjectCard.svelte';

    // The information stored with each of my projects
    type Project = {
        title: string;
        slug: string;
        category: string;
        image: string;
        description: string;
    };

    // Automatically find all my workshop projects
    const modules = import.meta.glob<{ metadata: Project }>(
        '#lib/projects/*.svx',
        { eager: true }
    );

    const projects = Object.values(modules).map(
        project => project.metadata
    );

    // My reactive workshop controls
    let search = $state('');
    let selectedCategory = $state('All');

    // Automatically find the categories used
    const categories = [
        'All',
        ...new Set(projects.map(project => project.category))
    ];

    // Filter my projects whenever the controls change
    let filteredProjects = $derived(
        projects.filter(project => {
            const searchText = [
                project.title,
                project.description,
                project.category
            ].join(' ').toLowerCase();

            const matchesSearch = searchText.includes(
                search.trim().toLowerCase()
            );

            const matchesCategory =
                selectedCategory === 'All' ||
                project.category === selectedCategory;

            return matchesSearch && matchesCategory;
        })
    );

    // Reset my workshop filters
    function clearFilters() {
        search = '';
        selectedCategory = 'All';
    }
</script>

<h2>The Workshop</h2>

<p class="subtitle">Things made, fixed, rebuilt or rescued</p>

<p>
    All things considered, the dog and I probably spend far too much time in
    the workshop — me tinkering, the dog chewing or destroying something it
    shouldn’t. Anyway… here are a few projects from the aforementioned shop of work.
</p>

<section class="workshop-controls" aria-label="Workshop filters">

    <label for="project-search">Search my projects</label>

    <input
        id="project-search"
        type="search"
        placeholder="Enter a word or phrase..."
        bind:value={search}
    />

    <fieldset>
        <legend>Categories</legend>

        <div class="categories">
            {#each categories as category}
                <label class="category">
                    <input
                        type="radio"
                        name="project-category"
                        value={category}
                        bind:group={selectedCategory}
                    />
                    {category}
                </label>
            {/each}
        </div>
    </fieldset>

    <div class="results">
        <span aria-live="polite">
            Showing {filteredProjects.length} of {projects.length} projects
        </span>

        <button onclick={clearFilters}>Clear filters</button>
    </div>

</section>

<div class="project-grid">
    {#each filteredProjects as project (project.slug)}
        <ProjectCard {...project} />
    {:else}
        <p>No matching projects found.</p>
    {/each}
</div>

<style>
    /* Workshop introduction */

    h2 {
        text-align: center;
        margin-bottom: 0;
    }

    .subtitle {
        text-align: center;
        font-style: italic;
        margin-top: 0;
    }

    /* My workshop search and filter controls */

    .workshop-controls {
        border: 1px solid var(--divider);
        border-radius: 6px;
        padding: 1rem;
        margin: 1.5rem 0;
    }

    label {
        display: block;
        font-size: 0.9rem;
    }

    input[type='search'] {
        width: 100%;
        padding: 0.6rem;
        font: inherit;
        color: var(--text);
        background: var(--background);
        border: 1px solid var(--accent);
        border-radius: 4px;
    }

    fieldset {
        border: 0;
        padding: 0;
        margin: 1rem 0 0;
    }

    legend {
        font-size: 0.9rem;
        margin-bottom: 0.5rem;
    }

    .categories {
        display: flex;
        flex-wrap: wrap;
        gap: 0.5rem 1rem;
    }

    .category {
        display: flex;
        align-items: center;
        gap: 0.25rem;
        cursor: pointer;
    }

    .results {
        display: flex;
        justify-content: space-between;
        align-items: center;
        flex-wrap: wrap;
        gap: 0.5rem;
        margin-top: 1rem;
        font-size: 0.85rem;
    }

    button {
        background: var(--charcoal);
        color: var(--light-text);
        border: 0;
        border-radius: 4px;
        padding: 0.5rem 0.8rem;
        font: inherit;
        cursor: pointer;
    }

    /* My project gallery */

    .project-grid {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 1.25rem;
        margin-bottom: 2rem;
    }

    @media (max-width: 550px) {
        .project-grid {
            grid-template-columns: 1fr;
        }
    }
</style>