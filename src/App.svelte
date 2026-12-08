<script lang="ts">
  import { tick } from 'svelte'
  import Counter from './lib/Counter.svelte'
  import SlipDrawer from './lib/SlipDrawer.svelte'
  import Gifting from './lib/Gifting.svelte'
  import Business from './lib/Business.svelte'
  import Sessions from './lib/Sessions.svelte'
  import Sourcing from './lib/Sourcing.svelte'
  import { logoImage } from './lib/catalogue'

  let slipOpen = $state(false)
  let returnFocus: HTMLElement | null = null

  function openSlip(trigger: HTMLElement) {
    returnFocus = trigger
    slipOpen = true
  }

  async function closeSlip() {
    slipOpen = false
    await tick()
    returnFocus?.focus()
  }

  const nav = [
    { href: '#counter', label: 'Shop' },
    { href: '#gifting', label: 'Gifting' },
    { href: '#business', label: 'Business' },
    { href: '#sessions', label: 'Sessions' },
    { href: '#sourcing', label: 'Sourcing' },
  ]
</script>

<a class="skip" href="#counter">Skip to the coffee counter</a>

<div class="page" inert={slipOpen}>
  <header class="site-header">
    <div class="wrap bar">
      <a class="brand" href="#counter" aria-label="Jada Coffee, back to the counter">
        <img class="logo" src={logoImage.src} alt="" width="424" height="223" />
      </a>
      <span class="concept-label">Independent redesign concept</span>
      <nav aria-label="Sections">
        <ul>
          {#each nav as item (item.href)}
            <li><a href={item.href}>{item.label}</a></li>
          {/each}
        </ul>
      </nav>
    </div>
  </header>

  <main>
    <Counter onReview={openSlip} />
    <Gifting />
    <Business />
    <Sessions />
    <Sourcing />
  </main>

  <footer class="site-footer">
    <div class="wrap foot">
      <div>
        <p class="foot-title">Independent redesign concept</p>
        <p>
          This preview is a design proposal for Jada Coffee Uganda. It is not Jada's official website and it takes no
          orders. Nothing on this page sends a message, submits a form, collects an email or takes a payment.
        </p>
      </div>
      <div>
        <p>
          Jada logo and photos were supplied for this preview and still need Jada's approval. One bag photo (500g) is
          shown for every size, and the hamper is an illustration. Roast options are sample data. Prices, stock,
          hamper contents and delivery are not shown because Jada has not confirmed them.
        </p>
        <p class="small">Typefaces: Sora and Urbanist, SIL Open Font License, served from this site.</p>
      </div>
      <a class="btn" href="#counter">Back to the counter</a>
    </div>
  </footer>
</div>

<SlipDrawer open={slipOpen} onClose={closeSlip} />

<style>
  .skip {
    position: absolute;
    left: 12px;
    top: -60px;
    z-index: 100;
    background: var(--ink);
    color: var(--ivory);
    padding: 10px 14px;
  }

  .skip:focus {
    top: 12px;
  }

  .site-header {
    position: sticky;
    top: 0;
    z-index: 20;
    background: var(--ivory);
    border-bottom: 1px solid var(--hair-strong);
  }

  .bar {
    display: flex;
    align-items: center;
    gap: 16px;
    min-height: 60px;
  }

  .brand {
    text-decoration: none;
  }

  .brand {
    display: block;
  }

  .logo {
    height: 42px;
    width: auto;
  }

  .concept-label {
    font-size: 0.7rem;
    font-weight: 700;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    border: 1px solid var(--accent);
    color: var(--accent);
    padding: 3px 7px;
    border-radius: var(--radius);
  }

  nav {
    margin-left: auto;
  }

  nav ul {
    list-style: none;
    display: flex;
    gap: 4px;
    margin: 0;
    padding: 0;
  }

  nav a {
    display: inline-flex;
    align-items: center;
    min-height: 44px;
    padding: 0 12px;
    font-weight: 600;
    text-decoration: none;
  }

  nav a:hover {
    text-decoration: underline;
  }

  .site-footer {
    background: var(--ink);
    color: var(--ivory);
    padding: clamp(40px, 6vw, 72px) 0;
  }

  .foot {
    display: grid;
    grid-template-columns: 1.2fr 1fr auto;
    gap: 32px;
    align-items: start;
  }

  .foot p + p {
    margin-top: 12px;
  }

  .foot-title {
    font-family: var(--display);
    font-weight: 700;
    font-size: 1.3rem;
    margin-bottom: 10px;
  }

  .small {
    font-size: 0.84rem;
    opacity: 0.8;
  }

  .foot :global(.btn) {
    border-color: var(--ivory);
    color: var(--ivory);
  }

  .foot :global(.btn:hover) {
    background: var(--ivory);
    color: var(--ink);
  }

  @media (max-width: 760px) {
    .bar {
      flex-wrap: wrap;
      gap: 4px 10px;
      min-height: 0;
      padding-top: 8px;
    }
    .logo {
      height: 34px;
    }
    .concept-label {
      font-size: 0.62rem;
      margin-left: auto;
    }
    nav {
      margin-left: 0;
      width: 100%;
      overflow-x: auto;
      border-top: 1px solid var(--hair);
    }
    nav ul {
      gap: 0;
    }
    nav a {
      padding: 0 10px;
      min-height: 40px;
      font-size: 0.95rem;
    }
    nav li:first-child a {
      padding-left: 0;
    }
    .foot {
      grid-template-columns: 1fr;
    }
  }
</style>
