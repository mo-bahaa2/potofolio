export function initArjunaButton(button, Motion) {
  const { animate } = Motion
  const host = button.ownerDocument.defaultView
  const find = name => button.querySelector(`.arjuna-button__${name}`)
  const bg = find('bg')
  const label = find('label')
  const avatar = find('avatar')
  const you = find('you')
  const plus = find('plus')
  const hoverLabel = find('hover-label')
  const words = [...hoverLabel.children]
  const animated = [bg, label, avatar, you, plus, hoverLabel, ...words]
  const styles = animated.map(element => element.getAttribute('style'))
  const reduced = host.matchMedia('(prefers-reduced-motion: reduce)')
  const spring = { type: 'spring', duration: .7, bounce: .3 }
  const wordsDelay = 500
  const resting = [
    [bg, { scale: 1 }],
    [label, { y: 0 }],
    [avatar, { x: -98, rotate: -180, opacity: 0, filter: 'blur(5px)' }],
    [you, { x: 98, rotate: 180, opacity: 0, filter: 'blur(5px)' }],
    [plus, { opacity: 0, transform: 'translate(-50%, -50%) translate(0px, 16.2px)' }],
    ...words.map(word => [word, { opacity: 1, x: 0, filter: 'blur(0px)' }]),
  ]
  // Each element can run a position channel and a blur channel at once; a new move stops only its own channel.
  const controls = new Map()
  const moved = new Set()
  const stops = []
  let timer
  let active = false
  let disposed = false
  let hovered = button.matches(':hover')
  let focused = button.matches(':focus-visible')

  const dispose = () => {
    disposed = true
    host.clearTimeout(timer)
    for (const stop of stops.reverse()) stop()
    for (const channels of controls.values()) for (const control of channels.values()) control.stop()
    controls.clear()
    // A stopped animation can still have a frame queued that repaints its last values: settle Motion's values at rest first.
    for (const [element, values] of resting) if (moved.has(element)) animate(element, values, { duration: 0 }).complete()
    animated.forEach((element, index) => {
      if (styles[index] === null) element.removeAttribute('style')
      else element.setAttribute('style', styles[index])
    })
  }

  const listen = (target, type, fn) => {
    target.addEventListener(type, fn)
    stops.push(() => target.removeEventListener(type, fn))
  }

  const move = (element, values, options = spring, channel = 'main') => {
    const channels = controls.get(element) ?? new Map()
    try {
      channels.get(channel)?.stop?.()
    } catch {}
    const control = animate(element, values, reduced.matches ? { duration: 0 } : options)
    moved.add(element)
    channels.set(channel, control)
    controls.set(element, channels)
    try {
      const cleanup = () => {
        if (!disposed && channels.get(channel) === control) channels.delete(channel)
      }
      const promise = control?.then?.(cleanup, () => {})
      promise?.catch?.(() => {})
    } catch {}
  }

  const circles = (left, right, visible, animateBlur = true) => {
    move(avatar, { x: left, rotate: visible ? 0 : -180, opacity: visible ? 1 : 0 }, spring, 'position')
    move(you, { x: right, rotate: visible ? 0 : 180, opacity: visible ? 1 : 0 }, spring, 'position')
    if (!animateBlur) return
    const options = { duration: visible ? .3 : .22, ease: [.2, 0, 0, 1] }
    for (const element of [avatar, you]) move(element, { filter: `blur(${visible ? 0 : 5}px)` }, options, 'filter')
  }

  const groupLeft = () => -(74 + 8 + hoverLabel.getBoundingClientRect().width) / 2

  const end = () => {
    if (!active || disposed) return
    const left = groupLeft()
    // Clear the blur through Motion: a short hoverDelay can land while the 0.3s blur is still running.
    for (const element of [avatar, you]) move(element, { filter: 'blur(0px)' }, { duration: 0 }, 'filter')
    circles(left + 25, left + 49, true, false)
    move(plus, { opacity: 0, transform: `translate(-50%, -50%) translate(${left + 37}px, 0px)` })
    hoverLabel.style.transform = `translate(${left + 82}px, -50%)`
    hoverLabel.style.visibility = 'visible'
    words.forEach((word, index) => {
      move(word, { opacity: [0, 1], x: [-20, 0], filter: ['blur(2px)', 'blur(0px)'] }, { duration: .5, delay: .1 + index * .1, ease: [0, 0, 0, 1] })
    })
  }

  const update = () => {
    const next = (hovered || focused) && !button.disabled
    if (next === active) return
    active = next
    host.clearTimeout(timer)
    hoverLabel.style.visibility = 'hidden'
    words.forEach(word => {
      controls.get(word)?.forEach(control => control.stop())
      controls.delete(word)
    })
    move(bg, { scale: active ? 1.05 : 1 })
    move(label, { y: active ? -60 : 0 })
    if (active) {
      circles(-39.9, 39.9, true)
      move(plus, { opacity: 1, transform: 'translate(-50%, -50%) translate(0px, 0px)' })
      if (reduced.matches) end()
      else timer = host.setTimeout(end, wordsDelay)
    } else {
      circles(-98, 98, false)
      move(plus, { opacity: 0, transform: 'translate(-50%, -50%) translate(0px, 16.2px)' })
    }
  }

  try {
    // Seed Motion's independent transforms so the first and every later hover start from the same rotations.
    for (const [element, values] of resting.slice(2, 4)) animate(element, values, { duration: 0 }).complete()
    listen(button, 'pointerenter', event => {
      if (event.pointerType === 'touch') return
      hovered = true
      update()
    })
    const leave = () => {
      hovered = false
      update()
    }
    listen(button, 'pointerleave', leave)
    listen(button, 'pointercancel', leave)
    listen(button, 'focus', () => {
      focused = button.matches(':focus-visible')
      update()
    })
    listen(button, 'blur', () => {
      focused = false
      update()
    })
    listen(reduced, 'change', () => {
      host.clearTimeout(timer)
      if (!reduced.matches) {
        if (!active) return
        // Re-enter the active pose from its first stage, as the original's update(true) does.
        active = false
        update()
        return
      }
      if (active && hoverLabel.style.visibility !== 'visible') end()
      for (const channels of controls.values()) for (const control of channels.values()) control.complete()
    })
    button.ownerDocument.fonts.ready.then(() => {
      if (disposed || !active || hoverLabel.style.visibility !== 'visible') return
      const left = groupLeft()
      circles(left + 25, left + 49, true, false)
      hoverLabel.style.transform = `translate(${left + 82}px, -50%)`
    })
    update()
  } catch (error) {
    dispose()
    throw error
  }
  return dispose
}
