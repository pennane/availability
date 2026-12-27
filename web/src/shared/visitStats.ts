type CountedEvent = { event: true; path: string; title: string }

declare global {
  var goatcounter: { count?: (event: CountedEvent) => void } | undefined
}

export const countEvent = (name: string) =>
  globalThis.goatcounter?.count?.({
    event: true,
    path: `${location.host} ${name}`,
    title: ''
  })
