<script lang="ts">
  import { slide } from 'svelte/transition'
  import { dur } from './motion'
  import { holdingImage } from './catalogue'

  let open = $state(false)

  const questions = [
    'What did you believe about the market before that first sale, and what turned out to be different?',
    'Who bought the first bag, and how did they find you?',
    'What did you have to learn about pricing, packaging or paperwork that week?',
    'What did the first sale change about how you buy coffee from farmers?',
    'What would you tell someone in Uganda about to sell their first product?',
  ]
</script>

<section id="sessions" class="section sessions" aria-labelledby="sessions-title">
  <div class="wrap top">
    <div>
      <p class="label"><span class="tag">Proposed series</span></p>
      <h2 id="sessions-title" class="section-title">The Coffee Sessions</h2>
      <p class="lede">Conversations about building a business in Uganda.</p>

      <article class="issue" aria-labelledby="issue-title">
        <span class="num" aria-hidden="true">01</span>
        <h3 id="issue-title">What changed when we sold our first bag of coffee?</h3>
        <button type="button" class="btn" aria-expanded={open} aria-controls="issue-body" onclick={() => (open = !open)}>
          {open ? 'Close the sample issue' : 'Read the sample issue'}
        </button>

        {#if open}
          <div id="issue-body" class="issue-body" transition:slide={{ duration: dur(260) }}>
            <p>
              Every coffee business has a first sale. Before it, there is a bag, a price that feels like a guess and a lot
              of hope. After it, something shifts. This issue would sit down with the people behind Jada to talk about that
              moment and what it taught them about building a business in Uganda.
            </p>
            <h4>Interview questions</h4>
            <ol>
              {#each questions as q (q)}<li>{q}</li>{/each}
            </ol>
            <p class="note">Questions only. Answers would come from a real interview.</p>
          </div>
        {/if}
      </article>
    </div>

    <figure class="portrait">
      <img src={holdingImage.src} alt={holdingImage.alt} width="495" height="619" loading="lazy" />
    </figure>
  </div>
</section>

<style>
  .sessions {
    background: var(--ivory-deep);
  }

  .top {
    display: grid;
    grid-template-columns: minmax(0, 1.6fr) minmax(0, 1fr);
    gap: clamp(24px, 5vw, 72px);
    align-items: start;
  }

  .portrait {
    margin: 0;
  }

  .portrait img {
    width: 100%;
    height: auto;
    aspect-ratio: 4 / 5;
    object-fit: cover;
  }

  .label {
    margin-bottom: 10px;
  }

  .issue {
    margin-top: clamp(32px, 5vw, 56px);
    border-top: 1px solid var(--ink);
    padding-top: 24px;
    max-width: 680px;
  }

  .num {
    font-family: var(--display);
    font-weight: 800;
    font-size: 3rem;
    line-height: 1;
    color: var(--accent);
  }

  .issue h3 {
    font-size: clamp(1.7rem, 3.6vw, 2.6rem);
    margin: 10px 0 22px;
  }

  .issue-body {
    margin-top: 24px;
    border-top: 1px solid var(--hair-strong);
    padding-top: 20px;
  }

  .issue-body h4 {
    font-size: 1.1rem;
    margin: 22px 0 10px;
  }

  .issue-body ol {
    padding-left: 1.3em;
    margin: 0;
  }

  .issue-body li + li {
    margin-top: 8px;
  }

  .note {
    margin-top: 16px;
    font-size: 0.86rem;
    color: var(--ink-soft);
  }

  @media (max-width: 760px) {
    .top {
      grid-template-columns: 1fr;
    }
    .portrait {
      order: -1;
      margin: 0 calc(-1 * var(--gutter));
    }
    .portrait img {
      aspect-ratio: 4 / 3;
      object-position: 50% 25%;
    }
    .issue .btn {
      width: 100%;
    }
  }
</style>
