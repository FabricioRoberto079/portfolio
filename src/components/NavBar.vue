<script setup lang="ts">
import { useScrollSpy } from '@composable/useScrollSpy'
import { useTheme } from '@composable/useTheme'
import { ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { techIcons } from '@/icons'

const { t, locale } = useI18n()
const { isDark, toggleTheme } = useTheme()

const navItems = ['home', 'about', 'experience', 'skills', 'education']
const { activeSection } = useScrollSpy(navItems)
const mobileMenuOpen = ref(false)

function setLocale(value: 'pt-BR' | 'en') {
  locale.value = value
  localStorage.setItem('locale', value)
}
</script>

<template>
  <nav class="sticky top-0 z-[60] border-b border-line1 bg-navbg backdrop-blur-[14px] transition-colors duration-300">
    <div class="mx-auto flex max-w-[1120px] flex-wrap items-center justify-between gap-4 px-4 py-3.5 sm:px-7">
      <a href="#home" class="flex items-center text-[17px] font-semibold text-tx1">
        <span class="inline-flex h-[26px] w-auto items-center [&>svg]:h-full [&>svg]:w-auto" aria-label="FR" v-html="techIcons.logo" />
      </a>

      <div class="hidden items-center gap-6 md:flex">
        <a
          v-for="item in navItems"
          :key="item"
          :href="`#${item}`"
          class="text-[13.5px] transition-colors duration-300"
          :class="activeSection === item
            ? 'font-semibold text-acc-strong'
            : 'text-tx2 hover:text-tx1'"
        >
          {{ t(`nav.${item}`) }}
        </a>
      </div>

      <div class="flex items-center gap-2.5">
        <div role="group" aria-label="Idioma" class="flex overflow-hidden rounded-[9px] border border-line3">
          <button
            class="px-[13px] py-2 text-[11.5px] font-semibold tracking-[0.04em] transition-colors duration-300"
            :class="locale === 'pt-BR' ? 'bg-acc/18 text-acc-strong' : 'bg-transparent text-mut1'"
            @click="setLocale('pt-BR')"
          >
            PT
          </button>
          <button
            class="px-[13px] py-2 text-[11.5px] font-semibold tracking-[0.04em] transition-colors duration-300"
            :class="locale === 'en' ? 'bg-acc/18 text-acc-strong' : 'bg-transparent text-mut1'"
            @click="setLocale('en')"
          >
            EN
          </button>
        </div>

        <button
          class="flex size-[34px] items-center justify-center rounded-[9px] border border-line3 text-mut1 transition-colors duration-300 hover:border-acc/55 hover:text-tx1"
          aria-label="Alternar tema"
          @click="toggleTheme"
        >
          <span class="inline-flex size-4 items-center justify-center" v-html="isDark ? techIcons.sun : techIcons.moon" />
        </button>

        <button
          class="flex size-[34px] items-center justify-center rounded-[9px] border border-line3 text-mut1 transition-colors duration-300 hover:border-acc/55 hover:text-tx1 md:hidden"
          aria-label="Toggle menu"
          @click="mobileMenuOpen = !mobileMenuOpen"
        >
          <svg class="size-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
            <path v-if="!mobileMenuOpen" stroke-linecap="round" stroke-linejoin="round" d="M4 6h16M4 12h16M4 18h16" />
            <path v-else stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>
    </div>

    <div v-if="mobileMenuOpen" class="border-t border-line1 bg-navbg px-4 py-4 backdrop-blur-[14px] sm:px-7 md:hidden">
      <div class="flex flex-col gap-2">
        <a
          v-for="item in navItems"
          :key="item"
          :href="`#${item}`"
          class="rounded-lg px-3 py-2 text-[13.5px] transition-colors"
          :class="activeSection === item
            ? 'bg-acc/18 font-semibold text-acc-strong'
            : 'text-tx2 hover:bg-hovbg hover:text-tx1'"
          @click="mobileMenuOpen = false"
        >
          {{ t(`nav.${item}`) }}
        </a>
      </div>
    </div>
  </nav>
</template>
