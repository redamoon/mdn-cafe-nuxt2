<template>
  <LayoutWrapper>
    <LayoutVisual
      title="Information"
      :height="40"
      visual="visual-information"
    />
    <div class="container w-full mx-auto pt-20 pb-20 px-6 md:px-0">
      <h2 class="text-xl pb-5 border-b border-gray-500 border-solid font-bold">
        {{ item?.title }}
      </h2>
      <div class="pt-4 mb-4">
        <time class="text-gray-700 text-base">
          {{ formatDate(item?.date) }}
        </time>
      </div>
      <!-- eslint-disable-next-line vue/no-v-html -->
      <div class="mb-20" v-html="item?.body"></div>
      <BaseButton name="お知らせへ戻る" link="/information/" />
    </div>
  </LayoutWrapper>
</template>

<script setup>
const route = useRoute()
const { get } = useMicroCMS()

const { data: item } = await useAsyncData(
  `information-${route.params.id}`,
  async () => {
    return await get(`/information/${route.params.id}`)
  }
)
</script>
