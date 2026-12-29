<script lang="ts">
    import { onMount } from 'svelte';

    let today = $state(new Date());

    const names = [
        'January', 'February', 'March', 'April',
        'May', 'June', 'July', 'August',
        'September', 'October', 'November', 'December'
    ];

    let month = $derived(today.getMonth());

    // The four seasons Willie can experience
    type Season = 'winter' | 'spring' | 'summer' | 'autumn';

    // Work out the current season
    let season: Season = $derived(
        month === 11 || month <= 1 ? 'winter' :
        month <= 4 ? 'spring' :
        month <= 7 ? 'summer' : 'autumn'
    );

    // Willie's seasonal wardrobe
    let sprite = $derived(
        month === 11 ? 'xmas_willie.jpg' :
        season === 'winter' ? 'winter_wj.jpg' :
        season === 'spring' ? 'spring_wj.jpg' :
        season === 'summer' ? 'summa_wj.jpg' :
        'aut_wj.jpg'
    );

    const icons = {
        winter: '❄️',
        spring: '🌧',
        summer: '☀️',
        autumn: '🍂'
    };

    // Willie's thoughts on the seasons
    let captions = $derived({
        winter: month === 11
            ? 'Willie-Joe is feeling festive.'
            : 'Willie-Joe loves winter.',
        spring: 'Willie-Joe tolerates the drizzle.',
        summer: "Willie-Joe does not like heat. He's off for a swim.",
        autumn: 'Willie-Joe approves of autumn.'
    });

    // Work out how far Willie has travelled this year
    let progress = $derived.by(() => {
        const year = today.getFullYear();
        const start = new Date(year, 0, 1).getTime();
        const end = new Date(year + 1, 0, 1).getTime();

        return Math.min(1, Math.max(0,
            (today.getTime() - start) / (end - start)
        ));
    });

    // Willie's weather
    type Particle = {
        left: number;
        duration: number;
        delay: number;
    };

    let snowflakes = $state<Particle[]>([]);
    let raindrops = $state<Particle[]>([]);

    function createParticles(
        count: number,
        duration: number,
        variation: number
    ): Particle[] {
        return Array.from({ length: count }, () => ({
            left: Math.random() * 100,
            duration: duration + Math.random() * variation,
            delay: Math.random() * 5
        }));
    }

    // Keep Willie up to date
    onMount(() => {
        today = new Date();

        snowflakes = createParticles(25, 5, 6);
        raindrops = createParticles(18, 6, 4);

        const timer = setInterval(() => {
            today = new Date();
        }, 60 * 1000);

        return () => clearInterval(timer);
    });
</script>

<div
    class={{
        'year-widget': true,
        'winter-mode': season === 'winter',
        'spring-mode': season === 'spring'
    }}
>
    <div class="month-row">
        <div class="month-box">{names[month]}</div>

        <div class="season-icon" aria-hidden="true">
            {icons[season]}
        </div>
    </div>

    <div class="year-line">
        {#if season === 'winter'}
            <div class="weather" aria-hidden="true">
                {#each snowflakes as flake}
                    <div
                        class="snowflake"
                        style:left="{flake.left}%"
                        style:animation-duration="{flake.duration}s"
                        style:animation-delay="{flake.delay}s"
                    ></div>
                {/each}
            </div>
        {/if}

        {#if season === 'spring'}
            <div class="weather" aria-hidden="true">
                {#each raindrops as drop}
                    <div
                        class="raindrop"
                        style:left="{drop.left}%"
                        style:animation-duration="{drop.duration}s"
                        style:animation-delay="{drop.delay}s"
                    ></div>
                {/each}
            </div>
        {/if}

        <img
            class="willie"
            src="/images/willie/{sprite}"
            alt="Willie Joe walking through the year"
            style:left="calc((100% - 42px) * {progress})"
        />
    </div>

    <div class="season-caption">
        {captions[season]}
    </div>
</div>

<div class="willie-intro">
    <p>
        Meet <strong>Willie Joe</strong>, The Colnesider's resident sprite.
        He wanders through the seasons while keeping an eye on the
        latest happenings.
    </p>
</div>

<style>
    /* Willie's home */

    .year-widget {
        max-width: 520px;
        margin: 30px auto 10px;
        padding: 30px 22px 34px;
        border: 2px solid #222;
        border-radius: 14px;
        background: var(--background);
        box-shadow: 0 6px 18px rgba(0, 0, 0, 0.08);
        transition: background 0.6s ease;
    }

    /* Seasonal colours */

    .winter-mode {
        background: #666;
        color: white;
    }

    .spring-mode {
        background: #f1f5ef;
    }

    /* Month and season */

    .month-row {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 72px;
    }

    .month-box {
        font-weight: bold;
    }

    .season-icon {
        width: 34px;
        height: 34px;
        border: 1px solid currentColor;
        border-radius: 8px;
        display: flex;
        align-items: center;
        justify-content: center;
    }

    /* Willie's journey through the year */

    .year-line {
        position: relative;
        height: 4px;
        background: #222;
        border-radius: 2px;
        margin: 18px 6px 0;
    }

    .willie {
        position: absolute;
        bottom: 4px;
        width: 42px;
        margin: 0;
        image-rendering: pixelated;
        transition: left 0.8s ease;
    }

    .season-caption {
        margin-top: 0.75rem;
    }

    /* Willie's weather */

    .weather {
        position: absolute;
        inset: -90px 0 0;
        pointer-events: none;
        overflow: hidden;
    }

    /* Winter snow */

    .snowflake {
        position: absolute;
        top: -10px;
        width: 6px;
        height: 6px;
        background: white;
        opacity: 0.7;
        animation: fall linear infinite;
    }

    .snowflake::before,
    .snowflake::after {
        content: "";
        position: absolute;
        inset: 0;
        background: white;
    }

    .snowflake::before {
        transform: rotate(60deg);
    }

    .snowflake::after {
        transform: rotate(120deg);
    }

    @keyframes fall {
        to {
            transform: translateY(110px) translateX(6px);
            opacity: 0.2;
        }
    }

    /* Spring drizzle */

    .raindrop {
        position: absolute;
        top: -10px;
        width: 2px;
        height: 10px;
        background: rgba(120, 160, 180, 0.45);
        border-radius: 2px;
        opacity: 0.5;
        animation: drizzle-fall linear infinite;
    }

    @keyframes drizzle-fall {
        to {
            transform: translateY(110px) translateX(2px);
            opacity: 0.15;
        }
    }

    /* Meet Willie Joe */

    .willie-intro {
        max-width: 520px;
        margin: 10px auto 6px;
        font-size: 0.95rem;
        text-align: center;
        opacity: 0.75;
    }

    /* Respect users who prefer less movement */

    @media (prefers-reduced-motion: reduce) {
        .weather {
            display: none;
        }

        .willie,
        .year-widget {
            transition: none;
        }
    }
</style>