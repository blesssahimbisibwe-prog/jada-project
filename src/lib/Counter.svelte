<script lang="ts">
  import { fade, fly } from 'svelte/transition'
  import { cubicOut } from 'svelte/easing'
  import { product, roasts, sizes, sizeById, roastById, roastFor, MAX_QTY, type SizeId, type RoastId } from './catalogue'
  import { order, loadUsual, saveUsual, forgetUsual, type Selection } from './state.svelte'
  import { dur } from './motion'

  let { onReview }: { onReview: (trigger: HTMLElement) => void } = $props()

  let usual = $state<Selection | null>(null)
  let status = $state('')

  $effect(() => {
    usual = loadUsual()
  })

  const current = $derived(sizeById(order.size))
  const hasRoasts = $derived(current.roasts.length > 0)
  const stripRoast = $derived(roastById(order.roast))

  function selectSize(id: SizeId) {
    order.size = id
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
    const r = roastFor(s, sel.roast)
    return `${sel.qty} × ${s.label}${r ? `, ${r.label}` : ''}`
  }

  function save() {
    const sel = { size: order.size, roast: order.roast, qty: order.qty }
    if (saveUsual(sel)) {
      usual = sel
      status = 'Saved on this device.'
    } else {
      status = 'This browser blocked saving.'
    }
  }

  function restore() {
    if (!usual) return
    selectSize(usual.size)
    order.roast = usual.roast
    setQty(usual.qty)
    status = ''
  }

  function forget() {
    forgetUsual()
    usual = null
    status = 'Removed from this device.'
  }
</script>

