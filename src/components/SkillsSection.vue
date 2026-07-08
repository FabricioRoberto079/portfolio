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
  ai: 'IA',
}
</script>

<template>
  <section id="skills" class="border-y border-line1 bg-panel px-4 py-16 transition-colors duration-300 sm:px-6 sm:py-20 lg:py-[100px]">
    <div class="mx-auto max-w-[1060px]">
      <div v-reveal class="mb-12">
        <span class="font-mono text-[13px] font-semibold text-acc-strong">
          {{ t('skills.sectionNumber') }}
        </span>
        <h2 class="mt-2 text-[clamp(24px,3.4vw,34px)] font-semibold tracking-[-0.01em] text-tx1">
          {{ t('skills.title') }}
        </h2>
        <p class="mt-2.5 text-[15px] text-mut1">
          {{ t('skills.subtitle') }}
        </p>
        <div class="section-bar mt-4" />
      </div>

      <div class="grid grid-cols-1 gap-[18px] sm:grid-cols-2 lg:grid-cols-3">
        <div
          v-for="(category, index) in categories"
          :key="index"
          v-reveal="{ delay: (index % 3) * 90 }"
        >
          <div class="card h-full p-6">
            <div class="mb-[18px] flex items-center gap-3">
              <div class="flex size-10 items-center justify-center rounded-[10px] bg-acc/12 font-mono text-xs font-semibold text-acc-strong">
                <span v-html="iconMap[category.icon] || '{ }'" />
              </div>
              <h3 class="text-[17px] font-semibold text-tx1">
                {{ category.name }}
              </h3>
            </div>
            <div class="flex flex-wrap gap-2">
              <span
                v-for="item in category.items"
                :key="item"
                class="chip-neutral"
              >
                {{ item }}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
