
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
    This site started out as a bit of fun – somewhere to practise my coding
    and showcase the odd workshop project. Now the site is up and running,
    any projects I feel like documenting will be put here.
</p>

<p>
    I used to put this sort of stuff on Facebook, whilst spending an
    inordinate amount of time mindlessly scrolling through other stuff.
</p>

<p>
    I’d quite like to make better use of my time in 2027, so I’ve set
    myself a little challenge – no more than 24 hours on social media
    for the entire year. Apparently, the average person in my age group
    spends over 300 hours a year on Facebook and Messenger alone –
    nearly 13 full days! Anyway, we’ll see how I get on.
</p>

<p>
    On the subject of time-wasting (and to borrow a favourite expression
    of an old maths teacher of mine who took great delight in berating
    his middle-of-the-road students), use the calculator below to find
    out whether you're a <strong>"WASTER"!</strong> (Of time, that is.)
</p>
</div>

<p>
    On the subject of time-wasting (and to borrow a favourite expression
    of an old maths teacher of mine who took great delight in
    berating his middle-of-the-road students),
    use the calculator below to find out whether you're a
    <strong>"WASTER"!</strong> (Of time, that is.)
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
