<script lang="ts">
  import { fade, fly } from 'svelte/transition'
  import { cubicOut } from 'svelte/easing'
  import { product, sizes, sizeById, roastLabel, MAX_QTY, type SizeId, type RoastId } from './catalogue'
  import { order, loadUsual, saveUsual, forgetUsual, type Selection } from './state.svelte'
  import { dur } from './motion'

  let { onReview }: { onReview: (trigger: HTMLElement) => void } = $props()

  let usual = $state<Selection | null>(null)
  let status = $state('')

  $effect(() => {
    usual = loadUsual()
  })

  const current = $derived(sizeById(order.size))

  function selectSize(id: SizeId) {
    order.size = id
    const s = sizeById(id)
    if (!s.roasts.some((r) => r.id === order.roast)) order.roast = s.roasts[0].id
    status = ''
  }

  function selectRoast(id: RoastId) {
    order.roast = id
    status = ''
  }

  function setQty(n: number) {
    order.qty = Math.min(MAX_QTY, Math.max(1, Math.round(Number.isFinite(n) ? n : 1)))
  }

  function describe(sel: Selection) {
    const s = sizeById(sel.size)
    return `${sel.qty} × ${s.label}, ${roastLabel(s, sel.roast)}`
  }

  function save() {
    const sel = { size: order.size, roast: order.roast, qty: order.qty }
    if (saveUsual(sel)) {
      usual = sel
      status = 'Saved on this device only. Nothing personal is stored.'
    } else {
      status = 'This browser blocked local storage, so your usual could not be saved.'
    }
  }

  function restore() {
    if (!usual) return
    selectSize(usual.size)
    if (sizeById(usual.size).roasts.some((r) => r.id === usual!.roast)) order.roast = usual.roast
    setQty(usual.qty)
    status = 'Your usual is back on the counter.'
  }

  function forget() {
    forgetUsual()
    usual = null
    status = 'Your usual was removed from this device.'
  }
</script>

