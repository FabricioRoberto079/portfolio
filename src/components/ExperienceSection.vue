<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'

const { t, tm } = useI18n()

const items = computed(() => tm('experience.items') as Array<{ company: string, role: string, period: string, description: string, tags: string[] }>)
</script>

<template>
  <section id="experience" class="px-4 py-16 sm:px-6 sm:py-20 lg:py-[100px]">
    <div class="mx-auto max-w-[1060px]">
      <div v-reveal class="mb-12">
        <span class="font-mono text-[13px] font-semibold text-acc-strong">
          {{ t('experience.sectionNumber') }}
        </span>
        <h2 class="mt-2 text-[clamp(24px,3.4vw,34px)] font-semibold tracking-[-0.01em] text-tx1">
          {{ t('experience.title') }}
        </h2>
        <p class="mt-2.5 text-[15px] text-mut1">
          {{ t('experience.subtitle') }}
        </p>
        <div class="section-bar mt-4" />
      </div>

      <div class="relative ml-1.5 border-l border-line3 pl-8">
        <div
          v-for="(item, index) in items"
          :key="index"
          class="relative mb-9 last:mb-0"
        >
          <div class="pulse-dot absolute -left-[37px] top-[26px] size-2.5 rounded-full bg-acc" />

          <div v-reveal="{ delay: Math.min(index * 90, 360) }">
            <div class="card p-6 sm:px-[26px]">
              <div class="flex flex-wrap items-baseline justify-between gap-3">
                <div>
                  <h3 class="text-lg font-semibold text-acc-soft">
                    {{ item.role }}
                  </h3>
                  <p class="mt-1 text-[13.5px] font-medium text-company">
                    {{ item.company }}
                  </p>
                </div>
                <span class="whitespace-nowrap font-mono text-[12.5px] text-mut2">
                  {{ item.period }}
                </span>
              </div>
              <p class="mt-3.5 text-sm leading-[1.68] text-tx2">
                {{ item.description }}
              </p>
              <div v-if="item.tags" class="mt-[18px] flex flex-wrap gap-2">
                <span
                  v-for="tag in item.tags"
                  :key="tag"
                  class="tag-acc"
                >
                  {{ tag }}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
