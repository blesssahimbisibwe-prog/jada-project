<script lang="ts">
  import { fly, fade } from 'svelte/transition'
  import { cubicOut } from 'svelte/easing'
  import { sizes, sizeById, roastLabel, MAX_QTY, type SizeId, type RoastId } from './catalogue'
  import { order } from './state.svelte'
  import { dur } from './motion'

  let { open, onClose }: { open: boolean; onClose: () => void } = $props()

  let panel = $state<HTMLElement | null>(null)
  let heading = $state<HTMLElement | null>(null)
  let copyStatus = $state('')

  const current = $derived(sizeById(order.size))

  const message = $derived(
    [
      'Hello Jada Coffee,',
      '',
      'I would like to order:',
      `${order.qty} × ${current.label} bag, ${roastLabel(current, order.roast)}`,
      ...(order.note.trim() ? ['', `Note: ${order.note.trim()}`] : []),
      '',
      'Could you confirm the price, availability and how I can collect or receive it?',
      'Thank you.',
    ].join('\n'),
  )

  $effect(() => {
    if (open && heading) {
      copyStatus = ''
      heading.focus()
    }
  })

  function setSize(id: SizeId) {
    order.size = id
    const s = sizeById(id)
    if (!s.roasts.some((r) => r.id === order.roast)) order.roast = s.roasts[0].id
  }

  function setQty(n: number) {
    order.qty = Math.min(MAX_QTY, Math.max(1, Math.round(Number.isFinite(n) ? n : 1)))
  }

  function onKeydown(e: KeyboardEvent) {
    if (!open) return
    if (e.key === 'Escape') {
      e.preventDefault()
      onClose()
      return
    }
    if (e.key === 'Tab' && panel) {
      const focusables = Array.from(
        panel.querySelectorAll<HTMLElement>(
          'button:not([disabled]), input:not([disabled]), select, textarea, [href], [tabindex]:not([tabindex="-1"])',
        ),
      )
      if (!focusables.length) return
      const first = focusables[0]
      const last = focusables[focusables.length - 1]
      if (e.shiftKey && (document.activeElement === first || document.activeElement === heading)) {
        e.preventDefault()
        last.focus()
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault()
        first.focus()
      }
    }
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(message)
      copyStatus = 'Message copied to your clipboard. Nothing was sent.'
    } catch {
      copyStatus = 'Your browser did not allow copying. You can select the text instead.'
    }
  }
</script>

<svelte:window onkeydown={onKeydown} />

{#if open}
  <div class="scrim" transition:fade={{ duration: dur(180) }} onclick={onClose} aria-hidden="true"></div>
  <div
    class="drawer"
    role="dialog"
    aria-modal="true"
    aria-labelledby="slip-title"
    bind:this={panel}
    transition:fly={{ x: 420, duration: dur(300), easing: cubicOut }}
  >
    <header class="drawer-head">
      <div>
        <p class="eyebrow">Counter slip</p>
        <h2 id="slip-title" tabindex="-1" bind:this={heading}>Review your order</h2>
      </div>
      <button type="button" class="close" onclick={onClose} aria-label="Close counter slip">×</button>
    </header>

    <div class="drawer-body">
      <fieldset class="chips">
        <legend>Size</legend>
        {#each sizes as s (s.id)}
          <label class="chip">
            <input type="radio" name="slip-size" checked={order.size === s.id} onchange={() => setSize(s.id)} />
            <span>{s.label}</span>
          </label>
        {/each}
      </fieldset>

      <fieldset class="chips">
        <legend>Roast <span class="tag">Sample data</span></legend>
        {#each current.roasts as r (r.id)}
          <label class="chip">
            <input type="radio" name="slip-roast" checked={order.roast === r.id} onchange={() => (order.roast = r.id as RoastId)} />
            <span>{r.label}</span>
          </label>
        {/each}
      </fieldset>

      <div class="field">
        <label class="field-label" for="slip-qty">Quantity</label>
        <div class="stepper">
          <button type="button" aria-label="Decrease quantity" disabled={order.qty <= 1} onclick={() => setQty(order.qty - 1)}>−</button>
          <input
            id="slip-qty"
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

      <div class="field">
        <label class="field-label" for="slip-note">Note for Jada (optional)</label>
        <input id="slip-note" class="input" type="text" maxlength="140" placeholder="For example: ground for a French press" bind:value={order.note} />
      </div>

      <div class="slip" data-testid="slip-summary">
        <dl>
          <dt>Bag</dt>
          <dd>{current.label}</dd>
          <dt>Roast</dt>
          <dd>{roastLabel(current, order.roast)}</dd>
          <dt>Quantity</dt>
          <dd>{order.qty}</dd>
          <dt>Price</dt>
          <dd>To be confirmed by Jada</dd>
        </dl>
      </div>

      <div>
        <p class="field-label">WhatsApp message this site could prepare</p>
        <div class="wa" data-testid="wa-message">
          <p class="message-preview">{message}</p>
        </div>
        <p class="fine">
          Preview only. This concept does not open WhatsApp, send a message or take an order. Jada's ordering number is still to be confirmed.
        </p>
      </div>

      <div class="actions">
        <button type="button" class="btn" onclick={copy}>Copy message text</button>
        <button type="button" class="btn primary" onclick={onClose}>Back to the counter</button>
      </div>
      <p class="fine" role="status" aria-live="polite">{copyStatus}</p>
    </div>
  </div>
{/if}

<style>
  .scrim {
    position: fixed;
    inset: 0;
    background: rgba(46, 32, 26, 0.42);
    z-index: 40;
  }

  .drawer {
    position: fixed;
    top: 0;
    right: 0;
    bottom: 0;
    width: min(460px, 100vw);
    background: var(--ivory);
    border-left: 1px solid var(--ink);
    z-index: 50;
    display: flex;
    flex-direction: column;
    overscroll-behavior: contain;
  }

  .drawer-head {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    gap: 16px;
    padding: 20px 22px 16px;
    border-bottom: 1px solid var(--hair-strong);
  }

  .drawer-head h2 {
    font-size: 1.8rem;
    margin-top: 4px;
  }

  .drawer-head h2:focus {
    outline: none;
  }

  .drawer-head h2:focus-visible {
    outline: 2px solid var(--accent);
  }

  .close {
    width: 44px;
    height: 44px;
    border: 1px solid var(--hair-strong);
    background: transparent;
    font-size: 1.6rem;
    line-height: 1;
    cursor: pointer;
    border-radius: var(--radius);
  }

  .drawer-body {
    padding: 20px 22px 32px;
    overflow-y: auto;
    display: flex;
    flex-direction: column;
    gap: 20px;
  }

  .chips legend {
    display: flex;
    gap: 8px;
    align-items: center;
  }

  .wa {
    background: #fff;
    border: 1px solid var(--hair-strong);
    border-left: 3px solid var(--accent);
    padding: 14px 16px;
  }

  .fine {
    font-size: 0.84rem;
    color: var(--ink-soft);
    margin-top: 8px;
  }

  .fine:empty {
    display: none;
  }

  .actions {
    display: flex;
    gap: 10px;
    flex-wrap: wrap;
  }

  .actions .btn {
    flex: 1;
  }
</style>
