<script lang="ts">
    // My guestbook fields
    let name = $state('');
    let email = $state('');
    let message = $state('');
    let gotcha = $state('');

    // Keep track of the message being sent
    let sending = $state(false);
    let sent = $state(false);
    let errorMessage = $state('');

    // Check that the required fields have been filled in
    let valid = $derived(
        name.trim().length > 0 &&
        message.trim().length > 0
    );

    // Send my guestbook message using Formspree
    async function sendMessage(event: SubmitEvent) {
        event.preventDefault();

        if (!valid || sending) return;

        sending = true;
        sent = false;
        errorMessage = '';

        try {
            const response = await fetch(
                'https://formspree.io/f/xykjzkkk',
                {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        Accept: 'application/json'
                    },
                    body: JSON.stringify({
                        name: name.trim(),
                        email: email.trim(),
                        message: message.trim(),
                        _gotcha: gotcha
                    })
                }
            );

            if (!response.ok) {
                throw new Error('Message could not be sent');
            }

            // Clear the fields once successfully sent
            sent = true;
            name = '';
            email = '';
            message = '';
            gotcha = '';

        } catch {
            errorMessage =
                'Sorry, something went wrong. Please try again in a moment.';
        } finally {
            sending = false;
        }
    }
</script>

<svelte:head>
    <title>Guestbook · The Colnesider</title>
</svelte:head>

<h2>Why not say hello?</h2>

<p class="subtitle">and drop a comment in the guest book</p>

<p>
    If you’ve enjoyed something here, spotted a mistake,
    or simply want to say hello, feel free to leave a message.
</p>

<p>
    Messages are sent directly to me and aren’t published automatically.
    That keeps things friendly and human.
</p>

<form onsubmit={sendMessage}>

    <label for="name">Your name</label>
    <input
        id="name"
        name="name"
        type="text"
        autocomplete="name"
        bind:value={name}
        required
        disabled={sending}
    />

    <label for="email">Your email (optional)</label>
    <input
        id="email"
        name="email"
        type="email"
        autocomplete="email"
        bind:value={email}
        disabled={sending}
    />

    <label for="message">Your message</label>
    <textarea
        id="message"
        name="message"
        rows="5"
        bind:value={message}
        required
        disabled={sending}
    ></textarea>

    <!-- Something for the bots! -->
    <input
        type="text"
        name="_gotcha"
        bind:value={gotcha}
        hidden
        tabindex="-1"
        autocomplete="off"
    />

    <div class="form-footer">
        <span class="character-count">
            {message.length} characters
        </span>

        <button type="submit" disabled={!valid || sending}>
            {sending ? 'Sending...' : 'Send message'}
        </button>
    </div>

    <div aria-live="polite">
        {#if sent}
            <p class="success">
                Thanks for signing my guest book!
                Your message has been sent.
            </p>
        {/if}
    </div>

    {#if errorMessage}
        <p class="error" role="alert">{errorMessage}</p>
    {/if}

    <p class="form-note">
        Messages are handled by
        <a href="https://formspree.io/legal/privacy-policy/">
            Formspree
        </a>.
        Your email address is optional - but don't expect an answer if you don't provide it :^&#41; 
    </p>

</form>

<style>
    /* My guestbook introduction */

    h2 {
        text-align: center;
        margin-bottom: 0;
    }

    .subtitle {
        text-align: center;
        font-style: italic;
        margin-top: 0;
    }

    /* My guestbook form */

    form {
        border: 1px solid var(--divider);
        border-radius: 6px;
        padding: 1.25rem;
        margin: 1.5rem 0;
    }

    label {
        display: block;
        font-size: 0.95rem;
        margin-bottom: 0.25rem;
    }

    input,
    textarea {
        width: 100%;
        padding: 0.7rem;
        margin-bottom: 1rem;
        border: 1px solid var(--accent);
        border-radius: 4px;
        background: var(--background);
        color: var(--text);
        font: inherit;
    }

    textarea {
        resize: vertical;
        min-height: 120px;
    }

    .form-footer {
        display: flex;
        justify-content: space-between;
        align-items: center;
        flex-wrap: wrap;
        gap: 0.5rem;
    }

    .character-count {
        font-size: 0.85rem;
        color: var(--accent);
    }

    button {
        background: var(--charcoal);
        color: var(--light-text);
        border: 0;
        border-radius: 4px;
        padding: 0.7rem 1.2rem;
        font: inherit;
        cursor: pointer;
    }

    button:disabled {
        opacity: 0.5;
        cursor: not-allowed;
    }

    /* Let visitors know what happened */

    .success {
        border-left: 3px solid #386641;
        padding: 0.75rem;
        background: #e8efe4;
        color: #294d30;
    }

    .error {
        border-left: 3px solid #a33;
        padding: 0.75rem;
        background: #f5e5e5;
        color: #822;
    }

    .form-note {
        font-size: 0.8rem;
        font-style: italic;
        margin-bottom: 0;
    }
</style>