<template>
  <div>
    <PageHero
      :title="branch.name"
      :eyebrow="branch.typeLabel"
      :lede="branch.description"
      :image="branch.image"
      :image-alt="branch.imageAlt"
    />

    <section class="px-4 py-16 sm:px-6 lg:px-10">
      <div class="mx-auto grid max-w-[1440px] gap-6 lg:grid-cols-3">
        <GlassCard v-for="item in branch.highlights" :key="item.title">
          <h2 class="text-xl font-semibold tracking-tight">{{ item.title }}</h2>
          <p class="mt-3 text-sm leading-7 text-muted">{{ item.text }}</p>
        </GlassCard>
      </div>
    </section>

    <section v-if="branch.gallery?.length" class="px-4 pb-16 sm:px-6 lg:px-10">
      <div class="mx-auto max-w-[1440px]">
        <h2 class="text-2xl font-semibold tracking-tight">نگاهی به {{ branch.shortName }}</h2>
        <div class="mt-6 grid gap-4 lg:grid-cols-2">
          <div
            v-for="(photo, index) in branch.gallery"
            :key="photo.src"
            :class="[
              'relative overflow-hidden rounded-card',
              index === 0 ? 'aspect-[4/5] sm:aspect-[3/2] lg:row-span-2 lg:aspect-auto' : 'aspect-[3/2]',
            ]"
          >
            <CampusMedia
              fill
              :src="photo.src"
              :alt="photo.alt"
              sizes="(min-width: 1440px) 712px, (min-width: 1024px) 50vw, 100vw"
            />
          </div>
        </div>
      </div>
    </section>

    <section class="px-4 pb-16 sm:px-6 lg:px-10">
      <div class="mx-auto max-w-[720px]">
        <LocationCard :branch="branch" />
      </div>
    </section>

    <CtaSection :body="ctaBody" />
  </div>
</template>

<script setup lang="ts">
import type { Branch } from '~/types/models'

const props = defineProps<{
  branch: Branch
}>()

const ctaBody = computed(() =>
  `ثبت‌نام اولیه برای ${props.branch.name}. ظرفیت کلاس‌ها محدود است؛ از صفحهٔ ثبت‌نام با پروین رنجبر (۰۹۱۲۴۶۶۹۰۴۹) تماس بگیرید.`,
)
</script>
