<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { techIcons } from '@/icons'

const { t, tm } = useI18n()

const items = computed(() => tm('education.items') as Array<{ institution: string, degree: string, period: string }>)
</script>

<template>
  <section id="education" class="px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
    <div class="mx-auto max-w-4xl">
      <h2 v-reveal class="mb-8 text-center text-2xl font-bold text-gray-900 sm:mb-10 sm:text-3xl md:mb-12 dark:text-white">
        {{ t('education.title') }}
      </h2>

      <div class="space-y-4 sm:space-y-6">
        <div
          v-for="(item, index) in items"
          :key="index"
          v-reveal="{ delay: index * 100 }"
          class="lift group flex items-start gap-3 rounded-xl border border-gray-200 bg-white p-5 shadow-sm hover:border-primary-500/50 hover:shadow-lg hover:shadow-primary-500/10 sm:gap-4 sm:p-6 dark:border-gray-700 dark:bg-gray-800 dark:hover:border-primary-500/40"
        >
          <div class="mt-1 flex size-9 shrink-0 items-center justify-center rounded-full bg-primary-100 text-primary-600 transition-transform group-hover:rotate-6 group-hover:scale-110 sm:size-10 dark:bg-primary-900 dark:text-primary-400">
            <span class="inline-flex size-4 sm:size-5" v-html="techIcons.graduationCap" />
          </div>
          <div class="min-w-0">
            <h3 class="text-base font-semibold text-gray-900 sm:text-lg dark:text-white">
              {{ item.degree }}
            </h3>
            <p class="text-sm font-medium text-primary-600 sm:text-base dark:text-primary-400">
              {{ item.institution }}
            </p>
            <p class="mt-1 text-xs text-gray-500 sm:text-sm dark:text-gray-400">
              {{ item.period }}
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
