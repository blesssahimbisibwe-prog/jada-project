<script lang="ts">
  import { slide } from 'svelte/transition'
  import { hamperImage, sizes, type SizeId } from './catalogue'
  import { ui, type GiftMode } from './state.svelte'
  import { dur } from './motion'

  const occasions = ['Year-end thank you', 'Client appreciation', 'Staff celebration', 'Conference or event', 'Other'] as const
  const singleOccasions = ['Birthday', 'Thank you', 'Welcome', 'Just because'] as const
  const quantityPresets = [10, 30, 50, 100] as const

  // Send a gift
  let singleOccasion = $state<string>('Thank you')
  let singleSize = $state<SizeId>('500g')
  let singleNote = $state('')
  let singleReviewed = $state(false)

  // Gift a team
  let occasion = $state<string>('')
  let quantity = $state<number | null>(null)
  let dateNeeded = $state('')
  let teamSize = $state<SizeId>('250g')
  let teamReviewed = $state(false)
  let editedQuote = $state<string | null>(null)
  let started = $state(false)

  const minDate = new Date().toISOString().slice(0, 10)

  function exampleDate(): string {
    const d = new Date()
    d.setDate(d.getDate() + 28)
    return d.toISOString().slice(0, 10)
  }

  function prettyDate(iso: string): string {
    if (!iso) return 'Not set'
    const d = new Date(iso + 'T12:00:00')
    return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })
  }

  function setMode(m: GiftMode) {
    ui.giftMode = m
  }

  function loadExample() {
    occasion = 'Year-end thank you'
    quantity = 30
    dateNeeded = exampleDate()
    teamSize = '250g'
    editedQuote = null
    teamReviewed = true
  }

  const generatedQuote = $derived(
    [
      'Hamper enquiry (draft, not sent)',
      '',
      `Occasion: ${occasion || 'Not chosen'}`,
      `Number of hampers: ${quantity ?? 'Not chosen'}`,
      `Coffee per hamper: one ${teamSize} bag`,
      `Date needed: ${prettyDate(dateNeeded)}`,
      '',
      'Questions for Jada:',
      '1. Which hamper contents are available for this quantity?',
      '2. What is the price per hamper?',
      '3. Can the date above be met, and how would hampers reach us?',
      '4. Is any custom packaging or note possible?',
    ].join('\n'),
  )

  // The editable quote follows the form until the visitor edits it.
  const quoteText = $derived(editedQuote ?? generatedQuote)

  const singleSummary = $derived(
    [
      'Gift enquiry (draft, not sent)',
      '',
      `Occasion: ${singleOccasion}`,
      `Hamper: one hamper with a ${singleSize} bag`,
      ...(singleNote.trim() ? [`Note request: ${singleNote.trim()}`] : []),
      '',
      'Please confirm contents, price and whether a note can be included.',
    ].join('\n'),
  )
</script>

