<script setup lang="ts">
import { ref } from 'vue'
import { useScrollSpy } from '@composable/useScrollSpy'
import { useTheme } from '@composable/useTheme'
import { techIcons } from '@/icons'
import { useI18n } from 'vue-i18n'

const { t, locale } = useI18n()
const { isDark, toggleTheme } = useTheme()

const navItems = ['home', 'about', 'experience', 'skills', 'education']
const { activeSection } = useScrollSpy(navItems)
const mobileMenuOpen = ref(false)

function toggleLocale() {
  locale.value = locale.value === 'pt-BR' ? 'en' : 'pt-BR'
  localStorage.setItem('locale', locale.value)
}
</script>

<template>
  <nav class="sticky top-0 z-50 border-b border-gray-200 bg-white/80 backdrop-blur-md dark:border-gray-700 dark:bg-gray-900/80">
    <div class="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
      <a href="#" class="text-lg font-bold text-primary-600 dark:text-primary-400">
        FR
      </a>

      <div class="hidden items-center gap-6 md:flex">
        <a
          v-for="item in navItems"
          :key="item"
          :href="`#${item}`"
          class="link-underline text-sm transition-colors duration-300"
          :class="activeSection === item
            ? 'text-primary-600 font-semibold dark:text-primary-400 is-active'
            : 'text-gray-600 hover:text-primary-600 dark:text-gray-300 dark:hover:text-primary-400'"
        >
          {{ t(`nav.${item}`) }}
        </a>
      </div>

      <div class="flex items-center gap-3">
        <button
          class="rounded-lg border border-gray-200 px-3 py-1.5 text-xs font-medium transition-colors hover:bg-gray-100 dark:border-gray-600 dark:hover:bg-gray-800"
          @click="toggleLocale"
        >
          {{ locale === 'pt-BR' ? '🇧🇷 PT' : '🇺🇸 EN' }}
        </button>

        <button
          class="flex items-center justify-center rounded-lg border border-gray-200 px-3 py-1.5 transition-colors hover:bg-gray-100 dark:border-gray-600 dark:hover:bg-gray-800"
          @click="toggleTheme"
        >
          <span class="inline-flex size-4 items-center justify-center" v-html="isDark ? techIcons.sun : techIcons.moon" />
        </button>

        <button
          class="rounded-lg border border-gray-200 p-1.5 transition-colors hover:bg-gray-100 md:hidden dark:border-gray-600 dark:hover:bg-gray-800"
          @click="mobileMenuOpen = !mobileMenuOpen"
          aria-label="Toggle menu"
        >
          <svg class="size-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
            <path v-if="!mobileMenuOpen" stroke-linecap="round" stroke-linejoin="round" d="M4 6h16M4 12h16M4 18h16" />
            <path v-else stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>
    </div>

    <div v-if="mobileMenuOpen" class="border-t border-gray-200 bg-white/95 px-4 py-4 backdrop-blur-md sm:px-6 md:hidden dark:border-gray-700 dark:bg-gray-900/95">
      <div class="flex flex-col gap-3">
        <a
          v-for="item in navItems"
          :key="item"
          :href="`#${item}`"
          class="rounded-lg px-3 py-2 text-sm transition-colors"
          :class="activeSection === item
            ? 'text-primary-600 font-semibold bg-primary-50 dark:text-primary-400 dark:bg-primary-900/30'
            : 'text-gray-600 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800'"
          @click="mobileMenuOpen = false"
        >
          {{ t(`nav.${item}`) }}
        </a>
      </div>
    </div>
  </nav>
</template>
