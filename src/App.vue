<script setup lang="ts">
import AboutSection from '@/components/AboutSection.vue'
import ContextMenu from '@/components/ContextMenu.vue'
import EducationSection from '@/components/EducationSection.vue'
import ExperienceSection from '@/components/ExperienceSection.vue'
import FooterSection from '@/components/FooterSection.vue'
import HeroSection from '@/components/HeroSection.vue'
import NavBar from '@/components/NavBar.vue'
import SkillsSection from '@/components/SkillsSection.vue'
</script>

<template>
  <div class="min-h-screen bg-white text-gray-900 transition-colors duration-300 dark:bg-gray-900 dark:text-gray-100">
    <NavBar />
    <main>
      <HeroSection />
      <AboutSection />
      <ExperienceSection />
      <SkillsSection />
      <EducationSection />
    </main>
    <FooterSection />
    <ContextMenu />
  </div>
</template>
