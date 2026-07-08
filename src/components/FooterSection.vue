<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { techIcons } from '@/icons'

const { t } = useI18n()
const year = new Date().getFullYear()

const navItems = ['home', 'about', 'experience', 'skills', 'education']
</script>

<template>
  <footer class="border-t border-line1 px-4 pb-9 pt-16 transition-colors duration-300 sm:px-7">
    <div class="mx-auto max-w-[1060px]">
      <!-- 3-column layout -->
      <div class="mb-12 grid grid-cols-1 gap-10 md:grid-cols-3">
        <!-- Column 1: Logo + Description + Social -->
        <div>
          <div class="mb-3.5 flex items-center gap-2.5">
            <span class="inline-flex h-[18px] items-center text-acc-soft [&>svg]:h-full [&>svg]:w-auto" aria-label="FR" v-html="techIcons.logo" />
            <span class="text-base font-semibold text-tx1">Fabrício Roberto</span>
          </div>
          <p class="mb-5 text-[13.5px] leading-[1.65] text-mut1">
            {{ t('footer.description') }}
          </p>
          <div class="flex gap-2.5">
            <a
              href="https://github.com/FabricioRoberto079"
              target="_blank"
              rel="noopener noreferrer"
              class="flex size-9 items-center justify-center rounded-[9px] border border-line3 text-mut1 transition-all duration-300 hover:-translate-y-0.5 hover:border-acc/55 hover:text-tx1"
              aria-label="GitHub"
            >
              <svg class="size-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" /></svg>
            </a>
            <a
              href="https://www.linkedin.com/in/fabricio-roberto-a1144727a/"
              target="_blank"
              rel="noopener noreferrer"
              class="flex size-9 items-center justify-center rounded-[9px] border border-line3 text-mut1 transition-all duration-300 hover:-translate-y-0.5 hover:border-acc/55 hover:text-tx1"
              aria-label="LinkedIn"
            >
              <svg class="size-4" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" /></svg>
            </a>
            <a
              href="mailto:fabricioroberto360@gmail.com"
              class="flex size-9 items-center justify-center rounded-[9px] border border-line3 text-mut1 transition-all duration-300 hover:-translate-y-0.5 hover:border-acc/55 hover:text-tx1"
              aria-label="Email"
            >
              <svg class="size-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
            </a>
          </div>
        </div>

        <!-- Column 2: Links -->
        <div>
          <h3 class="mb-4 text-[13px] font-semibold tracking-[0.08em] text-tx1">
            {{ t('footer.links') }}
          </h3>
          <nav class="flex flex-col gap-2.5">
            <a
              v-for="item in navItems"
              :key="item"
              :href="`#${item}`"
              class="text-[13.5px] text-mut1 transition-colors hover:text-acc-soft"
            >
              {{ t(`nav.${item}`) }}
            </a>
          </nav>
        </div>

        <!-- Column 3: Contact -->
        <div>
          <h3 class="mb-4 text-[13px] font-semibold tracking-[0.08em] text-tx1">
            {{ t('footer.contactTitle') }}
          </h3>
          <div class="flex flex-col gap-2.5 text-[13.5px] text-mut1">
            <a href="mailto:fabricioroberto360@gmail.com" class="transition-colors hover:text-acc-soft">
              fabricioroberto360@gmail.com
            </a>
            <a href="https://www.linkedin.com/in/fabricio-roberto-a1144727a/" target="_blank" rel="noopener noreferrer" class="transition-colors hover:text-acc-soft">
              linkedin.com/in/fabricio-roberto
            </a>
            <a href="https://github.com/FabricioRoberto079" target="_blank" rel="noopener noreferrer" class="transition-colors hover:text-acc-soft">
              github.com/FabricioRoberto079
            </a>
          </div>
        </div>
      </div>

      <!-- Bottom bar -->
      <div class="flex flex-wrap items-center justify-between gap-3.5 border-t border-line1 pt-7">
        <span class="text-[12.5px] text-mut2">
          &copy; {{ year }} Fabrício Roberto. {{ t('footer.rights') }}
        </span>
        <a
          href="https://github.com/FabricioRoberto079/portfolio"
          target="_blank"
          rel="noopener noreferrer"
          class="inline-flex items-center gap-2 text-[12.5px] text-mut1 transition-colors hover:text-acc-soft"
        >
          <svg class="size-[15px]" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" /></svg>
          {{ t('footer.sourceCode') }}
        </a>
      </div>
    </div>
  </footer>
</template>
