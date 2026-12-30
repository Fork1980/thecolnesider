
<script lang="ts">
    import type { Component } from 'svelte';
    import WillieJoe from '#lib/components/WillieJoe.svelte';

    // The information each of my blog entries contains
    type BlogPost = {
        default: Component;
        metadata: {
            title: string;
            date: string;
            category: string;
            tags: string[];
            location: string;
        };
    };

    // Load my blog entries as Svelte components
    const modules = import.meta.glob<BlogPost>('#lib/posts/*.svx', {
        eager: true
    });

    // Also load the original text so I can search the contents
    const rawPosts = import.meta.glob<string>('#lib/posts/*.svx', {
        query: '?raw',
        import: 'default',
        eager: true
    });

    // Combine the components and their searchable text
    const posts = Object.entries(modules).map(([path, post]) => ({
        ...post,
        path,
        searchText: [
            post.metadata.title,
            post.metadata.category,
            ...post.metadata.tags,
            post.metadata.location,
            rawPosts[path] ?? ''
        ].join(' ').toLowerCase()
    }));

    // My reactive blog controls
    let search = $state('');
    let selectedCategory = $state('All');
    let selectedMonth = $state('all');
    let sortOrder = $state('newest');

    // Automatically find the categories used in my blog
    const categories = [
        'All',
        ...new Set(posts.map(post => post.metadata.category))
    ];

    // Automatically generate my monthly archive
    const months = [
        ...new Set(posts.map(post => post.metadata.date.slice(0, 7)))
    ].sort().reverse();

    // Filter and sort whenever one of my controls changes
    let filteredPosts = $derived(
        posts
            .filter(post => {
                const matchesSearch = post.searchText.includes(
                    search.trim().toLowerCase()
                );

                const matchesCategory =
                    selectedCategory === 'All' ||
                    post.metadata.category === selectedCategory;

                const matchesMonth =
                    selectedMonth === 'all' ||
                    post.metadata.date.startsWith(selectedMonth);

                return matchesSearch && matchesCategory && matchesMonth;
            })
            .sort((a, b) =>
                sortOrder === 'newest'
                    ? b.metadata.date.localeCompare(a.metadata.date)
                    : a.metadata.date.localeCompare(b.metadata.date)
            )
    );

    // Display my dates in UK format
    function formatDate(date: string) {
        return new Date(date).toLocaleDateString('en-GB', {
            day: 'numeric',
            month: 'long',
            year: 'numeric',
            timeZone: 'UTC'
        });
    }

    // Give my archive months readable names
    function formatMonth(month: string) {
        return new Date(`${month}-01`).toLocaleDateString('en-GB', {
            month: 'long',
            year: 'numeric',
            timeZone: 'UTC'
        });
    }

    // Reset all my blog controls
    function clearFilters() {
        search = '';
        selectedCategory = 'All';
        selectedMonth = 'all';
        sortOrder = 'newest';
    }
</script>

<WillieJoe />

<h2>Blog</h2>

<p>My alternative to a certain 'what's on your mind' prompt!</p>

<section class="blog-controls" aria-label="Blog filters">

    <label for="search">Search my blog</label>
    <input
        id="search"
        type="search"
        placeholder="Enter a word or phrase..."
        bind:value={search}
    />

    <div class="dropdowns">
        <div>
            <label for="sort">Sort</label>
            <select id="sort" bind:value={sortOrder}>
                <option value="newest">Newest first</option>
                <option value="oldest">Oldest first</option>
            </select>
        </div>

        <div>
            <label for="archive">Archive</label>
            <select id="archive" bind:value={selectedMonth}>
                <option value="all">All months</option>

                {#each months as month}
                    <option value={month}>
                        {formatMonth(month)}
                    </option>
                {/each}
            </select>
        </div>
    </div>

    <fieldset>
        <legend>Categories</legend>

        <div class="categories">
            {#each categories as category}
                <label class="category">
                    <input
                        type="radio"
                        name="category"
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
            Showing {filteredPosts.length} of {posts.length} entries
        </span>

        <button onclick={clearFilters}>Clear filters</button>
    </div>
</section>

<p class="blog-hint">Click on a blog entry to open or close it.</p>

<!-- Keep my entries closed until somebody wants to read them -->

{#each filteredPosts as post (post.path)}
    <article>
        <details>
            <summary>
                <span class="post-date">
                    {formatDate(post.metadata.date)}
                </span>

                <span class="post-title">
                    {post.metadata.title}
                </span>
            </summary>

            <div class="post-content">
                <post.default />

                <p class="post-location">
                    📍 Posted from {post.metadata.location}
                </p>
            </div>
        </details>
    </article>
{:else}
    <p>No matching blog entries found.</p>
{/each}

<style>
    /* My blog search and filter controls */

    .blog-controls {
        border: 1px solid var(--divider);
        border-radius: 6px;
        padding: 1rem;
        margin: 1.5rem 0;
    }

    label {
        display: block;
        font-size: 0.9rem;
    }

    input[type='search'],
    select {
        width: 100%;
        padding: 0.6rem;
        font: inherit;
        color: var(--text);
        background: var(--background);
        border: 1px solid var(--accent);
        border-radius: 4px;
    }

    .dropdowns {
        display: flex;
        flex-wrap: wrap;
        gap: 1rem;
        margin: 1rem 0;
    }

    .dropdowns > div {
        flex: 1 1 140px;
    }

    fieldset {
        border: 0;
        padding: 0;
        margin: 0;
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

    /* A little instruction for my readers */

    .blog-hint {
        font-size: 0.85rem;
        font-style: italic;
        margin-bottom: 1rem;
    }

    /* Keep my blog entries nice and compact */

    article {
        border-top: 1px solid var(--divider);
        padding: 0.9rem 0;
    }

    /* Click the heading to open or close an entry */

    summary {
        cursor: pointer;
        padding: 0.4rem 0;
    }

    /* Make it clear which entry has keyboard focus */

    summary:focus-visible {
        outline: 2px solid var(--accent);
        outline-offset: 4px;
    }

    .post-date {
        font-size: 0.85rem;
        font-weight: normal;
    }

    .post-title {
        display: block;
        font-size: 1.25rem;
        font-weight: bold;
        margin: 0.4rem 0 0 1rem;
    }

    /* Give the expanded entry a little breathing room */

    .post-content {
        padding-top: 1rem;
    }

    .post-location {
        font-size: 0.9rem;
        font-style: italic;
    }
</style>
