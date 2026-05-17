<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'

const { t, tm } = useI18n()

const categories = computed(() => tm('skills.categories') as Array<{ name: string, icon: string, items: string[] }>)

const iconMap: Record<string, string> = {
  code: '{ }',
  frontend: '&lt;/&gt;',
  database: 'DB',
  devops: '&gt;&gt;&gt;',
  tools: ':::',
  ai: '+',
}
</script>

<template>
  <section id="skills" class="px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24 dark:bg-gray-800/30">
    <div class="mx-auto max-w-5xl">
      <div v-reveal class="mb-10 sm:mb-12 md:mb-14">
        <span class="font-mono text-xs font-bold text-primary-500 sm:text-sm dark:text-primary-400">
          {{ t('skills.sectionNumber') }}
        </span>
        <h2 class="mt-2 text-2xl font-bold text-gray-900 sm:text-3xl md:text-4xl dark:text-white">
          {{ t('skills.title') }}
        </h2>
        <p class="mt-2 text-sm text-gray-500 sm:mt-3 sm:text-base dark:text-gray-400">
          {{ t('skills.subtitle') }}
        </p>
        <div class="mt-4 h-1 w-16 rounded-full bg-primary-500" />
      </div>

      <div class="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
        <div
          v-for="(category, index) in categories"
          :key="index"
          v-reveal="{ delay: index * 90 }"
          class="lift group rounded-xl border border-gray-200 bg-white p-5 hover:border-primary-500/40 hover:shadow-lg hover:shadow-primary-500/10 sm:p-6 dark:border-gray-700 dark:bg-gray-800/60 dark:hover:border-primary-500/30"
        >
          <div class="mb-4 flex items-center gap-3 sm:mb-5">
            <div class="flex size-9 items-center justify-center rounded-lg bg-primary-500/10 font-mono text-xs font-bold text-primary-400 transition-all group-hover:scale-110 group-hover:bg-primary-500/20 sm:size-10 sm:text-sm">
              <span v-html="iconMap[category.icon] || '{ }'" />
            </div>
            <h3 class="text-base font-semibold text-gray-900 sm:text-lg dark:text-white">
              {{ category.name }}
            </h3>
          </div>
          <div class="flex flex-wrap gap-1.5 sm:gap-2">
            <span
              v-for="item in category.items"
              :key="item"
              class="tag-hover rounded-full border border-gray-300 px-2.5 py-1 text-xs font-medium text-gray-600 hover:border-primary-500/60 hover:text-primary-600 sm:px-3 sm:py-1.5 dark:border-gray-600 dark:text-gray-300 dark:hover:border-primary-400/60 dark:hover:text-primary-300"
            >
              {{ item }}
            </span>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
