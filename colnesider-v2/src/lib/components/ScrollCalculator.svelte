
<script lang="ts">
    // Starting value in minutes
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

    // Separate whole hours and remaining minutes
    let wholeHours = $derived(Math.floor(minutes / 60));
    let remainingMinutes = $derived(minutes % 60);

    // Calculate percentage of waking life
    let wakingPercentage = $derived(hours / 16 * 100);

    // Calculate time saved by halving scrolling time
    let reclaimedHours = $derived(yearlyHours / 2);
    let reclaimedDays = $derived(reclaimedHours / 8);

    // Check manual input
    function setMinutes(value: number) {
        if (value < 0) {
            minutes = 0;
        } else if (value > 480) {
            minutes = 480;
        } else {
            minutes = Math.round(value);
        }
    }

    // Reset the calculator
    function resetCalculator() {
        minutes = 0;
    }

    // Work out Mr. Stokes' verdict
    function getVerdict(minutes: number): string {
        if (minutes === 0) {
            return 'OUTSTANDING!';
        } else if (minutes <= 15) {
            return 'NOT BAD!';
        } else if (minutes <= 30) {
            return 'ROOM FOR IMPROVEMENT!';
        } else if (minutes < 60) {
            return 'DETENTION!';
        } else if (minutes < 120) {
            return 'WASTER!';
        } else if (minutes < 240) {
            return 'ABSOLUTE WASTER!';
        } else {
            return 'CARD-CARRYING, OCEAN-GOING PROFESSIONAL WASTER!';
        }
    }

    // Update the verdict when minutes changes
    let verdict = $derived(getVerdict(minutes));
</script>

