<script lang="ts">
    import { onMount } from 'svelte';

    // The day the Colnesider was born
    const launchDate = new Date(2026, 1, 8);

    let siteAge = $state('');

    function updateSiteAge() {
        const now = new Date();

        let years = now.getFullYear() - launchDate.getFullYear();
        let months = now.getMonth() - launchDate.getMonth();
        let days = now.getDate() - launchDate.getDate();

        if (days < 0) {
            months--;
            days += new Date(now.getFullYear(), now.getMonth(), 0).getDate();
        }

        if (months < 0) {
            years--;
            months += 12;
        }

        const parts: string[] = [];

        if (years > 0) {
            parts.push(years + (years === 1 ? ' year' : ' years'));
        }

        if (months > 0) {
            parts.push(months + (months === 1 ? ' month' : ' months'));
        }

        if (days > 0 || parts.length === 0) {
            parts.push(days + (days === 1 ? ' day' : ' days'));
        }

        siteAge = parts.join(', ');
    }

    // Update when loaded and then once an hour
    onMount(() => {
        updateSiteAge();

        const timer = setInterval(updateSiteAge, 60 * 60 * 1000);

        // Stop the timer when the component is removed
        return () => clearInterval(timer);
    });
</script>

{#if siteAge}
    <p>Cluttering up the web for: {siteAge}</p>
{/if}

<style>
    p {
        margin: 0;
        font-style: italic;
        color: inherit;
    }
</style>