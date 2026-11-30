declare global {
  interface Window {
    dataLayer?: Array<Record<string, unknown>>
  }
}

export function useTracking() {
  const nuxtApp = useNuxtApp()

  function trackEvent(event: string, params: Record<string, unknown> = {}) {
    if (!import.meta.client) return

    const locale = nuxtApp.$i18n?.locale?.value

    window.dataLayer = window.dataLayer || []
    window.dataLayer.push({
      event,
      ...(locale ? { locale } : {}),
      ...params,
    })
  }

  return {
    trackEvent,
  }
}
