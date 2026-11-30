export function watchHomeEntrances(main: HTMLElement) {
  if (!('IntersectionObserver' in window) || !('animate' in Element.prototype)) return

  const motion = window.matchMedia('(prefers-reduced-motion: no-preference)')
  const seen = new WeakSet<Element>()
  const active = new Map<Element, Animation>()

  const observer = new IntersectionObserver((entries) => {
    for (const { target, isIntersecting } of entries) {
      const firstObservation = !seen.has(target)
      seen.add(target)
      if (!isIntersecting) continue

      observer.unobserve(target)
      if (
        firstObservation || !motion.matches || target.matches(':focus-within') ||
        target.closest('section') === document.activeElement
      ) continue

      const animation = target.animate([
        { opacity: 0.78, translate: '0 8px' },
        { opacity: 1, translate: '0 0' },
      ], { duration: 340, easing: 'cubic-bezier(0.2, 0.7, 0.3, 1)' })
      active.set(target, animation)
      animation.onfinish = animation.oncancel = () => active.delete(target)
    }
  }, { rootMargin: '0px 0px 12px' })

  function finishOnFocus(event: FocusEvent) {
    if (!(event.target instanceof Element)) return
    for (const [element, animation] of active) {
      if (element.contains(event.target) || element.closest('section') === event.target) animation.cancel()
    }
  }

  function respectMotionPreference() {
    if (!motion.matches) active.forEach((animation) => animation.cancel())
  }

  main.querySelectorAll('[data-scroll-reveal]').forEach((element) => observer.observe(element))
  main.addEventListener('focusin', finishOnFocus)
  motion.addEventListener?.('change', respectMotionPreference)

  return () => {
    observer.disconnect()
    main.removeEventListener('focusin', finishOnFocus)
    motion.removeEventListener?.('change', respectMotionPreference)
    active.forEach((animation) => animation.cancel())
  }
}
