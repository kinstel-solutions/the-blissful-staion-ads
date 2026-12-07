import posthog from 'posthog-js'

const posthogToken = process.env.NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN || process.env.NEXT_PUBLIC_POSTHOG_KEY

if (posthogToken) {
  posthog.init(posthogToken, {
    api_host: '/ph-relay',
    ui_host: 'https://us.posthog.com',
    defaults: '2026-05-30',
    session_recording: {
      maskAllInputs: false,
      maskTextSelector: null,
      maskAllElementAttributes: false,
    },
  })

  if (typeof window !== 'undefined') {
    (window as any).posthog = posthog
  }
}

