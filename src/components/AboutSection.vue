<script setup lang="ts">
import { useI18n } from 'vue-i18n'

const { t } = useI18n()
</script>

<template>
  <section id="about" class="border-y border-line1 bg-panel px-4 py-16 transition-colors duration-300 sm:px-6 sm:py-20 lg:py-[100px]">
    <div class="mx-auto max-w-[1060px]">
      <div v-reveal class="mb-9">
        <span class="font-mono text-[13px] font-semibold text-acc-strong">
          {{ t('about.sectionNumber') }}
        </span>
        <h2 class="mt-2 text-[clamp(24px,3.4vw,34px)] font-semibold tracking-[-0.01em] text-tx1">
          {{ t('about.title') }}
        </h2>
        <div class="section-bar mt-4" />
      </div>

      <p v-reveal="80" class="max-w-[760px] text-base leading-[1.75] text-tx2">
        {{ t('about.description') }}
      </p>

      <div class="mt-10 grid max-w-[640px] grid-cols-1 gap-4 sm:grid-cols-2">
        <div v-reveal="160">
          <div class="card flex items-center justify-center p-7">
            <p class="text-[19px] font-semibold text-acc-soft">
              {{ t('about.yearsExperience') }}
            </p>
          </div>
        </div>
        <div v-reveal="240">
          <div class="card flex items-center justify-center p-7">
            <p class="text-[19px] font-semibold text-acc-soft">
              {{ t('about.companies') }}
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
