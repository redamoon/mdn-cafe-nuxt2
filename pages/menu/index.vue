<template>
  <LayoutWrapper>
    <LayoutVisual title="Menu" :height="40" visual="visual-menu" />
    <div class="container w-full mx-auto pt-20 pb-20 px-6 md:px-0">
      <div class="mb-20">
        <LayoutMenuList
          v-for="(item, index) in items"
          :key="index"
          :image="item.image"
          :image-url="item.image.url"
          :name="item.name"
          :body="item.body"
          :price="item.price"
        />
      </div>
      <BaseButton name="トップへ戻る" link="/" />
    </div>
  </LayoutWrapper>
</template>

<script setup>
const { get } = useMicroCMS()

const { data: items } = await useAsyncData('menu-list', async () => {
  const res = await get('/menu')
  return res?.contents ?? []
})
</script>
