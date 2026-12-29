<script lang="ts">
    import favicon from '#lib/assets/favicon.svg';
    import type { LayoutProps } from './$types';

    let { children }: LayoutProps = $props();
</script>

<svelte:head>
    <link rel="icon" href={favicon} />
    <title>The Colnesider.com</title>
</svelte:head>

<header>
    <h1>The Colnesider.com</h1>
    <p>Newland's small corner of the web!</p>

    <nav aria-label="Main navigation">
        <a href="/">Home</a>
        <a href="/blog">Blog</a>
        <a href="/workshop">Workshop</a>
        <a href="/guestbook">Guestbook</a>
    </nav>
</header>

<main>
    {@render children()}
</main>

<footer>
    <p>The Colnesider &copy; {new Date().getFullYear()}</p>
</footer>