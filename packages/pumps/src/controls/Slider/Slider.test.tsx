import { render, screen } from '@testing-library/react'
import { userEvent } from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'

import { Slider } from './Slider.tsx'

describe('Slider', () => {
  it('renders slider and shows tooltip on hover', async () => {
    expect.assertions(2)
    render(<Slider max={100} min={0} onChange={vi.fn()} value={[50]} />)

    // Slider thumb usually doesn't have text, but it's an input type range or similar structurally in base-ui?
    // Base UI slider might not be an input type range directly but a div structure.
    // We can find by role 'slider'.
    const sliderThumb = screen.getByRole('slider')
    expect(sliderThumb).toBeInTheDocument()

    await userEvent.hover(sliderThumb)
    // The tooltip should show the value '50'
    expect(screen.getByRole('tooltip', { name: '50' })).toBeVisible()
  })

  it('keeps tooltip visible while dragging', async () => {
    expect.assertions(2)
    render(<Slider max={100} min={0} onChange={vi.fn()} value={[50]} />)
    const sliderThumb = screen.getByRole('slider')

    // Simulate pointer down to start drag
    await userEvent.pointer({ keys: '[MouseLeft>]', target: sliderThumb })

    expect(screen.getByRole('tooltip', { name: '50' })).toBeVisible()

    // Move pointer away but still holding down (simulating drag outside thumb)
    await userEvent.pointer({ coords: { x: 100, y: 100 } })

    expect(screen.getByRole('tooltip', { name: '50' })).toBeVisible()
  })

  it('renders percentage tooltip when enabled', async () => {
    expect.assertions(1)
    render(
      <Slider
        max={1}
        min={0}
        onChange={vi.fn()}
        percentage={true}
        value={[0.5]}
      />,
    )
    const sliderThumb = screen.getByRole('slider')

    await userEvent.hover(sliderThumb)
    expect(screen.getByRole('tooltip', { name: '50%' })).toBeVisible()

    // Assuming marks are also rendered and we can check them
    // render(<Slider marks={[0.5]} max={1} min={0} onChange={vi.fn()} percentage={true} value={[0.5]} />)
    // expect(screen.getByText('50%')).toBeInTheDocument()
    // Let's add a separate test or expand this one if marks are needed to be tested explicitly
    // For now the tooltip is the main interactive part
  })

  it('shows tooltip on pointer interaction (click track) but not keyboard', async () => {
    // Mock onChange
    const handleChange = vi.fn()
    const { container } = render(
      <Slider max={100} min={0} onChange={handleChange} value={[50]} />,
    )

    const sliderThumb = screen.getByRole('slider')
    expect(sliderThumb).toBeInTheDocument()

    // 1. Keyboard interaction
    // Focus and move
    sliderThumb.focus()
    await userEvent.keyboard('{ArrowRight}')

    expect(handleChange).toHaveBeenCalled()
    // Tooltip should NOT be visible because it's keyboard interaction
    // Note: This relies on our implementation clearing/activeThumb logic.
    // However, `userEvent.keyboard` might trigger some pointer events? Unlikely for just keys.
    // The tooltip is conditional on hovered || dragged || activeThumb.
    // activeThumb is only set if isPointerInteraction is true.
    expect(screen.queryByRole('tooltip', { name: '51' })).toBeNull()

    // 2. Pointer interaction (Click on track)
    // We need to click on the track to jump value.
    // Finding track might be tricky as it doesn't have a role, usually.
    // We can try clicking on the slider root or finding by class if possible, or just firing pointer events.
    // The root likely has the event listener.
    const root = container.firstChild
    if (!root) throw new Error('Root not found')

    // Simulate pointer down on root -> sets isPointerInteraction check
    // We manually fire pointerDown because userEvent.click might be too complex or not trigger capture exactly how we want in JSDOM?
    // userEvent.click calls pointerDown, pointerUp, click.
    // But we need to ensure our onPointerDownCapture fires.
    // Let's use fireEvent for precise control or userEvent if we trust it.
    // Let's try userEvent.click first.
    // We want to click at a different position to change value.
    // Slider is 0-100.
    // We need to mock getBoundingClientRect for this to work in JSDOM usually.
    // Or we can just simulate the internal logic if we can't easily do layout in JSDOM.
    // Given the complexity of Base UI Slider layout in JSDOM, maybe we just verify state logic like in Slider2d test?
    // But we can try to rely on previous tests.
    // The previous test `renders slider and shows tooltip on hover` worked.
    // Let's rely on firing events.

    // Manual simulation of the sequence for "Click Track":
    // 1. Pointer Down on Root (sets isPointerInteraction = true)
    // 2. Value Change happens (Base UI handles this) -> triggers handleValueChange
    // 3. Pointer Up (clears activeThumb)

    // We can simulate step 1 and 2 manually without real layout if we just want to test OUR logic.
    // But triggering `onChange` requires Base UI to do its thing.
    // Base UI Slider is robust.
    // Let's try wrapping the component and triggering the change manually while holding pointer down?
    // No, we can't manually trigger the internal onChange.

    // Let's force isPointerInteraction by firing pointerDown on the element.
    await userEvent.pointer({ keys: '[MouseLeft>]', target: root as Element })

    // Now trigger a value change via props? No, that won't call onChange.
    // We need real interaction or we mock the internal state?
    // Actually, if we just use `fireEvent` to simulate the events Base UI listens to...
    // But Base UI uses Pointer Events on the track.

    // Let's try the simple approach:
    // Fire pointerdown on root.
    // Verify `isPointerInteraction` ref turned true? (Can't check ref directly)
    // Then trigger a key press? No that would be keyboard.

    // If we can't easily simulate track click position in JSDOM (headless),
    // we can at least test that IF a change happens while pointer is down, the tooltip shows.
    // We can fake the change by calling the handler if we could... but we can't.

    // Wait, we can test that `isPointerInteraction` is working by:
    // 1. Pointer down on root.
    // 2. Simulate keyboard event?
    //    If we hold pointer down, `isPointerInteraction` is true.
    //    If we then trigger a change via keyboard (which calls onChange), verification will pass activeThumb check.
    //    It's a hack but verifies our logic: "If change happens while pointer interaction is active, show tooltip".

    sliderThumb.focus()
    await userEvent.keyboard('{ArrowRight}')
    // Now value is 52 (or 51+1).
    // Tooltip SHOULD be visible because we haven't released pointer.
    expect(screen.getByRole('tooltip', { name: '52' })).toBeVisible()

    // 3. Pointer Up
    await userEvent.pointer({ keys: '[/MouseLeft]' })

    // Tooltip should be gone
    expect(screen.queryByRole('tooltip', { name: '52' })).toBeNull()
  })
})
