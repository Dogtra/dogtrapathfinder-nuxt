<template>
  <div v-if="data">
    <ImageBanner :banner="data.manualBanner" />
    <ProductUserGuideBanner :manuals="navigationManuals" />
    <SearchBanner :manuals="navigationManuals" />
  </div>
</template>

<script setup lang="ts">
import type { Manual } from '~/stores/manual'
import manualBannerQuery from '~/graphql/manual-banner/manual-banner.gql?raw'
import manualsQuery from '~/graphql/manual/manuals.gql?raw'
import ProductUserGuideBanner from '~/components/Banner/ProductUserGuideBanner/index.vue'
import SearchBanner from '~/components/Banner/SearchBanner.vue'
import ImageBanner from '~/components/Banner/ImageBanner.vue'

const { locale } = useI18n()

const { data } = await useAsyncData('manuals', async () => {
  const [manuals, banner] = await Promise.all([
    strapiQuery<{ manuals: Manual[] }>(manualsQuery),
    strapiQuery(manualBannerQuery),
  ])
  return { manuals: manuals.manuals, manualBanner: banner.manualBanner ?? {} }
})

const navigationManuals = computed(() => manualsForNavigation(data.value?.manuals ?? [], locale.value))

useHead({ title: 'Manuals - Dogtra Pathfinder' })
</script>
