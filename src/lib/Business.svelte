<script lang="ts">
  import { ui } from './state.svelte'
  import { tableImage } from './catalogue'

  type UseId = 'office' | 'cafe' | 'hotel' | 'resale'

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
      questions: [
        'Which bag sizes suit an office kitchen?',
        'How often could supply be repeated?',
        'Is a trial order possible first?',
      ],
    },
    {
      id: 'cafe',
      label: 'Café or restaurant',
      kind: 'Wholesale',
      quantities: ['Under 10 kg a month', '10 to 30 kg a month', 'Over 30 kg a month', 'Not sure yet'],
      heading: 'Wholesale for a café or restaurant',
      questions: [
        'Which roasts are available in larger quantities?',
        'Is there a trade price for regular volume?',
        'Can a sample be arranged for tasting?',
      ],
    },
    {
      id: 'hotel',
      label: 'Hotel or guesthouse',
      kind: 'Recurring supply',
      quantities: ['Under 10 kg a month', '10 to 30 kg a month', 'Over 30 kg a month', 'Not sure yet'],
      heading: 'Recurring supply for hospitality',
      questions: [
        'What formats suit breakfast service and rooms?',
        'How would repeat orders be scheduled?',
        'Is there a trade price for regular volume?',
      ],
    },
    {
      id: 'resale',
      label: 'Resale in my shop',
      kind: 'Wholesale',
      quantities: ['A few cartons to start', 'Regular monthly stock', 'Not sure yet'],
      heading: 'Wholesale for retail shelves',
      questions: [
        'Which sizes are available for resale?',
        'What are the trade terms and minimum order?',
        'Is display or shelf material available?',
      ],
    },
  ]

  const destinations = ['Kampala', 'Elsewhere in Uganda', 'Outside Uganda'] as const

  let useId = $state<UseId>('office')
  let qty = $state('')
  let destination = $state('')

  const use = $derived(uses.find((u) => u.id === useId) ?? uses[0])

  function chooseUse(id: UseId) {
    useId = id
    qty = ''
  }
</script>

<section id="business" class="section" aria-labelledby="business-title">
  <div class="wrap">
    <p class="eyebrow">Jada for Business</p>
    <h2 id="business-title" class="section-title">Coffee for the office, the café and the shelf.</h2>
    <p class="lede">Three taps to a clear enquiry. No forms to fill in at length.</p>

    <div class="grid">
      <div class="inputs">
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

        <figure class="scene">
          <img src={tableImage.src} alt={tableImage.alt} width="480" height="640" loading="lazy" />
          <figcaption><span class="tag ink">Jada photo</span> A black Jada bag at the table. Ask Jada which products this pack holds.</figcaption>
        </figure>

        <aside class="crosslink">
          <p><strong>Buying hampers for clients or staff?</strong> That is corporate gifting, which has its own flow.</p>
          <a class="btn" href="#gifting" onclick={() => (ui.giftMode = 'team')}>Go to team and client gifting</a>
        </aside>
      </div>

      <div class="slip summary" data-testid="business-summary" aria-live="polite">
        <p class="kind"><span class="tag">{use.kind}</span></p>
        <h3>{use.heading}</h3>
        <dl>
          <dt>Use</dt>
          <dd>{use.label}</dd>
          <dt>Quantity</dt>
          <dd>{qty || 'Not chosen'}</dd>
          <dt>Destination</dt>
          <dd>{destination || 'Not chosen'}</dd>
        </dl>
        <p class="qhead">Questions this enquiry would ask Jada</p>
        <ol>
          {#each use.questions as q (q)}<li>{q}</li>{/each}
          {#if destination === 'Outside Uganda'}<li>Is export to this destination possible, and on what terms?</li>{/if}
        </ol>
        <p class="fine">Preview only. Nothing is submitted and no supply terms are implied.</p>
      </div>
    </div>
  </div>
</section>

<style>
  .grid {
    display: grid;
    grid-template-columns: minmax(0, 1.2fr) minmax(0, 1fr);
    gap: clamp(28px, 5vw, 72px);
    margin-top: clamp(28px, 5vw, 56px);
    align-items: start;
  }

  .inputs {
    display: flex;
    flex-direction: column;
    gap: 24px;
  }

  .scene {
    margin: 0;
  }

  .scene img {
    width: 100%;
    height: auto;
    aspect-ratio: 16 / 10;
    object-fit: cover;
    object-position: 50% 40%;
  }

  .scene figcaption {
    margin-top: 10px;
    font-size: 0.84rem;
    color: var(--ink-soft);
  }

  .crosslink {
    border-top: 1px solid var(--hair-strong);
    padding-top: 18px;
    display: flex;
    flex-direction: column;
    gap: 12px;
    align-items: flex-start;
  }

  .summary h3 {
    font-size: 1.6rem;
    margin: 10px 0 16px;
  }

  .qhead {
    margin-top: 20px;
    font-weight: 700;
  }

  ol {
    margin: 8px 0 0;
    padding-left: 1.2em;
  }

  li + li {
    margin-top: 4px;
  }

  .fine {
    font-size: 0.84rem;
    color: var(--ink-soft);
    margin-top: 16px;
  }

  @media (max-width: 860px) {
    .grid {
      grid-template-columns: 1fr;
    }
  }
</style>
