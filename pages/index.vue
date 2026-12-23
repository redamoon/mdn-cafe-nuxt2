<template>
  <LayoutWrapper>
    <LayoutVisual
      title="NUXT SMAPLE SITE DEMO"
      message="お知らせやメニューをmicroCMSを導入したDEMOサイトになります。"
    />
    <div class="w-full md:max-w-3xl mx-auto pt-20 px-6 md:px-0">
      <BaseHeading> MdN Cafeのおすすめメニュー </BaseHeading>
      <div class="flex flex-wrap justify-between mb-20 md:mb-0">
        <LayoutMenuList
          v-for="(item, index) in menuItems"
          :key="index"
          :image="item.image"
          :image-url="item.image.url"
          :name="item.name"
          :body="item.body"
          :price="item.price"
          item-class="md:w-56 mb-20 shadow-lg bg-gray-200"
          block-class="max-w"
          image-class="w-full"
          data-class="px-6 py-4"
          :flag-body="false"
        />
      </div>
      <div class="mx-auto mb-20 text-center">
        <NuxtLink
          class="font-semibold md:text-lg xl:text-base px-4 md:px-5 xl:px-4 py-3 md:py-4 xl:py-3 leading-tight shadow-md rounded-lg bg-white hover:bg-gray-200 text-gray-800"
          to="/menu"
        >
          メニューの一覧
        </NuxtLink>
      </div>
      <BaseHeading> MdN Cafeのお知らせ </BaseHeading>
      <div class="mb-20">
        <LayoutInformationList
          v-for="(item, index) in infoItems"
          :id="item.id"
          :key="index"
          :date="item.date"
          :title="item.title"
        />
      </div>
      <div class="mx-auto mb-20 text-center">
        <NuxtLink
          class="font-semibold md:text-lg xl:text-base px-4 md:px-5 xl:px-4 py-3 md:py-4 xl:py-3 leading-tight shadow-md rounded-lg bg-white hover:bg-gray-200 text-gray-800"
          to="/information"
        >
          お知らせの一覧
        </NuxtLink>
      </div>
    </div>
  </LayoutWrapper>
</template>

<script setup>
const { get } = useMicroCMS()

const { data: infoItems } = await useAsyncData('home-info', async () => {
  const res = await get('/information')
  return res?.contents ?? []
})

const { data: menuItems } = await useAsyncData('home-menu', async () => {
  const res = await get('/menu?limit=3&filters=flag[equals]true')
  return res?.contents ?? []
})
</script>