<section id="counter" class="counter" aria-labelledby="counter-title">
  <div class="wrap counter-grid">
    <div class="stage" aria-hidden="false">
      <div class="marking-box" aria-hidden="true">
        {#key current.marking}
          <span class="marking" in:fade={{ duration: dur(260) }} out:fade={{ duration: dur(160) }}>{current.marking}</span>
        {/key}
      </div>
      <div class="bag-box">
        {#key current.id}
          <figure
            class="bag"
            in:fly={{ y: 18, duration: dur(320), easing: cubicOut }}
            out:fade={{ duration: dur(140) }}
          >
            <img src={product.image.src} alt={product.image.alt} width="217" height="471" data-testid="bag-image" />
            <figcaption class="ticket"><span class="visually-hidden">Selected size: </span><span data-testid="bag-weight">{current.label}</span></figcaption>
          </figure>
        {/key}
      </div>
      <div class="shelf" aria-hidden="true"></div>
      <p class="stage-note">
        {#if current.id === product.photoSize}Photo: the {product.photoSize} bag.{:else}Photo shows the {product.photoSize} bag. A {current.label} photo is still needed.{/if}
      </p>
    </div>

    <div class="controls">
      <p class="eyebrow">The Coffee Counter</p>
      <h1 id="counter-title">Good coffee. Grown&nbsp;here.</h1>
      <p class="copy-note"><span class="tag ink">Proposed concept copy</span></p>
      <p class="intro">{product.brand}, roasted Ugandan coffee. Choose a bag and review it on a counter slip.</p>

      <fieldset class="chips sizes">
        <legend>Size</legend>
        {#each sizes as s (s.id)}
          <label class="chip">
            <input
              type="radio"
              name="size"
              value={s.id}
              checked={order.size === s.id}
              onchange={() => selectSize(s.id)}
            />
            <span>{s.label}</span>
          </label>
        {/each}
      </fieldset>

      <fieldset class="chips roasts">
        <legend>Roast <span class="tag">Sample data</span></legend>
        {#each current.roasts as r (r.id)}
          <label class="chip">
            <input
              type="radio"
              name="roast"
              value={r.id}
              checked={order.roast === r.id}
              onchange={() => selectRoast(r.id)}
            />
            <span>{r.label}</span>
          </label>
        {/each}
      </fieldset>

      <div class="buy-row">
        <div class="field">
          <label class="field-label" for="qty">Quantity</label>
          <div class="stepper">
            <button type="button" aria-label="Decrease quantity" disabled={order.qty <= 1} onclick={() => setQty(order.qty - 1)}>−</button>
            <input
              id="qty"
              type="number"
              inputmode="numeric"
              min="1"
              max={MAX_QTY}
              value={order.qty}
              onchange={(e) => setQty(Number((e.currentTarget as HTMLInputElement).value))}
            />
            <button type="button" aria-label="Increase quantity" disabled={order.qty >= MAX_QTY} onclick={() => setQty(order.qty + 1)}>+</button>
          </div>
        </div>
        <button
          type="button"
          class="btn primary review"
          aria-haspopup="dialog"
          onclick={(e) => onReview(e.currentTarget)}
        >
          Review order
        </button>
      </div>
      <p class="price-note">Price on request. Prices and stock are not shown until Jada confirms them.</p>

      <div class="usual">
        <button type="button" class="btn quiet" onclick={save}>Save my usual</button>
        {#if usual}
          <span class="usual-line" data-testid="usual-line">Your usual: {describe(usual)}</span>
          <button type="button" class="btn quiet" onclick={restore}>Restore</button>
          <button type="button" class="btn quiet" onclick={forget}>Forget my usual</button>
        {/if}
      </div>
      <p class="status" role="status" aria-live="polite">{status}</p>
    </div>
  </div>
</section>

<style>
  .counter {
    padding: clamp(20px, 4vw, 56px) 0 clamp(40px, 6vw, 80px);
    overflow-x: clip;
  }

  .counter-grid {
    display: grid;
    grid-template-columns: minmax(0, 1.15fr) minmax(0, 1fr);
    gap: clamp(24px, 5vw, 72px);
    align-items: center;
  }

  .stage {
    position: relative;
    height: clamp(460px, 62vh, 640px);
    display: grid;
    place-items: end center;
    container-type: inline-size;
  }

  .marking-box {
    position: absolute;
    inset: 0;
    display: grid;
    place-items: start center;
    padding-top: 4%;
    overflow: hidden;
    pointer-events: none;
  }

  .marking {
    grid-area: 1 / 1;
    font-family: var(--display);
    font-weight: 800;
    font-size: 33cqw;
    line-height: 1;
    letter-spacing: -0.06em;
    color: var(--ivory-deep);
    -webkit-text-stroke: 1px rgba(46, 32, 26, 0.14);
  }

  .bag-box {
    position: relative;
    height: min(calc(100% - 64px), 540px);
    aspect-ratio: 217 / 471;
    margin-bottom: 36px;
    display: grid;
  }

  .bag {
    grid-area: 1 / 1;
    margin: 0;
    position: relative;
    align-self: end;
  }

  /* Soft contact shadow on the shelf (solid colour, blurred; no gradient). */
  .bag::before {
    content: '';
    position: absolute;
    left: 8%;
    right: 4%;
    bottom: -6px;
    height: 14px;
    border-radius: 50%;
    background: rgba(46, 32, 26, 0.28);
    filter: blur(7px);
  }

  .bag img {
    position: relative;
    width: 100%;
    height: auto;
  }

  .ticket {
    position: absolute;
    right: -78px;
    bottom: 0;
    background: var(--ink);
    color: var(--ivory);
    font-family: var(--display);
    font-weight: 800;
    font-size: clamp(1.1rem, 2.2vw, 1.5rem);
    letter-spacing: -0.02em;
    padding: 6px 12px;
    line-height: 1.1;
  }

  .shelf {
    position: absolute;
    left: -100vw;
    right: 0;
    bottom: 36px;
    border-top: 1px solid var(--ink);
  }

  .stage-note {
    position: absolute;
    bottom: 6px;
    left: 0;
    font-size: 0.78rem;
    color: var(--ink-soft);
  }

  .controls {
    display: flex;
    flex-direction: column;
    gap: 18px;
  }

  h1 {
    font-size: clamp(2.6rem, 5vw, 4.6rem);
    font-weight: 800;
    letter-spacing: -0.035em;
    line-height: 0.98;
  }

  .copy-note {
    margin-top: -8px;
  }

  .intro {
    color: var(--ink-soft);
    max-width: 36ch;
  }

  .chips legend {
    display: flex;
    align-items: center;
    gap: 8px;
  }

  .sizes .chip span {
    font-family: var(--display);
    font-weight: 700;
    min-width: 76px;
    justify-content: center;
    font-size: 1.05rem;
  }

  .buy-row {
    display: flex;
    align-items: flex-end;
    gap: 12px;
    flex-wrap: wrap;
    border-top: 1px solid var(--hair);
    padding-top: 18px;
  }

  .review {
    flex: 1;
    min-width: 160px;
  }

  .price-note,
  .status {
    font-size: 0.86rem;
    color: var(--ink-soft);
  }

  .status:empty {
    display: none;
  }

  .usual {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 4px 12px;
    border-top: 1px solid var(--hair);
    padding-top: 8px;
  }

  .usual-line {
    font-weight: 600;
    font-size: 0.92rem;
  }

  /* Compact phone layout: bag and first buying action visible at 390px. */
  @media (max-width: 760px) {
    .counter {
      padding-top: 14px;
    }

    .counter-grid {
      grid-template-columns: 1fr;
      gap: 0;
    }

    .controls {
      display: contents;
    }

    .eyebrow {
      order: 1;
    }
    h1 {
      order: 2;
      font-size: 2.15rem;
      margin-top: 4px;
    }
    .copy-note {
      order: 3;
      margin: 6px 0 0;
    }
    .stage {
      order: 4;
      margin-top: 4px;
    }
    .sizes {
      order: 5;
      margin-top: 10px;
    }
    .roasts {
      order: 6;
      margin-top: 12px;
    }
    .buy-row {
      order: 7;
      margin-top: 14px;
      padding-top: 14px;
      flex-wrap: nowrap;
    }
    .price-note {
      order: 8;
      margin-top: 8px;
    }
    .intro {
      order: 9;
      margin-top: 12px;
    }
    .usual {
      order: 10;
      margin-top: 12px;
    }
    .status {
      order: 11;
      margin-top: 6px;
    }

    .bag-box {
      height: 206px;
      margin-bottom: 38px;
    }
    .shelf {
      bottom: 38px;
    }
    .stage {
      height: 262px;
    }
    .shelf {
      right: -100vw;
    }
    .ticket {
      right: -64px;
      font-size: 1rem;
      padding: 4px 9px;
    }
    .stage-note {
      bottom: 0;
      font-size: 0.72rem;
      line-height: 1.3;
    }
    .chips legend,
    .field-label {
      margin-bottom: 6px;
    }
    .sizes .chip span {
      min-width: 0;
    }
    .sizes {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
    }
    .sizes legend {
      grid-column: 1 / -1;
    }
    .sizes .chip span {
      width: 100%;
    }
    .review {
      min-width: 0;
    }
  }
</style>
