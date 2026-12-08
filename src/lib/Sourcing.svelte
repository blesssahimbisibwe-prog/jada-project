<section id="sourcing" class="section" aria-labelledby="sourcing-title">
  <div class="wrap">
    <p class="eyebrow">Sourcing</p>
    <h2 id="sourcing-title" class="section-title">Bought from Ugandan farmers.</h2>

    <div class="story">
      <figure class="placeholder-photo tall">
        <strong>Photo to request from Jada</strong>
        <span>A buying day with farmers, with their consent to appear.</span>
      </figure>
      <div class="text">
        <p class="big">
          Jada Coffee is a Kampala-based Ugandan coffee company that buys its coffee directly from farmers and roasts
          it for sale in Uganda and beyond.
        </p>
        <p>
          This section is where that relationship would be told properly: who Jada buys from, how a buying day works
          and what happens to the coffee between the farm and the bag. Those details will be added only from Jada's
          own account.
        </p>
        <p class="source">
          Source: published company listings, including the Uganda Coffee Roasters Company Profile Catalogue (July
          2024). To be confirmed by Jada before launch. No variety, farm, district or tasting note is assigned to any
          product here.
        </p>
      </div>
      <figure class="placeholder-photo wide">
        <strong>Photo to request from Jada</strong>
        <span>Coffee being weighed or sorted at a Jada buying point.</span>
      </figure>
    </div>
  </div>
</section>

<style>
  .story {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(0, 1.1fr);
    gap: clamp(24px, 4vw, 56px);
    margin-top: clamp(28px, 5vw, 56px);
  }

  .tall {
    min-height: 420px;
    grid-row: span 2;
  }

  .wide {
    min-height: 220px;
  }

  .text {
    display: flex;
    flex-direction: column;
    gap: 16px;
  }

  .big {
    font-family: var(--display);
    font-size: clamp(1.3rem, 2.4vw, 1.8rem);
    line-height: 1.3;
    letter-spacing: -0.01em;
  }

  .source {
    font-size: 0.84rem;
    color: var(--ink-soft);
    border-top: 1px solid var(--hair);
    padding-top: 12px;
  }

  @media (max-width: 760px) {
    .story {
      grid-template-columns: 1fr;
    }
    .tall {
      min-height: 280px;
      grid-row: auto;
    }
  }
</style>
