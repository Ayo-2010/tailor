<template>
  <footer class="footer">
    <div class="wrap">
      <div class="footer__top">
        <div class="footer__brand">
          <NuxtLink class="footer__brand-link" to="/" aria-label="Washford Wears — home">
            <span class="footer__monogram" aria-hidden="true">W</span>
            <span class="footer__brand-text">
              <strong>Washford Wears</strong>
              <small>The Tech Tailor</small>
            </span>
          </NuxtLink>
          <p class="footer__blurb">
            Bespoke agbada, native wear and corporate tailoring. Cut by hand in Lagos,
            finished for wherever you're going.
          </p>
          <a class="footer__talk" href="https://wa.me/2349034658485" target="_blank" rel="noopener">
            Start a conversation
            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M7 17 17 7M9 7h8v8" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
          </a>
        </div>

        <nav class="footer__col" aria-label="Explore">
          <p>Explore</p>
          <NuxtLink to="/atelier">The atelier</NuxtLink>
          <NuxtLink to="/services">Services</NuxtLink>
          <NuxtLink to="/process">Process</NuxtLink>
          <NuxtLink to="/lookbook">Lookbook</NuxtLink>
          <NuxtLink to="/pricing">Pricing</NuxtLink>
        </nav>

        <nav class="footer__col" aria-label="Services">
          <p>Services</p>
          <NuxtLink to="/services">Agbada</NuxtLink>
          <NuxtLink to="/services">Native wears</NuxtLink>
          <NuxtLink to="/services">Kaftan</NuxtLink>
          <NuxtLink to="/services">Corporate</NuxtLink>
          <NuxtLink to="/services">Wedding ensembles</NuxtLink>
        </nav>

        <div class="footer__col">
          <p>Contact</p>
          <a href="tel:+2349034658485">+234 903 465 8485</a>
          <a href="https://instagram.com/washford_wears" target="_blank" rel="noopener">@washford_wears</a>
          <p class="footer__address">
            Lagos, Nigeria<br />
            Mon – Sat · 9:00 – 18:00<br />
            By appointment
          </p>
          <NuxtLink class="footer__book" to="/visit">Book a fitting</NuxtLink>
        </div>
      </div>

      <div class="footer__word" aria-hidden="true">Washford</div>

      <div class="footer__bottom">
        <p>© {{ year }} Washford Wears. All rights reserved.</p>
        <p class="footer__tags">
          #WashfordWears <span>·</span> #YourTailorNextDoor <span>·</span> #TheSignatureOfIdentity
        </p>
        <a class="footer__top-link" href="#top">
          Back to top
          <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M12 19V5m0 0-6 6m6-6 6 6" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
        </a>
      </div>
    </div>
  </footer>
</template>

<script setup lang="ts">
const year = new Date().getFullYear()
</script>

<style scoped>
.footer {
  position: relative;
  overflow: clip;
  padding-top: clamp(3.5rem, 7vw, 6rem);
  padding-bottom: 1.5rem;
  background: var(--ink);
  color: var(--paper);
  background-image:
    radial-gradient(900px 500px at 90% 0%, rgba(165, 115, 61, 0.14), transparent 62%),
    radial-gradient(700px 500px at 0% 90%, rgba(201, 160, 107, 0.05), transparent 60%);
}

.footer__top {
  display: grid;
  grid-template-columns: minmax(0, 1.7fr) minmax(0, 0.65fr) minmax(0, 0.75fr) minmax(0, 0.9fr);
  gap: clamp(1.5rem, 4vw, 4rem);
  padding-bottom: clamp(3rem, 6vw, 4.5rem);
  border-bottom: 1px solid var(--line-light);
}

.footer__brand-link {
  display: inline-flex;
  align-items: center;
  gap: 0.7rem;
}

.footer__monogram {
  display: grid;
  place-items: center;
  width: 2.4rem;
  height: 2.4rem;
  border-radius: 50%;
  border: 1px solid rgba(241, 235, 225, 0.28);
  font-family: var(--font-display);
  font-size: 1.2rem;
  font-style: italic;
  line-height: 1;
  transition:
    background-color 0.5s var(--ease-soft),
    border-color 0.5s var(--ease-soft);
}

.footer__brand-link:hover .footer__monogram {
  border-color: var(--gold);
  background: var(--gold);
}

.footer__brand-text {
  display: flex;
  flex-direction: column;
  gap: 0.1rem;
}

