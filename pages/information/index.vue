<template>
  <LayoutWrapper>
    <LayoutVisual
      title="Information"
      :height="40"
      visual="visual-information"
    />
    <div class="w-full md:max-w-3xl mx-auto pt-20">
      <div class="mb-20">
        <LayoutInformationList
          v-for="(item, index) in items"
          :id="item.id"
          :key="index"
          :date="item.date"
          :title="item.title"
        />
      </div>
      <BaseButton name="トップへ戻る" link="/" />
    </div>
  </LayoutWrapper>
</template>

<script setup>
const { get } = useMicroCMS()

const { data: items } = await useAsyncData('information-list', async () => {
  const res = await get('/information')
  return res?.contents ?? []
})
</script>
