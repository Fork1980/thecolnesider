
<script lang="ts">
    // Set the starting value to 30 minutes
    let minutes = $state(30);

    // Convert minutes into hours
    let hours = $derived(minutes / 60);

    // Calculate hours per week and year
    let weeklyHours = $derived(hours * 7);
    let yearlyHours = $derived(hours * 365);

    // Calculate days and years wasted
    let yearlyDays = $derived(yearlyHours / 24);
    let tenYearDays = $derived(yearlyDays * 10);
    let tenYearYears = $derived(tenYearDays / 365);

    // Display time in hours and minutes
    let dailyTime = $derived(
        `${Math.floor(minutes / 60)}h ${minutes % 60}m`
    );

    // Calculate percentage of waking hours
    let wakingPercentage = $derived((hours / 16) * 100);

    // Calculate time saved by halving scrolling time
    let reclaimedHours = $derived(yearlyHours / 2);
    let reclaimedWorkingDays = $derived(reclaimedHours / 8);

    // Limit input to between 0 and 480 whole minutes
    function setMinutes(value: number) {
        minutes = Math.min(480, Math.max(0, Math.round(value)));
    }

    // Mr. Stokes' verdict
    let verdict = $derived(
        minutes === 0 ? 'OUTSTANDING!' :
        minutes <= 15 ? 'NOT BAD!' :
        minutes <= 30 ? 'ROOM FOR IMPROVEMENT!' :
        minutes < 60 ? 'DETENTION!' :
        minutes < 120 ? 'WASTER!' :
        minutes < 240 ? 'ABSOLUTE WASTER!' :
        'CARD-CARRYING, OCEAN-GOING PROFESSIONAL WASTER!'
    );
</script>

<section class="calculator">
    <h3>The WASTER Calculator</h3>

    <label for="scroll-minutes">
        How much time do you spend mindlessly scrolling each day?
    </label>

    <p class="daily-hours">{dailyTime} per day</p>

    <!-- Slider -->
    <input
        id="scroll-minutes"
        type="range"
        min="0"
        max="480"
        step="1"
        bind:value={minutes}
        aria-valuetext={dailyTime}
    />

    <div class="scale" aria-hidden="true">
        <span>0</span>
        <span>2h</span>
        <span>4h</span>
        <span>6h</span>
        <span>8h</span>
    </div>

    <!-- Manual input -->
    <div class="precise-input">
        <label for="exact-minutes">Or enter minutes per day:</label>
        <input
            id="exact-minutes"
            type="number"
            min="0"
            max="480"
            step="1"
            value={minutes}
            onchange={(event) => setMinutes(Number(event.currentTarget.value))}
        />
    </div>

    <!-- Display the results -->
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

    <p class="small-print">
        That's the equivalent of
        <strong>{tenYearYears.toFixed(2)} years</strong>
        over the course of a decade!
    </p>

    <!-- Percentage of waking life -->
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

    <!-- Display the verdict -->
    <div class="verdict">
        <p>Mr. Stokes' verdict is...</p>
        <strong>{verdict}</strong>
    </div>

    <!-- Display potential time savings -->
    <div class="reclaimed">
        <h4>What if you halved it?</h4>

        <strong>{reclaimedHours.toFixed(1)} hours</strong>

        <p>
            That's {reclaimedWorkingDays.toFixed(1)}
            eight-hour days reclaimed every year.
        </p>
    </div>

    <!-- Reset to zero -->
    <button onclick={() => minutes = 0}>
        Reset calculator
    </button>

    <p class="disclaimer">
        Please note: time spent browsing The Colnesider
        should not be included in your calculations,
        as this is clearly an outstanding use of your time. :^)
    </p>
</section>

<style>
    /* Calculator container */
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

    /* Slider and scale */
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

    /* Manual input */
    .precise-input {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        justify-content: center;
        gap: 0.5rem;
        margin-top: 1rem;
        font-size: 0.85rem;
    }

    input[type="number"] {
        width: 75px;
        padding: 0.35rem;
        border: 1px solid var(--divider);
        border-radius: 4px;
        font: inherit;
        color: inherit;
        background: transparent;
    }

    /* Results grid */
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

    /* Percentage bar */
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

    /* Verdict box */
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

    /* Time saved */
    .reclaimed {
        text-align: center;
        padding: 1rem 0;
        border-bottom: 1px solid var(--divider);
    }

    .reclaimed h4 {
        margin: 0 0 0.5rem;
        font-size: 1.1rem;
    }

    .reclaimed strong {
        font-size: 1.8rem;
    }

    .reclaimed p {
        font-size: 0.9rem;
        margin-bottom: 0;
    }

    /* Reset button */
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

    /* Disclaimer */
    .disclaimer {
        font-size: 0.85rem;
        font-style: italic;
        text-align: center;
        margin-bottom: 0;
    }

    /* Disable animation if reduced motion is preferred */
    @media (prefers-reduced-motion: reduce) {
        .progress-fill {
            transition: none;
        }
    }
</style>
