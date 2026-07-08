<script setup lang="ts">
import profilePhoto from '@images/fr.webp'
import { useI18n } from 'vue-i18n'

const { t } = useI18n()
</script>

<template>
  <section id="home" class="relative grid min-h-[92vh] place-items-center overflow-hidden px-4 pb-[100px] pt-20 sm:px-6">
    <div class="hero-blob-1" />
    <div class="hero-blob-2" />
    <div class="hero-dots" />

    <div class="relative z-[1] flex w-full max-w-[780px] flex-col items-center text-center">
      <div class="anim-fade-up delay-50 relative mb-[38px]">
        <div class="hero-avatar-glow" />
        <img
          :src="profilePhoto"
          :alt="t('hero.name')"
          class="anim-float relative block size-56 rounded-[44px] object-cover shadow-[0_24px_55px_rgb(0_0_0/45%),0_8px_22px_rgb(0_0_0/30%)] sm:size-[280px] sm:rounded-[56px]"
        >
      </div>
      <p class="anim-fade-up delay-150 mb-2.5 font-mono text-sm text-tx2">
        {{ t('hero.greeting') }}<span class="anim-blink ml-1 text-acc">_</span>
      </p>
      <h1 class="hero-title anim-fade-up delay-250 mb-3.5 text-[clamp(32px,5.4vw,54px)] font-semibold leading-[1.08] tracking-[-0.02em]">
        {{ t('hero.name') }}
      </h1>
      <p class="anim-fade-up delay-350 mb-[18px] text-[clamp(17px,2.4vw,21px)] font-medium text-acc-soft">
        {{ t('hero.title') }}
      </p>
      <p class="anim-fade-up delay-450 mb-[34px] max-w-[580px] text-base leading-[1.7] text-tx2">
        {{ t('hero.bio') }}
      </p>

      <div class="anim-fade-up delay-550 mb-[34px] flex flex-wrap justify-center gap-3.5">
        <a href="mailto:fabricioroberto360@gmail.com" class="btn-primary">
          {{ t('hero.cta') }}
        </a>
        <a href="#experience" class="btn-secondary">
          {{ t('hero.viewWork') }}
        </a>
      </div>

      <div class="anim-fade-up delay-650 flex justify-center gap-[22px]">
        <a
          href="https://github.com/FabricioRoberto079"
          target="_blank"
          rel="noopener noreferrer"
          class="text-mut1 transition-all duration-300 hover:-translate-y-[3px] hover:text-acc-strong"
          aria-label="GitHub"
        >
          <svg class="size-[22px]" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" /></svg>
        </a>
        <a
          href="https://www.linkedin.com/in/fabricio-roberto-a1144727a/"
          target="_blank"
          rel="noopener noreferrer"
          class="text-mut1 transition-all duration-300 hover:-translate-y-[3px] hover:text-acc-strong"
          aria-label="LinkedIn"
        >
          <svg class="size-[22px]" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" /></svg>
        </a>
        <a
          href="mailto:fabricioroberto360@gmail.com"
          class="text-mut1 transition-all duration-300 hover:-translate-y-[3px] hover:text-acc-strong"
          aria-label="Email"
        >
          <svg class="size-[22px]" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
        </a>
      </div>
    </div>
  </section>
</template>
