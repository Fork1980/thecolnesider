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
        This website started out as a bit of fun but has gradually morphed
        into a way of getting away from the frenetic (and rather addictive)
        habit of mindlessly scrolling through social media.
    </p>

    <p>
        The one thing I really enjoyed about platforms like Facebook was
        documenting the things I'd made, but I don't need a thumbs-up
        to keep me doing that.
    </p>

    <p>
        When I actually looked at how I was using social media and how
        much time I was wasting, the drawbacks soon outweighed the benefits.
    </p>

    <p>
        So, if I've made something, done something interesting or simply
        have something I fancy sharing online, it'll be here.
    </p>
</div>

<p>
    To borrow a favourite expression from an old maths teacher who
    took great delight in berating his middle-of-the-road students,
    use the calculator below to find out whether you're a
    <strong>WASTER!</strong> (Of time, that is.)
</p>

<ScrollCalculator />

<h3>A bit about me...</h3>

<p>
    I've always messed around with computers. Some of my earliest
    memories involve playing Pac-Man and Space Invaders on an Atari
    2600 with my older brothers. Great times!
</p>

<div class="memory">
    <div class="pictures left">
        <figure>
            <a href="/images/about/ant-attack.png" target="_blank" rel="noopener">
                <img
                    src="/images/about/ant-attack.png"
                    alt="Ant Attack on the ZX Spectrum"
                    loading="lazy"
                />
            </a>
            <figcaption>Ant Attack</figcaption>
        </figure>
    </div>

    <p>
        Then came a Sinclair ZX Spectrum with a Kempston joystick
        interface (<em>oooh, get me!</em>).
        Anyone remember <em>Ant Attack</em>?
    </p>

    <p>
        Around the same time, I was given a little wooden toolbox for
        my birthday. Forty-odd years later, I'm still messing around
        with computers and making things out of wood
        (creature of habit, it seems).
    </p>
</div>

<div class="memory">
    <div class="pictures right pair">
        <figure>
            <a href="/images/about/workbench.png" target="_blank" rel="noopener">
                <img
                    src="/images/about/workbench.png"
                    alt="Commodore Amiga Workbench"
                    loading="lazy"
                />
            </a>
            <figcaption>Amiga Workbench</figcaption>
        </figure>

        <figure>
            <a href="/images/about/shaolin.png" target="_blank" rel="noopener">
                <img
                    src="/images/about/shaolin.png"
                    alt="Chambers of Shaolin gameplay"
                    loading="lazy"
                />
            </a>
            <figcaption>Chambers of Shaolin</figcaption>
        </figure>
    </div>

    <p>
        Next came the Commodore Amiga 500
        (<em>Chambers of Shaolin</em> — bloody loved that game!)
        and a Super Nintendo phase.
    </p>
</div>

<div class="memory">
    <div class="pictures left">
        <figure>
            <a href="/images/about/wooden-mario.png" target="_blank" rel="noopener">
                <img
                    src="/images/about/wooden-mario.png"
                    alt="My handmade wooden Super Mario characters"
                    loading="lazy"
                />
            </a>
            <figcaption>Wooden Mario and chums</figcaption>
        </figure>
    </div>

    <p>
        What's that you say? Have I made a wooden Mario, Luigi,
        Piranha Plant and mushroom? Of course I have!
    </p>

    <p>
        Eventually came an old 286 office PC with a green-screen
        monitor and a ridiculously large Fujitsu DPL24C
        colour dot-matrix printer.
    </p>
</div>

<p>
    I still remember excitedly cycling home with Windows 95
    (in no way influenced by certain executives sweating
    profusely and dancing around on stage in ill-fitting polo shirts)
    and Encarta 95. That Encarta introduction —
    <em>if you know, you know.</em>
</p>

<p>
    By 1997, I'd built my own Pentium PC in an enormous old
    server tower, only to be outdone a few years later by
    my mate Mike and his custom-specced Dell.
</p>

<p>Them's the days!</p>

<h3>Still tinkering...</h3>

<p>
    I'm currently in the final year of my Computing and IT degree
    with the Open University. Whilst I enjoy the practical coding
    tasks, I've found I really enjoy systems thinking so plan to
    couple this with the creation of a machine inspection app
    that I'll develop to inspect and record the state of the
    school's Design, Technology and Engineering machinery
    within the department where I work.
</p>

<style>
    /* My page headings */

    h2 {
        text-align: center;
        margin-bottom: 1.5rem;
    }

    h3 {
        margin-top: 2rem;
        padding-bottom: 0.4rem;
        border-bottom: 1px solid var(--divider);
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

    /* Keep each memory and its pictures together */

    .memory {
        display: flow-root;
        margin-bottom: 0.8rem;
    }

    .memory p:first-of-type {
        margin-top: 0;
    }

    /* A few pictures from the good old days */

    .pictures {
        display: flex;
        gap: 0.6rem;
        width: 155px;
    }

    .pictures.pair {
        width: 245px;
        max-width: 45%;
    }

    /* Let the text wrap around my pictures */

    .left {
        float: left;
        margin: 0.2rem 1.2rem 0.6rem 0;
    }

    .right {
        float: right;
        margin: 0.2rem 0 0.6rem 1.2rem;
    }

    figure {
        flex: 1;
        min-width: 0;
        margin: 0;
    }

    .pictures img {
        display: block;
        width: 100%;
        height: auto;
        max-height: 145px;
        object-fit: contain;
        margin: 0;
        border-radius: 4px;
        transition: opacity 0.2s ease;
    }

    .pictures a:hover img {
        opacity: 0.8;
    }

    figcaption {
        margin-top: 0.3rem;
        font-size: 0.75rem;
        text-align: center;
        font-style: italic;
    }

    /* Don't squash everything up on a phone */

    @media (max-width: 500px) {
        .pictures,
        .pictures.pair {
            float: none;
            max-width: 100%;
            margin: 0 auto 1rem;
        }

        .no-like {
            width: 80px;
        }
    }

    /* For people who prefer less movement */

    @media (prefers-reduced-motion: reduce) {
        .pictures img {
            transition: none;
        }
    }
</style>