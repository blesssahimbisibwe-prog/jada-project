<script lang="ts">
  import { sizeById, product } from './catalogue'
  import { order } from './state.svelte'
  import { prefersReducedMotion } from './motion'

  const bag = sizeById('500g')

  function shop() {
    order.size = '500g'
    const target = document.getElementById('counter')
    target?.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'start' })
    // Move keyboard focus to the selected size without a second jump.
    document.querySelector<HTMLInputElement>('#counter input[name="size"][value="500g"]')?.focus({ preventScroll: true })
  }
</script>

<!-- Phone-only opening. Desktop keeps the counter as its first screen. -->
<section class="campaign" aria-labelledby="campaign-title">
  <h1 id="campaign-title">Good coffee. Grown&nbsp;here.</h1>
  <div class="block">
    <figure class="pack" style:--ratio={bag.bag.width / bag.bag.height}>
      <img src={bag.bag.src} alt={product.bagAlt} width={bag.bag.width} height={bag.bag.height} />
      <figcaption class="weight">{bag.label}</figcaption>
    </figure>
  </div>
  <button type="button" class="btn primary cta" onclick={shop}>Shop the 500g bag</button>
</section>

<style>
  .campaign {
    display: none;
  }

  @media (max-width: 760px) {
    .campaign {
      display: flex;
      flex-direction: column;
      gap: 14px;
      /* Fill the first screen under the 56px header. */
      min-height: calc(100svh - 56px);
      padding: 18px var(--gutter) 20px;
    }

    h1 {
      font-size: clamp(2.6rem, 12.4vw, 3.4rem);
      font-weight: 800;
      letter-spacing: -0.04em;
      line-height: 0.95;
    }

    /* Colour block from Jada's red gift bag; the pack is cropped by its edges. */
    .block {
      position: relative;
      flex: 1;
      min-height: 320px;
      background: var(--accent);
      overflow: hidden;
      margin: 0 calc(-1 * var(--gutter));
    }

    /* Sized by width so the pack reads at 360 to 430px; the block crops its base. */
    .pack {
      position: absolute;
      left: 50%;
      top: 16%;
      width: 88%;
      aspect-ratio: var(--ratio);
      margin: 0;
      transform: translateX(-50%) rotate(-3deg);
      transform-origin: 50% 0;
      container-type: inline-size;
      animation: settle 320ms var(--ease) both;
    }

    .pack img {
      width: 100%;
      height: 100%;
    }

    .weight {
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

    @keyframes settle {
      from {
        transform: translateX(-50%) translateY(6%) rotate(-3deg);
      }
    }

    .cta {
      width: 100%;
      min-height: 56px;
      font-size: 1.1rem;
    }
  }
</style>
