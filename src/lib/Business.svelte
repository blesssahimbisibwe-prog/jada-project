<script lang="ts">
  import { slide } from 'svelte/transition'
  import { tableImage } from './catalogue'
  import { dur } from './motion'

  type UseId = 'office' | 'cafe' | 'resale' | 'bulk'

  interface UseCase {
    id: UseId
    label: string
    kind: 'Recurring supply' | 'Wholesale'
    quantities: string[]
    heading: string
    questions: string[]
  }

  const uses: UseCase[] = [
    {
      id: 'office',
      label: 'Office coffee',
      kind: 'Recurring supply',
      quantities: ['Under 5 kg a month', '5 to 15 kg a month', 'Over 15 kg a month', 'Not sure yet'],
      heading: 'Recurring office supply',
      questions: ['Which bag sizes suit an office kitchen?', 'How often could supply be repeated?', 'Is a trial order possible first?'],
    },
    {
      id: 'cafe',
      label: 'Café or restaurant',
      kind: 'Wholesale',
      quantities: ['Under 10 kg a month', '10 to 30 kg a month', 'Over 30 kg a month', 'Not sure yet'],
      heading: 'Wholesale for a café or restaurant',
      questions: ['Which roasts are available in larger quantities?', 'Is there a trade price for regular volume?', 'Can a sample be arranged?'],
    },
    {
      id: 'resale',
      label: 'Resale in my shop',
      kind: 'Wholesale',
      quantities: ['A few cartons to start', 'Regular monthly stock', 'Not sure yet'],
      heading: 'Wholesale for retail shelves',
      questions: ['Which sizes are available for resale?', 'What are the trade terms and minimum order?'],
    },
    {
      id: 'bulk',
      label: 'Bulk or export',
      kind: 'Wholesale',
      quantities: ['Under 1 tonne', '1 to 10 tonnes', 'Over 10 tonnes', 'Not sure yet'],
      heading: 'Bulk supply',
      questions: ['Is this volume available as roasted, ground or green beans?', 'What are the terms for this volume?', 'What paperwork would Jada need from us?'],
    },
  ]

  const destinations = ['Kampala', 'Elsewhere in Uganda', 'Outside Uganda'] as const

  let useId = $state<UseId>('office')
  let qty = $state('')
  let destination = $state('')
  let reviewed = $state(false)
  let started = $state(false)

  const use = $derived(uses.find((u) => u.id === useId) ?? uses[0])

  function chooseUse(id: UseId) {
    useId = id
    qty = ''
  }
</script>

<section id="business" class="section stop dark" aria-labelledby="business-title">
  <div class="wrap">
    <div class="grid">
      <figure class="scene">
        <img src={tableImage.src} alt={tableImage.alt} width="480" height="640" loading="lazy" />
      </figure>

      <div class="content">
      <h2 id="business-title" class="section-title">Coffee for your business.</h2>
      {#if !started}
        <button type="button" class="btn light start" onclick={() => (started = true)}>Start an enquiry</button>
      {:else}
      <div class="inputs sheet" transition:slide={{ duration: dur(220) }}>
        <fieldset class="chips">
          <legend>Intended use</legend>
          {#each uses as u (u.id)}
            <label class="chip">
              <input type="radio" name="biz-use" checked={useId === u.id} onchange={() => chooseUse(u.id)} />
              <span>{u.label}</span>
            </label>
          {/each}
        </fieldset>

        <fieldset class="chips">
          <legend>Estimated quantity</legend>
          {#each use.quantities as q (q)}
            <label class="chip"><input type="radio" name="biz-qty" value={q} bind:group={qty} /><span>{q}</span></label>
          {/each}
        </fieldset>

        <fieldset class="chips">
          <legend>Destination</legend>
          {#each destinations as d (d)}
            <label class="chip"><input type="radio" name="biz-dest" value={d} bind:group={destination} /><span>{d}</span></label>
          {/each}
        </fieldset>

        {#if !reviewed}
          <button type="button" class="btn primary review" onclick={() => (reviewed = true)}>Review enquiry</button>
        {:else}
          <div class="slip summary" data-testid="business-summary" transition:slide={{ duration: dur(220) }}>
            <p><span class="tag">{use.kind}</span></p>
            <h3>{use.heading}</h3>
            <dl>
              <dt>Use</dt>
              <dd>{use.label}</dd>
              <dt>Quantity</dt>
              <dd>{qty || 'Not chosen'}</dd>
              <dt>Destination</dt>
              <dd>{destination || 'Not chosen'}</dd>
            </dl>
            <ol>
              {#each use.questions as q (q)}<li>{q}</li>{/each}
              {#if destination === 'Outside Uganda'}<li>Is export to this destination possible, and on what terms?</li>{/if}
            </ol>
            <p class="fine">Draft only. Nothing is sent.</p>
            <button type="button" class="btn quiet" onclick={() => (reviewed = false)}>Hide summary</button>
          </div>
        {/if}
      </div>
      {/if}
      </div>
    </div>
  </div>
</section>

<style>
  .dark {
    background: var(--ink);
    color: var(--ivory);
    border-top: 0;
  }

  .content {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
  }

  .start {
    margin-top: 28px;
  }

  .btn.light {
    border-color: var(--ivory);
    color: var(--ivory);
  }

  .btn.light:hover {
    background: var(--ivory);
    color: var(--ink);
  }

  /* The revealed form sits on an ivory sheet so chips keep their contrast. */
  .sheet {
    margin-top: 28px;
    background: var(--ivory);
    color: var(--ink);
    padding: clamp(18px, 3vw, 28px);
    align-self: stretch;
  }

  .grid {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(0, 1.2fr);
    gap: clamp(28px, 5vw, 72px);
    margin-top: clamp(28px, 5vw, 56px);
    align-items: start;
  }

  .inputs {
    display: flex;
    flex-direction: column;
    gap: 24px;
  }

  .review {
    align-self: flex-start;
  }

  .scene {
    margin: 0;
    position: sticky;
    top: 90px;
  }

  .scene img {
    width: 100%;
    height: auto;
    aspect-ratio: 4 / 5;
    object-fit: cover;
    object-position: 50% 40%;
  }

  .summary h3 {
    font-size: 1.5rem;
    margin: 10px 0 16px;
  }

  ol {
    margin: 18px 0 0;
    padding-left: 1.2em;
  }

  li + li {
    margin-top: 4px;
  }

  .fine {
    font-size: 0.84rem;
    color: var(--ink-soft);
    margin-top: 14px;
  }

  @media (max-width: 860px) {
    .grid {
      grid-template-columns: 1fr;
    }
    .scene {
      position: static;
      margin: 0 calc(-1 * var(--gutter));
    }
    .start {
      align-self: stretch;
    }
    .grid {
      margin-top: 0;
    }
    .scene img {
      aspect-ratio: 16 / 10;
    }
  }

  @media (max-width: 480px) {
    .review {
      align-self: stretch;
    }
  }
</style>