<section id="gifting" class="section stop" aria-labelledby="gifting-title">
  <div class="wrap">
    <div class="grid">
      <figure class="hamper">
        <img src={hamperImage.src} alt={hamperImage.alt} width="480" height="360" loading="lazy" data-testid="hamper-image" />
        <figcaption>Illustrative hamper</figcaption>
      </figure>

      <div class="flow">
        <div class="intro">
          <h2 id="gifting-title" class="section-title">Give Ugandan coffee.</h2>
          <p class="lede">For one person or a whole team.</p>
          {#if !started}
            <button type="button" class="btn solid start" onclick={() => (started = true)}>Plan a gift</button>
          {/if}
        </div>

        {#if started}
        <div class="flow-body" transition:slide={{ duration: dur(220) }}>
        <div class="paths" role="group" aria-label="Choose a gifting path">
          <button type="button" class="path" aria-pressed={ui.giftMode === 'single'} onclick={() => setMode('single')}>Send a gift</button>
          <button type="button" class="path" aria-pressed={ui.giftMode === 'team'} onclick={() => setMode('team')}>Gift a team</button>
        </div>

        {#if ui.giftMode === 'single'}
          <div class="panel" data-testid="single-panel" in:slide={{ duration: dur(220) }}>
            <fieldset class="chips">
              <legend>Occasion</legend>
              {#each singleOccasions as o (o)}
                <label class="chip"><input type="radio" name="single-occasion" value={o} bind:group={singleOccasion} /><span>{o}</span></label>
              {/each}
            </fieldset>
            <fieldset class="chips">
              <legend>Bag in the hamper</legend>
              {#each sizes as s (s.id)}
                <label class="chip"><input type="radio" name="single-size" value={s.id} bind:group={singleSize} /><span>{s.label}</span></label>
              {/each}
            </fieldset>
            <div class="field">
              <label class="field-label" for="single-note">Note to include (optional)</label>
              <input id="single-note" class="input" type="text" maxlength="120" bind:value={singleNote} />
            </div>

            {#if !singleReviewed}
              <button type="button" class="btn primary" onclick={() => (singleReviewed = true)}>Review gift enquiry</button>
            {:else}
              <div class="summary" transition:slide={{ duration: dur(220) }}>
                <div class="slip" data-testid="single-summary">
                  <p class="message-preview">{singleSummary}</p>
                </div>
                <p class="fine">Draft only. Nothing is sent.</p>
                <button type="button" class="btn quiet" onclick={() => (singleReviewed = false)}>Hide summary</button>
              </div>
            {/if}
          </div>
        {:else}
          <div class="panel" data-testid="team-panel" in:slide={{ duration: dur(220) }}>
            <button type="button" class="btn example" onclick={loadExample}>Try a 30-hamper example</button>

            <fieldset class="chips">
              <legend>Occasion</legend>
              {#each occasions as o (o)}
                <label class="chip"><input type="radio" name="team-occasion" value={o} bind:group={occasion} onchange={() => (editedQuote = null)} /><span>{o}</span></label>
              {/each}
            </fieldset>

            <fieldset class="chips">
              <legend>How many hampers</legend>
              {#each quantityPresets as q (q)}
                <label class="chip"><input type="radio" name="team-qty" value={q} bind:group={quantity} onchange={() => (editedQuote = null)} /><span>{q}</span></label>
              {/each}
            </fieldset>
            <div class="row2">
              <div class="field">
                <label class="field-label" for="team-qty-exact">Exact number</label>
                <input
                  id="team-qty-exact"
                  class="input"
                  type="number"
                  inputmode="numeric"
                  min="2"
                  max="1000"
                  value={quantity ?? ''}
                  oninput={(e) => {
                    const v = Number((e.currentTarget as HTMLInputElement).value)
                    quantity = v > 0 ? Math.min(1000, Math.round(v)) : null
                    editedQuote = null
                  }}
                />
              </div>
              <div class="field">
                <label class="field-label" for="team-date">Date needed</label>
                <input id="team-date" class="input" type="date" min={minDate} bind:value={dateNeeded} oninput={() => (editedQuote = null)} />
              </div>
            </div>

            <fieldset class="chips">
              <legend>Bag in each hamper</legend>
              {#each sizes as s (s.id)}
                <label class="chip"><input type="radio" name="team-size" value={s.id} bind:group={teamSize} onchange={() => (editedQuote = null)} /><span>{s.label}</span></label>
              {/each}
            </fieldset>

            {#if !teamReviewed}
              <button type="button" class="btn primary" onclick={() => (teamReviewed = true)}>Review gift enquiry</button>
            {:else}
              <div class="summary" transition:slide={{ duration: dur(220) }}>
                <label class="field-label" for="quote-text">Enquiry summary (editable)</label>
                <textarea
                  id="quote-text"
                  class="input quote-text"
                  rows="16"
                  value={quoteText}
                  oninput={(e) => (editedQuote = (e.currentTarget as HTMLTextAreaElement).value)}
                  data-testid="quote-text"
                ></textarea>
                <p class="fine">Draft only. Nothing is sent.</p>
                <button type="button" class="btn quiet" onclick={() => (teamReviewed = false)}>Hide summary</button>
              </div>
            {/if}
          </div>
        {/if}
        </div>
        {/if}
      </div>
    </div>
  </div>
</section>

<style>
  .grid {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
    gap: clamp(28px, 5vw, 72px);
    margin-top: clamp(28px, 5vw, 56px);
    align-items: start;
  }

  .hamper {
    margin: 0;
    position: sticky;
    top: 90px;
  }

  /* The hamper sits on a block of Jada red, like the campaign opening. */
  .hamper img {
    width: 100%;
    height: auto;
    background: var(--accent);
    padding: 8%;
  }

  .intro {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 0;
  }

  .start {
    margin-top: 24px;
  }

  .flow-body {
    display: flex;
    flex-direction: column;
    gap: 20px;
  }

  figcaption {
    margin-top: 8px;
    font-size: 0.78rem;
    color: var(--ink-soft);
  }

  .flow {
    display: flex;
    flex-direction: column;
    gap: 20px;
  }

  .paths {
    display: grid;
    grid-template-columns: 1fr 1fr;
    border: 1px solid var(--ink);
  }

  .path {
    background: transparent;
    border: 0;
    min-height: 56px;
    padding: 0 16px;
    cursor: pointer;
    font-family: var(--display);
    font-weight: 700;
    font-size: 1.05rem;
  }

  .path + .path {
    border-left: 1px solid var(--ink);
  }

  .path[aria-pressed='true'] {
    background: var(--ink);
    color: var(--ivory);
  }

  .panel,
  .summary {
    display: flex;
    flex-direction: column;
    gap: 20px;
  }

  .summary {
    gap: 8px;
  }

  .panel > .btn,
  .summary .btn {
    align-self: flex-start;
  }

  .row2 {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 12px;
  }

  /* Grows with its content: no scroll box inside the page. */
  .quote-text {
    width: 100%;
    min-height: 300px;
    field-sizing: content;
    resize: none;
    overflow: hidden;
  }

  .fine {
    font-size: 0.84rem;
    color: var(--ink-soft);
  }

  @media (max-width: 860px) {
    .grid {
      grid-template-columns: 1fr;
      margin-top: 0;
    }
    .hamper {
      position: static;
      margin: 0 calc(-1 * var(--gutter));
    }
    .hamper figcaption {
      padding: 0 var(--gutter);
    }
    .start {
      align-self: stretch;
    }
  }

  @media (max-width: 480px) {
    .row2 {
      grid-template-columns: 1fr;
    }
    .panel > .btn.primary {
      align-self: stretch;
    }
  }
</style>