.footer__brand-text strong {
  font-family: var(--font-display);
  font-size: 1.05rem;
  font-weight: 500;
  letter-spacing: 0.01em;
  line-height: 1.1;
}

.footer__brand-text small {
  font-size: 0.5rem;
  font-weight: 700;
  letter-spacing: 0.22em;
  text-transform: uppercase;
  color: var(--gold-soft);
}

.footer__blurb {
  max-width: 30ch;
  margin-top: 1.2rem;
  font-size: 0.82rem;
  line-height: 1.7;
  color: var(--muted-light);
}

.footer__talk {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  margin-top: 1.4rem;
  padding-bottom: 0.3rem;
  border-bottom: 1px solid rgba(201, 160, 107, 0.5);
  font-size: 0.6rem;
  font-weight: 700;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--gold-soft);
  transition:
    color 0.4s var(--ease-soft),
    gap 0.4s var(--ease);
}

.footer__talk:hover {
  gap: 0.7rem;
  color: var(--paper);
}

.footer__talk svg {
  width: 0.7rem;
  height: 0.7rem;
}

.footer__col {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 0.5rem;
}

.footer__col > p:first-child {
  margin-bottom: 0.5rem;
  font-size: 0.52rem;
  font-weight: 700;
  letter-spacing: 0.22em;
  text-transform: uppercase;
  color: var(--gold-soft);
}

.footer__col a {
  font-size: 0.8rem;
  line-height: 1.5;
  color: var(--muted-light);
  transition:
    color 0.4s var(--ease-soft),
    transform 0.4s var(--ease);
}

.footer__col a:hover {
  color: var(--paper);
  transform: translateX(2px);
}

.footer__address {
  margin-top: 0.35rem;
  font-size: 0.72rem;
  line-height: 1.7;
  color: rgba(241, 235, 225, 0.4);
}

.footer__col .footer__book {
  margin-top: 0.5rem;
  padding: 0.45rem 0.85rem;
  border: 1px solid rgba(241, 235, 225, 0.2);
  border-radius: 999px;
  font-size: 0.55rem;
  font-weight: 700;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--paper);
}

.footer__col .footer__book:hover {
  border-color: var(--gold);
  background: var(--gold);
  transform: none;
}

/* ---------- giant wordmark ---------- */

.footer__word {
  padding-block: clamp(2rem, 5vw, 4rem) clamp(1.5rem, 4vw, 3rem);
  font-family: var(--font-display);
  font-size: clamp(3.4rem, 14.2vw, 12.5rem);
  font-weight: 400;
  line-height: 0.78;
  letter-spacing: -0.055em;
  text-align: center;
  text-transform: uppercase;
  color: transparent;
  -webkit-text-stroke: 1px rgba(241, 235, 225, 0.24);
  user-select: none;
}

.footer__bottom {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem 1.5rem;
  padding-top: 1.4rem;
  border-top: 1px solid var(--line-light);
}

.footer__bottom p {
  font-size: 0.56rem;
  font-weight: 600;
  letter-spacing: 0.1em;
  line-height: 1.6;
  text-transform: uppercase;
  color: rgba(241, 235, 225, 0.38);
}

.footer__tags span {
  margin-inline: 0.2rem;
  color: var(--gold-soft);
}

.footer__top-link {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  font-size: 0.56rem;
  font-weight: 700;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--muted-light);
  transition: color 0.4s var(--ease-soft);
}

.footer__top-link svg {
  width: 0.7rem;
  height: 0.7rem;
}

.footer__top-link:hover {
  color: var(--paper);
}

@media (max-width: 900px) {
  .footer__top {
    grid-template-columns: 1fr 1fr;
  }

  .footer__brand {
    grid-column: 1 / -1;
    margin-bottom: 1rem;
  }

  .footer__blurb {
    max-width: 40ch;
  }
}

@media (max-width: 560px) {
  .footer__top {
    grid-template-columns: 1fr;
    gap: 2rem;
  }

  .footer__brand {
    grid-column: auto;
    margin-bottom: 0;
  }

  .footer__col {
    gap: 0.4rem;
  }

  .footer__word {
    font-size: 15.5vw;
    letter-spacing: -0.04em;
  }

  .footer__bottom {
    align-items: flex-start;
  }

  .footer__tags {
    display: none;
  }
}
</style>
