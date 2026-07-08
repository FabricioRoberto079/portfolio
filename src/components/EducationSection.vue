<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { techIcons } from '@/icons'

const { t, tm } = useI18n()

const items = computed(() => tm('education.items') as Array<{ institution: string, degree: string, period: string }>)
</script>

<template>
  <section id="education" class="px-4 py-16 sm:px-6 sm:py-20 lg:py-[100px]">
    <div class="mx-auto max-w-[1060px]">
      <div v-reveal class="mb-12">
        <span class="font-mono text-[13px] font-semibold text-acc-strong">
          {{ t('education.sectionNumber') }}
        </span>
        <h2 class="mt-2 text-[clamp(24px,3.4vw,34px)] font-semibold tracking-[-0.01em] text-tx1">
          {{ t('education.title') }}
        </h2>
        <div class="section-bar mt-4" />
      </div>

      <div class="max-w-[640px] space-y-4">
        <div
          v-for="(item, index) in items"
          :key="index"
          v-reveal="{ delay: 100 + index * 100 }"
        >
          <div class="card flex items-start gap-[18px] p-[26px]">
            <div class="flex size-11 shrink-0 items-center justify-center rounded-full bg-acc/13 text-acc-strong">
              <span class="inline-flex size-[22px]" v-html="techIcons.graduationCap" />
            </div>
            <div class="min-w-0">
              <h3 class="text-[17px] font-semibold text-tx1">
                {{ item.degree }}
              </h3>
              <p class="mt-1 text-[14.5px] font-medium text-acc-soft">
                {{ item.institution }}
              </p>
              <p class="mt-1.5 font-mono text-[12.5px] text-mut2">
                {{ item.period }}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
