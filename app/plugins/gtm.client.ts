export default defineNuxtPlugin(() => {
  const router = useRouter()
  const { trackEvent } = useTracking()

  router.afterEach((to, from) => {
    if (from.fullPath === to.fullPath) return

    nextTick(() => {
      trackEvent('page_view', {
        page_path: to.fullPath,
        page_title: document.title,
      })
    })
  })
})