<section class="calculator">

    <h3>The WASTER Calculator</h3>

    <label for="scroll-minutes">
        How much time do you spend mindlessly scrolling each day?
    </label>

    <p class="daily-time">
        {wholeHours}h {remainingMinutes}m per day
    </p>

    <!-- Slider -->
    <input
        id="scroll-minutes"
        type="range"
        min="0"
        max="480"
        step="1"
        bind:value={minutes}
        aria-valuetext="{wholeHours} hours and {remainingMinutes} minutes"
    />

    <div class="scale" aria-hidden="true">
        <span>0</span>
        <span>2h</span>
        <span>4h</span>
        <span>6h</span>
        <span>8h</span>
    </div>

    <!-- Mr. Stokes' verdict -->
    <div class="verdict">
        <p>Mr. Stokes' verdict is...</p>
        <strong>{verdict}</strong>
    </div>

    <!-- Manual input and reset -->
    <div class="controls">

        <label for="exact-minutes">
            Minutes per day:
        </label>

        <input
            id="exact-minutes"
            type="number"
            min="0"
            max="480"
            step="1"
            value={minutes}
            onchange={(event) => setMinutes(Number(event.currentTarget.value))}
        />

        <button onclick={resetCalculator}>
            Reset
        </button>

    </div>

    <!-- Display the results -->
    <div class="results">

        <div>
            Hours per week
            <strong>{weeklyHours.toFixed(1)}</strong>
        </div>

        <div>
            Hours per year
            <strong>{yearlyHours.toFixed(0)}</strong>
        </div>

        <div>
            Days per year
            <strong>{yearlyDays.toFixed(1)}</strong>
        </div>

        <div>
            Days over 10 years
            <strong>{tenYearDays.toFixed(1)}</strong>
        </div>

    </div>

    <p class="small-print">
        That's <strong>{tenYearYears.toFixed(2)} entire years</strong>
        over the course of a decade!
    </p>

    <!-- Percentage of waking life -->
    <div class="percentage">
        <span>Percentage of waking life</span>
        <strong>{wakingPercentage.toFixed(1)}%</strong>
    </div>

    <div
        class="progress-bar"
        role="progressbar"
        aria-label="Percentage of waking life spent scrolling"
        aria-valuenow={wakingPercentage}
        aria-valuemin={0}
        aria-valuemax={100}
    >
        <div
            class="progress-fill"
            style:width="{wakingPercentage}%"
        ></div>
    </div>

    <p class="small-print">
        Assuming eight hours of sleep per night.
    </p>

    <!-- Time saved -->
    <p class="reclaimed">
        Halve it and reclaim
        <strong>{reclaimedHours.toFixed(1)} hours a year</strong>
        – that's {reclaimedDays.toFixed(1)} eight-hour days!
    </p>

    <!-- Disclaimer -->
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
        margin: 1rem auto;
        padding: 1rem;
        border: 1px solid var(--divider);
        border-radius: 6px;
        text-align: center;
        box-sizing: border-box;
    }

    h3 {
        margin: 0 0 0.5rem;
        font-size: 1.3rem;
    }

    label {
        font-size: 0.9rem;
    }

    .daily-time {
        font-size: 1.4rem;
        font-weight: bold;
        margin: 0.4rem 0;
    }

    /* Slider */
    input[type="range"] {
        width: 100%;
        margin: 0;
        accent-color: var(--charcoal);
        cursor: pointer;
    }

    .scale {
        display: flex;
        justify-content: space-between;
        font-size: 0.75rem;
        color: var(--accent);
    }

    /* Verdict box */
    .verdict {
        background: var(--charcoal);
        color: var(--light-text);
        padding: 0.65rem;
        margin: 0.6rem 0;
        border-radius: 4px;
        min-height: 4rem;
    }

    .verdict p {
        font-size: 0.8rem;
        margin: 0 0 0.25rem;
    }

    .verdict strong {
        font-size: 1.15rem;
    }

    /* Manual input and reset */
    .controls {
        display: flex;
        justify-content: center;
        align-items: center;
        flex-wrap: wrap;
        gap: 0.5rem;
        margin: 0.5rem 0;
    }

    input[type="number"] {
        width: 65px;
        padding: 0.25rem;
        border: 1px solid var(--divider);
        border-radius: 4px;
        background: transparent;
        color: inherit;
        font: inherit;
    }

    button {
        padding: 0.3rem 0.7rem;
        border: 1px solid var(--accent);
        border-radius: 4px;
        background: transparent;
        color: var(--text);
        font: inherit;
        cursor: pointer;
    }

    button:hover {
        background: var(--charcoal);
        color: var(--light-text);
    }

    /* Results grid */
    .results {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 0.5rem;
        padding: 0.6rem 0;
        margin: 0.5rem 0;
        border-top: 1px solid var(--divider);
        border-bottom: 1px solid var(--divider);
        font-size: 0.8rem;
    }

    .results strong {
        display: block;
        font-size: 1.5rem;
    }

    /* Percentage bar */
    .percentage {
        display: flex;
        justify-content: space-between;
        font-size: 0.85rem;
        margin: 0.5rem 0 0.25rem;
    }

    .progress-bar {
        height: 10px;
        background: var(--divider);
        border-radius: 4px;
        overflow: hidden;
    }

    .progress-fill {
        height: 100%;
        background: #8c5141;
        transition: width 0.15s ease;
    }

    /* Small print */
    .small-print {
        font-size: 0.75rem;
        margin: 0.35rem 0;
    }

    /* Time saved */
    .reclaimed {
        font-size: 0.85rem;
        padding: 0.6rem 0;
        margin: 0.5rem 0;
        border-top: 1px solid var(--divider);
        border-bottom: 1px solid var(--divider);
    }

    /* Disclaimer */
    .disclaimer {
        font-size: 0.75rem;
        font-style: italic;
        margin: 0.5rem 0 0;
    }

    /* Reduce padding on mobile */
    @media (max-width: 480px) {
        .calculator {
            padding: 0.75rem;
        }

        .verdict strong {
            font-size: 1.05rem;
        }
    }

    /* Disable animation if reduced motion is preferred */
    @media (prefers-reduced-motion: reduce) {
        .progress-fill {
            transition: none;
        }
    }
</style>
