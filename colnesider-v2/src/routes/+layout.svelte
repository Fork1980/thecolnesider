<script lang="ts">
    import '../app.css';
    import favicon from '#lib/assets/favicon.svg';
    import type { LayoutProps } from './$types';

    // my first Svelte component!
    import SiteAge from '#lib/components/SiteAge.svelte';

    let { children }: LayoutProps = $props();

    // Controls whether my privacy text is shown
    let showPrivacy = $state(false);
</script>

<svelte:head>
    <link rel="icon" href={favicon} />
    <title>The Colnesider.com</title>
</svelte:head>

<header>
    <div class="header-inner">
        <h1>THE COLNESIDER<sup>2.0</sup></h1>

        <nav aria-label="Main navigation">
            <a href="/">Home</a>
            <a href="/workshop">Workshop</a>
            <a href="/blog">Blog</a>
            <a href="/guestbook">Guestbook</a>
            <a href="/about">About</a>
        </nav>
    </div>
</header>

<main>
    {@render children()}
</main>

<footer>
    {#if showPrivacy}
        <p class="privacy-text">
            Nice to know 👍 the Colnesider is a personal website. I don't use advertising,
            visitor analytics or tracking tools. The site is hosted by GitHub Pages, which records 
            IP addresses for security purposes. Guestbook messages are entirely voluntary, 
            handled via Formspree and aren't published automatically.



        </p>
    {/if}

    <div class="footer-inner">
        <p>
            &copy; Paul Newland {new Date().getFullYear()} ·
            <button
                class="privacy-button"
                aria-expanded={showPrivacy}
                onclick={() => showPrivacy = !showPrivacy}
            >
                Privacy
            </button>
        </p>

        <SiteAge />
    </div>
</footer>

<style>
    /* Newlands charcoal header */

    header {
        background-color: var(--charcoal);
        color: var(--light-text);
    }

    .header-inner {
        max-width: 1100px;
        margin: 0 auto;
        padding: 1rem 1.5rem;
        display: flex;
        justify-content: space-between;
        align-items: center;
        flex-wrap: wrap;
        gap: 1rem;
    }

    header h1 {
        margin: 0;
        font-size: 1.1rem;
        letter-spacing: 1px;
    }

    /* Main navigation */

    nav {
        display: flex;
        flex-wrap: wrap;
        gap: 1.2rem;
    }

    nav a {
        color: var(--light-text);
        text-decoration: none;
    }

    nav a:hover {
        text-decoration: underline;
    }

    /* Keep the main content in a readable column */

    main {
        max-width: 720px;
        width: 100%;
        margin: 0 auto;
        padding: 1rem 1.25rem;
        flex: 1;
    }

    /* Newlands charcoal footer */

footer {
    background-color: var(--charcoal);
    color: var(--light-text);
    font-size: 0.85rem;
}

.footer-inner {
    max-width: 1100px;
    margin: 0 auto;
    padding: 0.75rem 1.5rem;
    display: flex;
    justify-content: space-between;
    align-items: center;
    flex-wrap: wrap;
    gap: 0.5rem;
}

.footer-inner p {
    margin: 0;
}
    /* Privacy disclaimer */

    .privacy-button {
        background: none;
        border: none;
        padding: 0;
        font: inherit;
        color: inherit;
        text-decoration: underline;
        cursor: pointer;
    }

    .privacy-text {
        max-width: 65ch;
        margin: 0 auto 1rem;
    }
</style>