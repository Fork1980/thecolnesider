
<script lang="ts">
    // My little calculator for the time wasters!
    import ScrollCalculator from '#lib/components/ScrollCalculator.svelte';
</script>

<svelte:head>
    <title>About · The Colnesider</title>
</svelte:head>

<h2>What is all this anyway?</h2>

<div class="memory">
    <figure class="no-like">
        <img
            src="/images/about/no-like.png"
            alt="A thumbs-up crossed out in red"
        />
    </figure>

    <p>
        This site started out as a bit of fun, somewhere to practise my coding
        and showcase the odd workshop project. It’s also turned into a good
        way to step away from the not-so-social ‘social media’ platforms
        like Facebook. It’s mad to think I’ve spent over ten years on there
        posting and doom-scrolling – I’d hate to think how much time
        I’ve wasted!
    </p>
</div>

<p>
    On the subject of time-wasting (and to borrow a favourite expression
    of an old maths teacher of mine who took great delight in
    berating his middle-of-the-road students),
    use the calculator below to find out whether you're a
    <strong>WASTER!</strong> (Of time, that is.)
</p>

<ScrollCalculator />

<style>
    /* My page heading */

    h2 {
        text-align: center;
        margin-bottom: 1.5rem;
    }

    /* No thumbs-up required, thank you very much */

    .no-like {
        float: right;
        width: 110px;
        margin: 0.2rem 0 0.75rem 1.2rem;
    }

    .no-like img {
        display: block;
        width: 100%;
        height: auto;
        margin: 0;
    }

    /* Keep my introduction and picture together */

    .memory {
        display: flow-root;
        margin-bottom: 0.8rem;
    }

    .memory p:first-of-type {
        margin-top: 0;
    }

    /* Don't squash everything up on a phone */

    @media (max-width: 500px) {
        .no-like {
            width: 80px;
        }
    }
</style>
