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
  <div class="wrap">
    <div class="top">
    <div class="masthead">
      <p class="eyebrow">The Coffee Sessions <span class="tag">Proposed series</span></p>
      <h2 id="sessions-title" class="section-title">Conversations about growing, building and selling in Uganda.</h2>
      <p class="lede">
        A proposed editorial series from Jada. Each issue puts one honest question to a founder, farmer or
        builder over a cup of coffee.
      </p>
    </div>
    <figure class="portrait">
      <img src={holdingImage.src} alt={holdingImage.alt} width="495" height="619" loading="lazy" />
      <figcaption><span class="tag ink">Jada photo</span> Jada's 250g bag.</figcaption>
    </figure>
    </div>

    <article class="issue" aria-labelledby="issue-title">
      <div class="issue-meta">
        <span class="tag">Proposed first issue</span>
        <span class="num" aria-hidden="true">01</span>
      </div>
      <div class="issue-main">
        <h3 id="issue-title">What changed when we sold our first bag of coffee?</h3>
        <p class="standfirst">
          A sample of how the first issue could read: a short introduction and the questions it would ask.
          The answers would come from a real interview, so none are written here.
        </p>
        <button
          type="button"
          class="btn"
          aria-expanded={open}
          aria-controls="issue-body"
          onclick={() => (open = !open)}
        >
          {open ? 'Close the sample issue' : 'Read the sample issue'}
        </button>

        {#if open}
          <div id="issue-body" class="issue-body" transition:slide={{ duration: dur(260) }}>
            <h4>Introduction</h4>
            <p>
              Every coffee business has a first sale. Before it, there is a bag, a price that feels like a guess and a
              lot of hope. After it, something shifts. This issue would sit down with the people behind Jada to talk
              about that moment and what it taught them about building a business in Uganda.
            </p>
            <h4>Sample interview questions</h4>
            <ol>
              {#each questions as q (q)}<li>{q}</li>{/each}
            </ol>
            <p class="note">Questions only. Answers will be added after a real conversation with Jada.</p>
          </div>
        {/if}
      </div>
    </article>

    <div class="signup" aria-labelledby="signup-title">
      <div>
        <p class="eyebrow">Newsletter <span class="tag">Preview only</span></p>
        <h3 id="signup-title">Get each issue when it is published.</h3>
        <p class="fine">
          This is how a signup could look once Jada chooses a mailing list. There is no form here, and no email is
          collected.
        </p>
      </div>
      <div class="mock" aria-hidden="true">
        <span class="mock-input">your@email</span>
        <span class="mock-btn">Subscribe</span>
      </div>
    </div>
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
    align-items: end;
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

  .portrait figcaption {
    margin-top: 10px;
    font-size: 0.84rem;
    color: var(--ink-soft);
  }

  .masthead .eyebrow {
    display: flex;
    gap: 10px;
    align-items: center;
  }

  .issue {
    display: grid;
    grid-template-columns: 180px minmax(0, 1fr);
    gap: clamp(20px, 4vw, 56px);
    margin-top: clamp(36px, 6vw, 72px);
    border-top: 1px solid var(--ink);
    padding-top: 28px;
  }

  .issue-meta {
    display: flex;
    flex-direction: column;
    gap: 10px;
    align-items: flex-start;
  }

  .num {
    font-family: var(--display);
    font-weight: 800;
    font-size: 5rem;
    line-height: 1;
    color: var(--accent);
  }

  .issue-main {
    max-width: 680px;
  }

  .issue-main h3 {
    font-size: clamp(1.8rem, 4vw, 3rem);
  }

  .standfirst {
    margin: 16px 0 22px;
    color: var(--ink-soft);
    font-size: 1.08rem;
  }

  .issue-body {
    margin-top: 28px;
    border-top: 1px solid var(--hair-strong);
    padding-top: 24px;
  }

  .issue-body h4 {
    font-size: 1.1rem;
    margin: 0 0 10px;
  }

  .issue-body p + h4 {
    margin-top: 24px;
  }

  .issue-body ol {
    padding-left: 1.3em;
    margin: 0;
  }

  .issue-body li + li {
    margin-top: 8px;
  }

  .note {
    margin-top: 18px;
    font-size: 0.88rem;
    color: var(--ink-soft);
  }

  .signup {
    margin-top: clamp(40px, 6vw, 80px);
    border-top: 1px solid var(--hair-strong);
    padding-top: 28px;
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
    gap: 24px;
    align-items: end;
  }

  .signup .eyebrow {
    display: flex;
    gap: 10px;
    align-items: center;
  }

  .signup h3 {
    font-size: 1.5rem;
    margin: 8px 0;
  }

  .fine {
    font-size: 0.88rem;
    color: var(--ink-soft);
    max-width: 46ch;
  }

  .mock {
    display: flex;
    border: 1px dashed var(--hair-strong);
    opacity: 0.7;
  }

  .mock-input {
    flex: 1;
    padding: 14px;
    color: var(--ink-soft);
  }

  .mock-btn {
    padding: 14px 18px;
    border-left: 1px dashed var(--hair-strong);
    font-weight: 700;
  }

  @media (max-width: 760px) {
    .top,
    .issue,
    .signup {
      grid-template-columns: 1fr;
    }
    .issue-meta {
      flex-direction: row;
      align-items: center;
      justify-content: space-between;
    }
    .num {
      font-size: 3rem;
    }
  }
</style>
