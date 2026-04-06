import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'

import { Slider2d } from './Slider2d.tsx'

describe('Slider2d', () => {
  // Mock ResizeObserver if needed by BaseSlider, though minimal mock usually suffices
  beforeAll(() => {
    global.ResizeObserver = class ResizeObserver {
      observe() {
        /* noop */
      }
      unobserve() {
        /* noop */
      }
      disconnect() {
        /* noop */
      }
    }
  })

  const initialValue = [
    { x: 10, y: 10, color: 'red' },
    { x: 90, y: 90, color: 'blue' },
  ]

  it('renders with correct number of thumbs', () => {
    render(
      <Slider2d
        label="Test Slider"
        onChange={() => {
          /* noop */
        }}
        value={initialValue}
      />,
    )
    const thumbs = screen.getAllByRole('slider')
    expect(thumbs).toHaveLength(2)
  })

  // Testing interactions in JSDOM environment for complex pointer events is tricky.
  // BaseSlider handles X on its own. We can try to test our Y logic.
  it('calls onChange with new Y value when dragged vertically', () => {
    const handleChange = vi.fn()
    render(<Slider2d onChange={handleChange} value={initialValue} />)

    const thumbs = screen.getAllByRole('slider')
    const firstThumb = thumbs[0]
    expect(firstThumb).toBeDefined()
    if (!firstThumb) throw new Error('No thumb found')

    // Simulate dragging thumb
    // We attached onPointerDown to the thumb
    fireEvent.pointerDown(firstThumb, {
      clientY: 100,
      clientX: 0,
      bubbles: true,
    })

    // Move window. Since we attach to window.
    // Drag DOWN (+Y) by 50px.
    // Sensitivity was range / 200 = 100 / 200 = 0.5 per pixel.
    // 50px delta * 0.5 = 25 unit increase.
    // Start Y = 10. New Y should be 35.

    // Note: we need to fire pointermove on WINDOW
    fireEvent.pointerMove(window, { clientY: 150, clientX: 0, bubbles: true })

    expect(handleChange).toHaveBeenCalled()
    const lastCall = handleChange.mock.calls[handleChange.mock.calls.length - 1]
    if (lastCall) {
      expect(lastCall[0][0].y).toBeGreaterThan(10)
    }

    fireEvent.pointerUp(window)
  })

  it('does not show tooltip on keyboard interaction (activeThumb check)', () => {
    const handleChange = vi.fn()
    render(<Slider2d onChange={handleChange} value={initialValue} />)
    const thumbs = screen.getAllByRole('slider')
    const firstThumb = thumbs[0]
    if (!firstThumb) throw new Error('No thumb found')

    // We need to trigger a change.
    // BaseSlider handles keyboard events on the thumb.
    firstThumb.focus()
    fireEvent.keyDown(firstThumb, { key: 'ArrowRight', code: 'ArrowRight' })

    expect(handleChange).toHaveBeenCalled()

    // Tooltip content "X: <val>"
    // The value should assume step=1 default? Or BaseSlider default?
    // BaseSlider default step is usually 1.
    // 10 -> 11.
    // Tooltip should NOT be in the document because isPointerInteraction is false.
    expect(screen.queryByText(/X: 11/)).toBeNull()
  })

  it('shows tooltip when pointer interaction triggers change', () => {
    const handleChange = vi.fn()
    const { container } = render(
      <Slider2d onChange={handleChange} value={initialValue} />,
    )

    // Simulate pointer down on the root (to set isPointerInteraction=true)
    // The root is the first div.
    const root = container.firstChild
    if (!root) throw new Error('Root not found')
    fireEvent.pointerDown(root)

    const thumbs = screen.getAllByRole('slider')
    const firstThumb = thumbs[0]
    if (!firstThumb) throw new Error('No thumb found')

    firstThumb.focus()
    fireEvent.keyDown(firstThumb, { key: 'ArrowRight', code: 'ArrowRight' })

    expect(handleChange).toHaveBeenCalled()

    // Now activeThumb should be set because isPointerInteraction is true
    // Tooltip should be visible
    expect(screen.getByText(/X: 11/)).toBeDefined()

    // Fire pointer up global
    fireEvent.pointerUp(window)

    // Tooltip should hide (activeThumb resets)
    expect(screen.queryByText(/X: 11/)).toBeNull()
  })

  it('active thumb transitions to hovered thumb on pointer up if over thumb', () => {
    const handleChange = vi.fn()
    const { container } = render(
      <Slider2d onChange={handleChange} value={initialValue} />,
    )

    const thumbs = screen.getAllByRole('slider')
    const firstThumb = thumbs[0]
    if (!firstThumb) throw new Error('No thumb found')

    // Mock getBoundingClientRect for hit testing in our checkAndSetHover logic
    vi.spyOn(firstThumb, 'getBoundingClientRect').mockReturnValue({
      top: 0,
      left: 0,
      bottom: 20,
      right: 20,
      width: 20,
      height: 20,
      x: 0,
      y: 0,
      toJSON: () => {
        return {}
      },
    })

    const root = container.firstChild
    if (!root) throw new Error('Root not found')
    fireEvent.pointerDown(root)

    firstThumb.focus()
    fireEvent.keyDown(firstThumb, { key: 'ArrowRight', code: 'ArrowRight' })
    expect(screen.getByText(/X: 11/)).toBeDefined()

    // Fire pointer up OVER the thumb
    // We simulate clientX/Y within the rect (0,0 to 20,20)
    fireEvent.pointerUp(window, { clientX: 10, clientY: 10 })

    // activeThumb null, but hoveredThumb should be set
    // Tooltip should still be visible
    expect(screen.getByText(/X: 11/)).toBeDefined()

    // Move away
    fireEvent.pointerLeave(firstThumb)
    // Wait, our pointerLeave on thumb clears hover.
    // But we are testing the logic that happened ON POINTER UP.
    // If we fire pointerLeave, it should clear.
    // But let's confirm it really WAS there because of hover.

    // If we hadn't set hover, it would have disappeared on pointerUp because activeThumb cleared.
    // So the fact it is still there proves hover was set.

    // Cleanup
    vi.restoreAllMocks()
  })

  it('updates Y value when drag is initiated on the track', () => {
    const handleChange = vi.fn()
    const { container } = render(
      <Slider2d onChange={handleChange} value={initialValue} />,
    )

    const root = container.firstChild
    if (!root) throw new Error('Root not found')

    // 1. Initiate drag on track (simulated by root for now as track is inside)
    // This sets isPointerInteraction=true and SHOULD set drag state eventually if we fix it.
    // BaseSlider handles X change immediately on pointer down?
    // Let's assume BaseSlider triggers onChange for X immediately.
    fireEvent.pointerDown(root, {
      clientX: 50, // Click in middle
      clientY: 100, // Start Y
      bubbles: true,
    })

    // 2. Drag vertically
    fireEvent.pointerMove(window, {
      clientX: 50,
      clientY: 150, // Moved down 50px
      bubbles: true,
    })

    // Expect some change.
    // Currently this might fail or only update X if logic is missing.
    expect(handleChange).toHaveBeenCalled()
    const calls = handleChange.mock.calls

    // We expect Y to have changed from 10/90.
    // Since we clicked likely between thumbs, BaseSlider might select the closest thumb.
    // 10 is at 10%, 90 is at 90%. Click at 50% (approx).
    // BaseSlider usually picks closest. 50 is equidistant? defaulting to one?
    // Let's click closer to first thumb to be sure.
    // Click at 15% (thumb 1 at 10%).
    // 0..100 width.
    // We need to mock getBoundingClientRect for this to work precisely in our logic?
    // Yes, but let's see if we can trigger ANY y change.

    // If our fix works, Y should change.
    // If it doesn't work, Y will stay same.
    const hasYChange = calls.some((call) => {
      const val = call[0]
      return val[0].y !== 10 || val[1].y !== 90
    })

    expect(hasYChange).toBe(true)

    expect(hasYChange).toBe(true)

    fireEvent.pointerUp(window)
  })

  it('updates X value when drag is initiated on the track', () => {
    const handleChange = vi.fn()
    const { container } = render(
      <Slider2d onChange={handleChange} value={initialValue} />,
    )

    const root = container.firstChild
    if (!root) throw new Error('Root not found')

    // Mock getBoundingClientRect for trackRef (which is inside root)
    // We need to assume the track has some width.
    // The previous test relied on implicit behavior or just Y change.
    // For X calculation: newX = minX + (infoX / trackWidth) * rangeX
    // We need to ensure logic uses a valid rect.
    // In JSDOM, getBoundingClientRect usually returns 0s unless mocked.
    // We mocked it in one test but not globally/beforeEach.
    // Let's mock it on the track element.
    // The track is the second child of root? No, check structure.
    // Slider2d -> Root -> Control -> Track.
    // But we can just mock it for all elements if we want or try to find it.
    // Simpler: just mock for the element we think will be used.
    // Actually, in `handlePointerMove`: `trackRect = trackRef.current.getBoundingClientRect()`
    // We captured this in `handleXChange` -> `setDragState`.
    // So we need trackRef to be valid and return something.

    // Let's inspect how to mock this effectively.
    // We can rely on a spy on Element.prototype.getBoundingClientRect maybe?
    const mockRect = {
      left: 0,
      width: 100,
      top: 0,
      height: 10,
      right: 100,
      bottom: 10,
      x: 0,
      y: 0,
      toJSON: () => ({}),
    }

    vi.spyOn(Element.prototype, 'getBoundingClientRect').mockReturnValue(
      mockRect,
    )

    // 1. Initiate drag on track
    // Click at X=20 (20% -> value 20 assuming 0-100)
    fireEvent.pointerDown(root, { clientX: 20, clientY: 10, bubbles: true })

    // 2. Drag horizontally to X=80
    fireEvent.pointerMove(window, { clientX: 80, clientY: 10, bubbles: true })

    // Expect X to update.
    // Initial known values: 10 and 90.
    // We clicked at 20. BaseSlider likely moved closest thumb (10 -> 20).
    // Then we dragged to 80.
    // If our logic works, the thumb should follow to 80.
    // If it's broken (current state), X might stay at 20 (from initial click) and not follow the drag.

    expect(handleChange).toHaveBeenCalled()
    const calls = handleChange.mock.calls
    const lastCall = calls[calls.length - 1]

    if (!lastCall) throw new Error('No calls to handleChange')
    const val = lastCall[0]

    // Check if any thumb is close to 80
    const hasXat80 = val.some((d: { x: number }) => Math.abs(d.x - 80) < 1)

    expect(hasXat80).toBe(true)

    fireEvent.pointerUp(window)
    vi.restoreAllMocks()
  })
})