<section id="counter" class="counter" aria-labelledby="counter-title">
  <div class="wrap counter-grid">
    <div class="stage">
      <div class="marking-box" aria-hidden="true">
        {#key current.marking}
          <span class="marking" in:fade={{ duration: dur(260) }} out:fade={{ duration: dur(160) }}>{current.marking}</span>
        {/key}
      </div>
      <!-- The bag rises from behind the shelf once, on first render (CSS only, never replays). -->
      <div class="bag-box">
        <div class="rise">
          {#key current.id}
            <figure
              class="bag"
              style:--scale={current.bag.scale}
              style:--ratio={current.bag.width / current.bag.height}
              in:fly={{ y: 18, duration: dur(320), easing: cubicOut }}
              out:fade={{ duration: dur(140) }}
            >
              <img src={current.bag.src} alt={product.bagAlt} width={current.bag.width} height={current.bag.height} data-testid="bag-image" />
              <figcaption class="bag-weight"><span class="visually-hidden">Selected size: </span><span data-testid="bag-weight">{current.label}</span></figcaption>
            </figure>
          {/key}
        </div>
      </div>
      <div class="shelf" aria-hidden="true"></div>
    </div>

    <div class="controls">
      <h1 id="counter-title">Good coffee. Grown&nbsp;here.</h1>

      <fieldset class="chips sizes">
        <legend>Size</legend>
        {#each sizes as s (s.id)}
          <label class="chip">
            <input type="radio" name="size" value={s.id} checked={order.size === s.id} onchange={() => selectSize(s.id)} />
            <span>{s.label}</span>
          </label>
        {/each}
      </fieldset>

      <fieldset class="chips roasts" disabled={!hasRoasts}>
        <legend>Roast {#if !hasRoasts}<span class="tag ink">Listed for 500g</span>{/if}</legend>
        {#each roasts as r (r.id)}
          <label class="chip">
            <input
              type="radio"
              name="roast"
              value={r.id}
              checked={hasRoasts && order.roast === r.id}
              onchange={() => selectRoast(r.id)}
            />
            <span>{r.label}</span>
          </label>
        {/each}
      </fieldset>

      <figure class="strip">
        <div class="strip-frame">
          {#key stripRoast.id}
            <img
              src={stripRoast.photo.src}
              alt={stripRoast.photo.alt}
              width="540"
              height="180"
              data-testid="roast-strip"
              data-roast={stripRoast.id}
              transition:fade={{ duration: dur(280) }}
            />
          {/key}
        </div>
        <figcaption>
          Illustrative, not Jada's beans. Photo:
          <a href="https://commons.wikimedia.org/wiki/File:Coffee_Roast_Levels_4_-_The_Home_Roaster_Color_Chart.jpg" target="_blank" rel="noopener noreferrer">Michael Allen Smith</a>,
          <a href="https://creativecommons.org/licenses/by-sa/2.0/" target="_blank" rel="noopener noreferrer">CC BY-SA 2.0</a>
        </figcaption>
      </figure>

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
        <button type="button" class="btn primary review" aria-haspopup="dialog" onclick={(e) => onReview(e.currentTarget)}>
          Review order
        </button>
      </div>

      <div class="usual">
        <button type="button" class="btn quiet" onclick={save}>Save my usual</button>
        {#if usual}
          <span class="usual-line" data-testid="usual-line">{describe(usual)}</span>
          <button type="button" class="btn quiet" onclick={restore}>Restore</button>
          <button type="button" class="btn quiet" onclick={forget}>Forget</button>
        {/if}
        <span class="status" role="status" aria-live="polite">{status}</span>
      </div>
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
    height: clamp(460px, 64vh, 640px);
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
    aspect-ratio: 0.75;
    margin-bottom: 36px;
    /* Clip only below the shelf line so the bag can rise from behind it. */
    clip-path: inset(-100vmax -100vmax -10px -100vmax);
  }

  .rise {
    height: 100%;
    display: grid;
    animation: rise 300ms var(--ease) both;
  }

  @keyframes rise {
    from {
      transform: translateY(calc(100% + 12px));
    }
    to {
      transform: none;
    }
  }

  /* Bags are drawn to scale with each other: 1kg fills the box, 250g is about two thirds as tall. */
  .bag {
    grid-area: 1 / 1;
    margin: 0;
    position: relative;
    align-self: end;
    justify-self: center;
    height: calc(var(--scale) * 100%);
    aspect-ratio: var(--ratio);
    container-type: inline-size;
  }

  /* Soft contact shadow on the shelf (solid colour, blurred; no gradient). */
  .bag::before {
    content: '';
    position: absolute;
    left: 8%;
    right: 4%;
    bottom: -6px;
    height: 12px;
    border-radius: 50%;
    background: rgba(46, 32, 26, 0.28);
    filter: blur(6px);
  }

  .bag img {
    position: relative;
    width: 100%;
    height: 100%;
  }

  /* Weight printed on the illustration's label. */
  .bag-weight {
    position: absolute;
    left: 50%;
    top: 65%;
    transform: translate(-50%, -50%);
    font-family: var(--display);
    font-weight: 800;
    font-size: 15cqw;
    letter-spacing: -0.03em;
    line-height: 1;
    color: var(--ink);
  }

  .shelf {
    position: absolute;
    left: -100vw;
    right: 0;
    bottom: 36px;
    border-top: 1px solid var(--ink);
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
    margin-bottom: 6px;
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

  .roasts .chip span {
    min-width: 96px;
    justify-content: center;
  }

  .roasts:disabled .chip span {
    opacity: 0.4;
    border-style: dashed;
  }

  .roasts:disabled .chip input {
    cursor: not-allowed;
  }

  /* Fixed-size strip: photos crossfade inside it, nothing around it moves. */
  .strip {
    margin: 0;
  }

  .strip-frame {
    display: grid;
    aspect-ratio: 4 / 1;
    overflow: hidden;
    background: var(--ink);
  }

  .strip-frame img {
    grid-area: 1 / 1;
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  .strip figcaption {
    margin-top: 6px;
    font-size: 0.72rem;
    color: var(--ink-soft);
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

  .usual {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 0 12px;
    margin-top: -8px;
  }

  .usual-line {
    font-weight: 600;
    font-size: 0.92rem;
  }

  .status {
    font-size: 0.86rem;
    color: var(--ink-soft);
  }

  /* Compact phone layout: product, sizes and the review action in the first screen. */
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

    h1 {
      order: 1;
      font-size: 2.15rem;
      margin: 0;
    }
    .stage {
      order: 2;
      height: 252px;
    }
    .sizes {
      order: 3;
      margin-top: 12px;
    }
    .roasts {
      order: 4;
      margin-top: 12px;
    }
    .strip {
      order: 5;
      margin-top: 12px;
    }
    .buy-row {
      order: 6;
      margin-top: 12px;
      padding-top: 12px;
      flex-wrap: nowrap;
    }
    .usual {
      order: 7;
      margin-top: 6px;
    }

    .bag-box {
      height: 226px;
      margin-bottom: 16px;
    }
    .shelf {
      bottom: 16px;
      right: -100vw;
    }
    .chips legend,
    .field-label {
      margin-bottom: 6px;
    }
    .sizes {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
    }
    .roasts {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
    }
    .sizes legend,
    .roasts legend {
      grid-column: 1 / -1;
    }
    .sizes .chip span,
    .roasts .chip span {
      width: 100%;
      min-width: 0;
    }
    .strip-frame {
      aspect-ratio: 5 / 1;
    }
    .strip figcaption {
      font-size: 0.66rem;
    }
    .review {
      min-width: 0;
    }
  }
</style>
