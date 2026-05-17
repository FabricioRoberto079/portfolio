<script setup lang="ts">
import { useI18n } from 'vue-i18n'

const { t } = useI18n()
</script>

<template>
  <section id="about" class="bg-gray-50 px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24 dark:bg-gray-800/50">
    <div class="mx-auto max-w-4xl">
      <h2 v-reveal class="mb-8 text-center text-2xl font-bold text-gray-900 sm:mb-10 sm:text-3xl md:mb-12 dark:text-white">
        {{ t('about.title') }}
      </h2>

      <p v-reveal="100" class="mx-auto mb-8 max-w-3xl text-center text-sm leading-relaxed text-gray-600 sm:mb-10 sm:text-base dark:text-gray-300">
        {{ t('about.description') }}
      </p>

      <div class="mx-auto grid max-w-2xl grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4">
        <div v-reveal="200" class="lift flex items-center justify-center rounded-xl border border-gray-200 bg-white p-5 shadow-sm hover:border-primary-500/50 hover:shadow-lg hover:shadow-primary-500/10 sm:p-6 dark:border-gray-700 dark:bg-gray-800 dark:hover:border-primary-500/40">
          <p class="text-center text-lg font-bold text-primary-600 sm:text-xl md:text-2xl dark:text-primary-400">
            {{ t('about.yearsExperience') }}
          </p>
        </div>
        <div v-reveal="300" class="lift flex items-center justify-center rounded-xl border border-gray-200 bg-white p-5 shadow-sm hover:border-primary-500/50 hover:shadow-lg hover:shadow-primary-500/10 sm:p-6 dark:border-gray-700 dark:bg-gray-800 dark:hover:border-primary-500/40">
          <p class="text-center text-lg font-bold text-primary-600 sm:text-xl md:text-2xl dark:text-primary-400">
            {{ t('about.companies') }}
          </p>
        </div>
      </div>
    </div>
  </section>
</template>
