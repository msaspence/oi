export function mockImage() {
  // eslint-disable-next-line @typescript-eslint/ban-ts-comment
  //@ts-ignore - window might be there or might not
  if (typeof window === 'undefined') return
  const cache = new Set<string>()

  // eslint-disable-next-line @typescript-eslint/ban-ts-comment
  //@ts-ignore - window might be there or might not
  ;(window.Image as any) = class MockImage extends EventTarget {
    _src = ''

    constructor() {
      super()
      return this
    }

    get src() {
      return this._src
    }

    set src(src: string) {
      if (!src) {
        return
      }
      this._src = src
      this.onSrcChange()
    }

    get complete() {
      return !this.src || cache.has(this.src)
    }

    get naturalWidth() {
      return this.complete ? 300 : 0
    }

    onSrcChange() {
      queueMicrotask(() => {
        this.dispatchEvent(new Event('load'))
        cache.add(this.src)
      })
    }
  }
}
