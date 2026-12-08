<script lang="ts">
  import { slide } from 'svelte/transition'
  import { giftBagImage, hamperImage, sizes, type SizeId } from './catalogue'
  import { ui, type GiftMode } from './state.svelte'
  import { dur } from './motion'

  const occasions = ['Year-end thank you', 'Client appreciation', 'Staff celebration', 'Conference or event', 'Other'] as const
  const singleOccasions = ['Birthday', 'Thank you', 'Welcome home', 'Just because'] as const
  const quantityPresets = [10, 30, 50, 100] as const

  // Single gift
  let singleOccasion = $state<string>('Thank you')
  let singleSize = $state<SizeId>('500g')
  let singleNote = $state('')

  // Team or clients
  let occasion = $state<string>('')
  let quantity = $state<number | null>(null)
  let dateNeeded = $state('')
  let teamSize = $state<SizeId>('250g')
  let exampleLoaded = $state(false)

  let editedQuote = $state<string | null>(null)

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
    ui.giftMode = 'team'
    occasion = 'Year-end thank you'
    quantity = 30
    dateNeeded = exampleDate()
    teamSize = '250g'
    editedQuote = null
    exampleLoaded = true
  }

  const teamReady = $derived(Boolean(occasion && quantity && quantity > 0 && dateNeeded))

  const generatedQuote = $derived(
    [
      'Hamper quote request (draft, not sent)',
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

  // Keep the editable quote in step with the form until the visitor edits it.
  const quoteText = $derived(editedQuote ?? generatedQuote)

  const singleSummary = $derived(
    [
      'Gift request (draft, not sent)',
      '',
      `Occasion: ${singleOccasion}`,
      `Hamper: one hamper with a ${singleSize} bag`,
      ...(singleNote.trim() ? [`Note request: ${singleNote.trim()}`] : []),
      '',
      'Please confirm contents, price and whether a note can be included.',
    ].join('\n'),
  )
</script>

<section id="gifting" class="section" aria-labelledby="gifting-title">
  <div class="wrap">
    <div class="head">
      <div>
        <p class="eyebrow">Gifting</p>
        <h2 id="gifting-title" class="section-title">Give Ugandan coffee.</h2>
        <p class="lede">One hamper for one person, or thirty for the clients who kept you busy this year.</p>
      </div>
    </div>

    <div class="grid">
      <div class="visuals">
        <figure class="hamper">
          <img src={hamperImage.src} alt={hamperImage.alt} width="480" height="360" loading="lazy" data-testid="hamper-image" />
          <figcaption>
            <span class="tag">Illustrative arrangement</span>
            An open hamper drawn for this concept. Contents are not confirmed; Jada would confirm what goes in each hamper.
          </figcaption>
        </figure>
        <figure class="giftbag">
          <img src={giftBagImage.src} alt={giftBagImage.alt} width="495" height="619" loading="lazy" data-testid="giftbag-image" />
          <figcaption>
            <span class="tag ink">Jada photo</span>
            Jada's red gift bag and kraft bag. A photo of an actual open hamper is still needed.
          </figcaption>
        </figure>
      </div>

      <div class="flow">
        <div class="paths" role="group" aria-label="Choose a gifting path">
          <button type="button" class="path" aria-pressed={ui.giftMode === 'single'} onclick={() => setMode('single')}>
            <strong>Send a gift</strong>
            <span>One hamper for one person</span>
          </button>
          <button type="button" class="path" aria-pressed={ui.giftMode === 'team'} onclick={() => setMode('team')}>
            <strong>Gift a team or clients</strong>
            <span>Several hampers, one request</span>
          </button>
        </div>

        {#if ui.giftMode === 'single'}
          <div class="panel" in:slide={{ duration: dur(220) }}>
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
              <label class="field-label" for="single-note">Note you would like included (optional)</label>
              <input id="single-note" class="input" type="text" maxlength="120" bind:value={singleNote} placeholder="Subject to Jada confirming notes are possible" />
            </div>
            <div class="slip" data-testid="single-summary">
              <p class="message-preview">{singleSummary}</p>
            </div>
            <p class="fine">Draft only. Nothing is sent and no delivery is promised.</p>
          </div>
        {:else}
          <div class="panel" in:slide={{ duration: dur(220) }}>
            <div class="example-row">
              <button type="button" class="btn primary" onclick={loadExample}>Try a 30-hamper example</button>
              {#if exampleLoaded}<span class="fine" role="status">Example filled in. Change anything below.</span>{/if}
            </div>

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
                <label class="field-label" for="team-qty-exact">Or an exact number</label>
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

            <div class="quote">
              <div class="quote-head">
                <label class="field-label" for="quote-text">Quote summary (editable)</label>
                {#if !teamReady}<span class="tag ink">Add occasion, number and date</span>{/if}
              </div>
              <textarea
                id="quote-text"
                class="input quote-text"
                rows="13"
                value={quoteText}
                oninput={(e) => (editedQuote = (e.currentTarget as HTMLTextAreaElement).value)}
                data-testid="quote-text"
              ></textarea>
              <p class="fine">
                Draft only. Nothing is sent. Custom packaging, branded notes and delivery depend on Jada's confirmation.
              </p>
            </div>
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

  .visuals {
    position: sticky;
    top: 90px;
    display: grid;
    grid-template-columns: 1.5fr 1fr;
    gap: 16px;
    align-items: end;
  }

  figure {
    margin: 0;
  }

  .hamper img {
    width: 100%;
    height: auto;
    background: var(--ivory-deep);
  }

  .giftbag img {
    width: 100%;
    height: auto;
    mix-blend-mode: multiply;
  }

  figcaption {
    margin-top: 12px;
    font-size: 0.88rem;
    color: var(--ink-soft);
    display: flex;
    gap: 10px;
    align-items: baseline;
    flex-wrap: wrap;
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
    text-align: left;
    background: transparent;
    border: 0;
    padding: 16px 18px;
    cursor: pointer;
    display: flex;
    flex-direction: column;
    gap: 4px;
    min-height: 76px;
  }

  .path + .path {
    border-left: 1px solid var(--ink);
  }

  .path strong {
    font-family: var(--display);
    font-size: 1.08rem;
  }

  .path span {
    font-size: 0.88rem;
    color: var(--ink-soft);
  }

  .path[aria-pressed='true'] {
    background: var(--ink);
    color: var(--ivory);
  }

  .path[aria-pressed='true'] span {
    color: var(--ivory-deep);
  }

  .panel {
    display: flex;
    flex-direction: column;
    gap: 20px;
  }

  .example-row {
    display: flex;
    gap: 14px;
    align-items: center;
    flex-wrap: wrap;
  }

  .row2 {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 12px;
  }

  .quote-head {
    display: flex;
    justify-content: space-between;
    align-items: baseline;
    gap: 8px;
  }

  .quote-text {
    width: 100%;
    min-height: 300px;
  }

  .fine {
    font-size: 0.84rem;
    color: var(--ink-soft);
  }

  @media (max-width: 860px) {
    .grid {
      grid-template-columns: 1fr;
    }
    .visuals {
      position: static;
    }
  }

  @media (max-width: 480px) {
    .paths {
      grid-template-columns: 1fr;
    }
    .path + .path {
      border-left: 0;
      border-top: 1px solid var(--ink);
    }
    .row2 {
      grid-template-columns: 1fr;
    }
  }
</style>
