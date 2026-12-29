

<script lang="ts">
    // How many hours are we wasting each day?
    let hours = $state(2);

    // Work out where all that time goes
    let weeklyHours = $derived(hours * 7);
    let yearlyHours = $derived(hours * 365);
    let yearlyDays = $derived(yearlyHours / 24);
    let tenYearDays = $derived(yearlyDays * 10);

    // Assuming eight hours of sleep each night
    let wakingPercentage = $derived((hours / 16) * 100);

    // Stokes' verdict!
    let verdict = $derived(
        hours === 0 ? 'OUTSTANDING!' :
        hours <= 0.25 ? 'NOT BAD!' :
        hours <= 0.5 ? 'ROOM FOR IMPROVEMENT!' :
        hours < 1 ? 'SEE ME AFTER CLASS!' :
        hours < 2 ? 'WASTER!' :
        hours < 4 ? 'ABSOLUTE WASTER!' :
        'CARD CARRYING, OCEAN GOING, PIG-IRONED -WILLED PROFESSIONAL WASTER!'
    );
</script>

<section class="calculator">
    <h3>The WASTER Calculator</h3>

    <label for="scroll-hours">
        How much time do you spend scrolling each day?
    </label>

    <p class="daily-hours">{hours.toFixed(2).replace(/\.?0+$/, '')} hours per day</p>

    <input
        id="scroll-hours"
        type="range"
        min="0"
        max="8"
        step="0.25"
        bind:value={hours}
    />

    <div class="scale" aria-hidden="true">
        <span>0</span>
        <span>2h</span>
        <span>4h</span>
        <span>6h</span>
        <span>8h</span>
    </div>

    <div class="results">
        <div>
            <span>Hours per week</span>
            <strong>{weeklyHours.toFixed(1)}</strong>
        </div>

        <div>
            <span>Hours per year</span>
            <strong>{yearlyHours.toFixed(0)}</strong>
        </div>

        <div>
            <span>Entire days per year</span>
            <strong>{yearlyDays.toFixed(1)}</strong>
        </div>

        <div>
            <span>Entire days over 10 years</span>
            <strong>{tenYearDays.toFixed(1)}</strong>
        </div>
    </div>

    <p class="percentage-label">
        Percentage of your waking life
    </p>

    <div
        class="progress-track"
        role="progressbar"
        aria-label="Percentage of waking life spent scrolling"
        aria-valuenow={wakingPercentage}
        aria-valuemin={0}
        aria-valuemax={100}
    >
        <div
            class="progress-fill"
            style:width={`${wakingPercentage}%`}
        ></div>
    </div>

    <p class="percentage">{wakingPercentage.toFixed(1)}%</p>

    <p class="small-print">
        Assuming eight hours of sleep per night.
    </p>

    <div class="verdict">
        <p>Mr. Stokes' verdict is...</p>
        <strong>{verdict}</strong>
    </div>

    <button onclick={() => hours = 0}>
        Reset calculator
    </button>

    <p class="disclaimer">
        Please note: time spent browsing The Colnesider
        should not be included in your calculations,
        as this is clearly an outstanding use of your time. :^)
    </p>
</section>

<style>
    .calculator {
        max-width: 550px;
        margin: 2rem auto;
        padding: 1.5rem;
        border: 1px solid var(--divider);
        border-radius: 6px;
    }

    h3 {
        text-align: center;
        margin-top: 0;
        font-size: 1.4rem;
    }

    label {
        display: block;
        text-align: center;
    }

    .daily-hours {
        font-size: 1.5rem;
        font-weight: bold;
        text-align: center;
        margin: 0.75rem 0;
    }

    input[type="range"] {
        width: 100%;
        accent-color: var(--charcoal);
        cursor: pointer;
    }

    .scale {
        display: flex;
        justify-content: space-between;
        font-size: 0.8rem;
        color: var(--accent);
    }

    .results {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 1rem;
        padding: 1.25rem 0;
        margin: 1rem 0;
        border-top: 1px solid var(--divider);
        border-bottom: 1px solid var(--divider);
    }

    .results div {
        text-align: center;
    }

    .results span {
        display: block;
        font-size: 0.85rem;
    }

    .results strong {
        display: block;
        font-size: 1.8rem;
    }

    .percentage-label {
        margin-bottom: 0.5rem;
        text-align: center;
    }

    .progress-track {
        height: 16px;
        background: var(--divider);
        border-radius: 4px;
        overflow: hidden;
    }

    .progress-fill {
        height: 100%;
        background: #8c5141;
        transition: width 0.15s ease;
    }

    .percentage {
        text-align: center;
        font-weight: bold;
        font-size: 1.4rem;
        margin: 0.5rem 0;
    }

    .small-print {
        font-size: 0.8rem;
        text-align: center;
    }

    .verdict {
        margin: 1.25rem 0;
        padding: 1rem;
        background: var(--charcoal);
        color: var(--light-text);
        text-align: center;
        border-radius: 4px;
    }

    .verdict p {
        margin: 0 0 0.5rem;
        font-size: 0.85rem;
    }

    .verdict strong {
        font-size: 1.4rem;
    }

    button {
        display: block;
        margin: 1rem auto;
        padding: 0.5rem 1rem;
        background: transparent;
        color: var(--text);
        border: 1px solid var(--accent);
        border-radius: 4px;
        font: inherit;
        cursor: pointer;
    }

    button:hover {
        background: var(--charcoal);
        color: var(--light-text);
    }

    .disclaimer {
        font-size: 0.85rem;
        font-style: italic;
        text-align: center;
        margin-bottom: 0;
    }

    @media (prefers-reduced-motion: reduce) {
        .progress-fill {
            transition: none;
        }
    }
</style>
