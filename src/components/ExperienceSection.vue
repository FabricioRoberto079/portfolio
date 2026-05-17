<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'

const { t, tm } = useI18n()

const items = computed(() => tm('experience.items') as Array<{ company: string, role: string, period: string, description: string, tags: string[] }>)
</script>

<template>
  <section id="experience" class="px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
    <div class="mx-auto max-w-5xl">
      <div v-reveal class="mb-10 sm:mb-12 md:mb-14">
        <span class="font-mono text-xs font-bold text-primary-500 sm:text-sm dark:text-primary-400">
          {{ t('experience.sectionNumber') }}
        </span>
        <h2 class="mt-2 text-2xl font-bold text-gray-900 sm:text-3xl md:text-4xl dark:text-white">
          {{ t('experience.title') }}
        </h2>
        <p class="mt-2 text-sm text-gray-500 sm:mt-3 sm:text-base dark:text-gray-400">
          {{ t('experience.subtitle') }}
        </p>
        <div class="mt-4 h-1 w-16 rounded-full bg-primary-500" />
      </div>

      <div class="relative ml-2 border-l border-gray-300 pl-6 sm:ml-4 sm:pl-8 dark:border-gray-700">
        <div
          v-for="(item, index) in items"
          :key="index"
          class="relative mb-8 last:mb-0 sm:mb-10"
        >
          <!-- Timeline dot (always visible, pulsing) -->
          <div class="pulse-dot absolute -left-[calc(1.5rem+5px)] top-6 size-2.5 rounded-full bg-primary-500 sm:-left-[calc(2rem+5px)]" />

          <!-- Card -->
          <div
            v-reveal="{ delay: index * 120 }"
            class="lift rounded-xl border border-gray-200 bg-white p-5 hover:border-primary-500/50 hover:shadow-xl hover:shadow-primary-500/10 sm:p-6 dark:border-gray-700 dark:bg-gray-800/80 dark:hover:border-primary-500/40"
          >
            <div class="flex flex-col justify-between gap-2 sm:flex-row sm:items-start">
              <div>
                <h3 class="text-base font-semibold text-primary-500 sm:text-lg md:text-xl dark:text-primary-400">
                  {{ item.role }}
                </h3>
                <p class="mt-1 text-xs text-gray-600 sm:text-sm dark:text-gray-400">
                  <span class="font-medium text-primary-600 dark:text-primary-300">{{ item.company }}</span>
                </p>
              </div>
              <span class="shrink-0 font-mono text-xs text-gray-500 sm:text-sm dark:text-gray-400">
                {{ item.period }}
              </span>
            </div>
            <p class="mt-3 text-xs leading-relaxed text-gray-600 sm:mt-4 sm:text-sm dark:text-gray-300">
              {{ item.description }}
            </p>
            <div v-if="item.tags" class="mt-4 flex flex-wrap gap-1.5 sm:mt-5 sm:gap-2">
              <span
                v-for="tag in item.tags"
                :key="tag"
                class="tag-hover rounded-full border border-primary-500/30 bg-primary-500/5 px-3 py-1 text-xs font-medium text-primary-700 hover:border-primary-500/60 hover:bg-primary-500/10 dark:border-primary-400/25 dark:bg-primary-400/5 dark:text-primary-300 dark:hover:border-primary-400/60 dark:hover:bg-primary-400/10"
              >
                {{ tag }}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
