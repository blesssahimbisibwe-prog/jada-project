<script lang="ts">
  import { tick } from 'svelte'
  import Counter from './lib/Counter.svelte'
  import SlipDrawer from './lib/SlipDrawer.svelte'
  import Gifting from './lib/Gifting.svelte'
  import Business from './lib/Business.svelte'
  import Sessions from './lib/Sessions.svelte'
  import Sourcing from './lib/Sourcing.svelte'
  import Campaign from './lib/Campaign.svelte'
  import { logoImage } from './lib/catalogue'

  let slipOpen = $state(false)
  let menuOpen = $state(false)
  let menuButton = $state<HTMLButtonElement | null>(null)

  function onKeydown(e: KeyboardEvent) {
    if (e.key === 'Escape' && menuOpen) {
      menuOpen = false
      menuButton?.focus()
    }
  }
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

<svelte:window onkeydown={onKeydown} />

<a class="skip" href="#counter">Skip to the coffee counter</a>

<div class="page" inert={slipOpen}>
  <header class="site-header">
    <div class="wrap bar">
      <a class="brand" href="#counter" aria-label="Jada Coffee, back to the counter">
        <img class="logo" src={logoImage.src} alt="" width="424" height="223" />
      </a>
      <span class="concept-label">Independent redesign concept</span>
      <button
        type="button"
        class="menu-button"
        aria-expanded={menuOpen}
        aria-controls="site-nav"
        bind:this={menuButton}
        onclick={() => (menuOpen = !menuOpen)}
      >
        {menuOpen ? 'Close' : 'Menu'}
      </button>
      <nav id="site-nav" aria-label="Sections" class:open={menuOpen}>
        <ul>
          {#each nav as item (item.href)}
            <li><a href={item.href} onclick={() => (menuOpen = false)}>{item.label}</a></li>
          {/each}
        </ul>
      </nav>
    </div>
  </header>

  <main>
    <Campaign />
    <Counter onReview={openSlip} />
    <Gifting />
    <Business />
    <Sessions />
    <Sourcing />
  </main>

  <footer class="site-footer">
    <div class="wrap foot">
      <p>Independent redesign concept. No orders or enquiries are sent.</p>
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
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 20px;
    flex-wrap: wrap;
  }

  .foot :global(.btn) {
    border-color: var(--ivory);
    color: var(--ivory);
  }

  .foot :global(.btn:hover) {
    background: var(--ivory);
    color: var(--ink);
  }

  .menu-button {
    display: none;
  }

  /* Phones: slim one-row header with a Menu button. */
  @media (max-width: 760px) {
    .site-header {
      position: sticky;
    }
    .bar {
      position: relative;
      gap: 10px;
      min-height: 56px;
    }
    .logo {
      height: 34px;
    }
    .concept-label {
      border: 0;
      padding: 0;
      color: var(--ink-soft);
      font-size: 0.68rem;
      font-weight: 600;
      letter-spacing: 0.02em;
      text-transform: none;
      line-height: 1.2;
      max-width: 9.5em;
    }
    .menu-button {
      display: inline-flex;
      align-items: center;
      margin-left: auto;
      min-height: 44px;
      min-width: 72px;
      justify-content: center;
      padding: 0 14px;
      border: 1px solid var(--ink);
      border-radius: var(--radius);
      background: transparent;
      font-weight: 700;
      cursor: pointer;
    }
    nav {
      display: none;
      position: absolute;
      top: 100%;
      left: 0;
      right: 0;
      background: var(--ivory);
      border-bottom: 1px solid var(--ink);
    }
    nav.open {
      display: block;
    }
    nav ul {
      flex-direction: column;
      gap: 0;
      padding: 4px var(--gutter) 12px;
    }
    nav li + li {
      border-top: 1px solid var(--hair);
    }
    nav a {
      width: 100%;
      min-height: 52px;
      padding: 0;
      font-family: var(--display);
      font-size: 1.3rem;
      font-weight: 700;
    }
  }
</style>
