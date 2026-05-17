<script setup lang="ts">
import { ref, onMounted, onUnmounted, computed } from 'vue'
import { useI18n } from 'vue-i18n'

const { t } = useI18n()

const visible = ref(false)
const showShareSubmenu = ref(false)
const x = ref(0)
const y = ref(0)

const sections = ['home', 'about', 'experience', 'skills', 'education']
const currentSectionIndex = ref(0)

function detectCurrentSection() {
  const viewportMid = window.scrollY + window.innerHeight / 3
  let bestIdx = 0
  let bestTop = -Infinity
  sections.forEach((id, idx) => {
    const el = document.getElementById(id)
    if (!el)
      return
    const top = el.offsetTop
    if (top <= viewportMid && top > bestTop) {
      bestTop = top
      bestIdx = idx
    }
  })
  currentSectionIndex.value = bestIdx
}

const canGoBack = computed(() => currentSectionIndex.value > 0)
const canGoForward = computed(() => currentSectionIndex.value < sections.length - 1)

function onContextMenu(e: MouseEvent) {
  e.preventDefault()
  detectCurrentSection()
  visible.value = true
  showShareSubmenu.value = false

  const menuWidth = 260
  const menuHeight = 320
  x.value = e.clientX + menuWidth > window.innerWidth ? e.clientX - menuWidth : e.clientX
  y.value = e.clientY + menuHeight > window.innerHeight ? e.clientY - menuHeight : e.clientY
}

function close() {
  visible.value = false
  showShareSubmenu.value = false
}

function scrollToSection(idx: number) {
  const el = document.getElementById(sections[idx])
  if (el)
    el.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

function goBack() {
  if (!canGoBack.value)
    return
  scrollToSection(currentSectionIndex.value - 1)
  close()
}

function goForward() {
  if (!canGoForward.value)
    return
  scrollToSection(currentSectionIndex.value + 1)
  close()
}

function reload() {
  window.location.reload()
}

function copyPage() {
  navigator.clipboard.writeText(window.location.href)
  close()
}

function selectAll() {
  const selection = window.getSelection()
  if (!selection)
    return
  const range = document.createRange()
  range.selectNodeContents(document.body)
  selection.removeAllRanges()
  selection.addRange(range)
  close()
}

function shareLinkedin() {
  window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(window.location.href)}`, '_blank')
  close()
}

function shareTwitter() {
  window.open(`https://twitter.com/intent/tweet?url=${encodeURIComponent(window.location.href)}`, '_blank')
  close()
}

onMounted(() => {
  document.addEventListener('contextmenu', onContextMenu)
  document.addEventListener('click', close)
})

onUnmounted(() => {
  document.removeEventListener('contextmenu', onContextMenu)
  document.removeEventListener('click', close)
})
</script>

<template>
  <Teleport to="body">
    <Transition
      enter-active-class="transition duration-150 ease-out"
      enter-from-class="scale-95 opacity-0"
      enter-to-class="scale-100 opacity-100"
      leave-active-class="transition duration-100 ease-in"
      leave-from-class="scale-100 opacity-100"
      leave-to-class="scale-95 opacity-0"
    >
      <div
        v-if="visible"
        class="fixed z-[9999] min-w-[240px] origin-top-left rounded-xl border border-gray-700/60 bg-gray-900/95 p-1.5 shadow-2xl shadow-black/40 backdrop-blur-xl ring-1 ring-primary-500/10"
        :style="{ left: x + 'px', top: y + 'px' }"
        @click.stop
      >
        <button
          class="flex w-full items-center justify-between rounded-lg px-4 py-2.5 text-sm transition-colors disabled:cursor-not-allowed disabled:opacity-40"
          :class="canGoBack ? 'text-gray-200 hover:bg-gray-800' : 'text-gray-500'"
          :disabled="!canGoBack"
          @click="goBack"
        >
          <span>{{ t('contextMenu.back') }}</span>
          <span class="font-mono text-xs text-gray-500">&#x2191;</span>
        </button>
        <button
          class="flex w-full items-center justify-between rounded-lg px-4 py-2.5 text-sm transition-colors disabled:cursor-not-allowed disabled:opacity-40"
          :class="canGoForward ? 'text-gray-200 hover:bg-gray-800' : 'text-gray-500'"
          :disabled="!canGoForward"
          @click="goForward"
        >
          <span>{{ t('contextMenu.forward') }}</span>
          <span class="font-mono text-xs text-gray-500">&#x2193;</span>
        </button>
        <button
          class="flex w-full items-center justify-between rounded-lg px-4 py-2.5 text-sm text-gray-200 transition-colors hover:bg-gray-800"
          @click="reload"
        >
          <span>{{ t('contextMenu.reload') }}</span>
          <span class="font-mono text-xs text-gray-500">Ctrl+R</span>
        </button>

        <div class="my-1.5 border-t border-gray-700/50" />

        <button
          class="flex w-full items-center justify-between rounded-lg px-4 py-2.5 text-sm text-gray-200 transition-colors hover:bg-gray-800"
          @click="copyPage"
        >
          <span>{{ t('contextMenu.copy') }}</span>
          <span class="font-mono text-xs text-gray-500">Ctrl+C</span>
        </button>
        <button
          class="flex w-full items-center justify-between rounded-lg px-4 py-2.5 text-sm text-gray-200 transition-colors hover:bg-gray-800"
          @click="selectAll"
        >
          <span>{{ t('contextMenu.selectAll') }}</span>
          <span class="font-mono text-xs text-gray-500">Ctrl+A</span>
        </button>

        <div class="my-1.5 border-t border-gray-700/50" />

        <div class="relative">
          <button
            class="flex w-full items-center justify-between rounded-lg px-4 py-2.5 text-sm text-gray-200 transition-colors hover:bg-gray-800"
            @click.stop="showShareSubmenu = !showShareSubmenu"
          >
            <span>{{ t('contextMenu.share') }}</span>
            <span class="text-gray-500">&#x203A;</span>
          </button>

          <Transition
            enter-active-class="transition duration-100 ease-out"
            enter-from-class="scale-95 opacity-0"
            enter-to-class="scale-100 opacity-100"
            leave-active-class="transition duration-75 ease-in"
            leave-from-class="scale-100 opacity-100"
            leave-to-class="scale-95 opacity-0"
          >
            <div
              v-if="showShareSubmenu"
              class="absolute bottom-0 left-full ml-1 min-w-[160px] origin-top-left rounded-xl border border-gray-700/60 bg-gray-900/95 p-1.5 shadow-2xl shadow-black/40 backdrop-blur-xl ring-1 ring-primary-500/10"
            >
              <button
                class="flex w-full items-center gap-3 rounded-lg px-4 py-2.5 text-sm text-gray-200 transition-colors hover:bg-gray-800"
                @click="shareLinkedin"
              >
                <svg class="size-4" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" /></svg>
                {{ t('contextMenu.shareLinkedin') }}
              </button>
              <button
                class="flex w-full items-center gap-3 rounded-lg px-4 py-2.5 text-sm text-gray-200 transition-colors hover:bg-gray-800"
                @click="shareTwitter"
              >
                <svg class="size-4" fill="currentColor" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" /></svg>
                {{ t('contextMenu.shareTwitter') }}
              </button>
            </div>
          </Transition>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>
