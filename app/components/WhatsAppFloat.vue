<template>
  <a
    class="wa"
    href="https://wa.me/2349034658485?text=Hello%20Washford%20Wears%2C%20I%27d%20like%20to%20enquire%20about%20a%20fitting."
    target="_blank"
    rel="noopener"
    aria-label="Chat with Washford Wears on WhatsApp"
  >
    <span class="wa__icon" aria-hidden="true">
      <svg viewBox="0 0 24 24" fill="none">
        <path
          d="M20.5 11.6a8.5 8.5 0 0 1-12.6 7.46L3.5 20.5l1.44-4.28A8.5 8.5 0 1 1 20.5 11.6Z"
          stroke="currentColor"
          stroke-width="1.3"
          stroke-linejoin="round"
        />
        <path
          d="M9.1 7.9c.2-.02.42.02.6.45l.62 1.42c.08.19.05.4-.06.55l-.5.6c-.13.16-.16.38-.05.57.4.68 1.02 1.3 1.7 1.7.19.11.41.08.57-.05l.6-.5c.15-.11.36-.14.55-.06l1.42.62c.43.18.47.4.45.6-.07.75-.6 1.45-1.3 1.6-.55.12-1.24.16-2.5-.36-1.55-.64-2.87-1.96-3.5-3.5-.5-1.2-.47-1.9-.35-2.45.14-.7.8-1.25 1.55-1.32Z"
          fill="currentColor"
        />
      </svg>
    </span>
    <span class="wa__text">
      <strong>Chat with us</strong>
      <small>WhatsApp</small>
    </span>
  </a>
</template>

<style scoped>
.wa {
  position: fixed;
  right: clamp(1rem, 2.5vw, 1.75rem);
  bottom: clamp(1rem, 2.5vw, 1.75rem);
  z-index: 70;
  display: inline-flex;
  align-items: center;
  gap: 0.7rem;
  padding: 0.5rem 1rem 0.5rem 0.5rem;
  border: 1px solid rgba(241, 235, 225, 0.14);
  border-radius: 999px;
  background: var(--ink);
  color: var(--paper);
  box-shadow: 0 18px 40px -20px rgba(23, 18, 15, 0.65);
  transition:
    transform 0.55s var(--ease),
    background-color 0.4s var(--ease-soft),
    box-shadow 0.55s var(--ease-soft);
}

.wa:hover {
  transform: translateY(-3px);
  background: var(--ink-soft);
  box-shadow: 0 24px 50px -24px rgba(23, 18, 15, 0.8);
}

.wa__icon {
  display: grid;
  place-items: center;
  width: 2.35rem;
  height: 2.35rem;
  border-radius: 50%;
  background: var(--gold);
  color: var(--paper-soft);
  transition: transform 0.55s var(--ease);
}

.wa:hover .wa__icon {
  transform: rotate(-8deg) scale(1.04);
}

.wa__icon svg {
  width: 1.25rem;
  height: 1.25rem;
}

.wa__text {
  display: flex;
  flex-direction: column;
  gap: 0.05rem;
  padding-right: 0.2rem;
}

.wa__text strong {
  font-size: 0.64rem;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  line-height: 1.2;
}

.wa__text small {
  font-size: 0.5rem;
  font-weight: 600;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--muted-light);
}

@media (max-width: 560px) {
  .wa {
    padding: 0.4rem;
  }

  .wa__text {
    display: none;
  }

  .wa__icon {
    width: 2.6rem;
    height: 2.6rem;
  }
}
</style>
