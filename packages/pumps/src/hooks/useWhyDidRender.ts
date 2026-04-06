import { useEffect, useRef } from 'react'

export function useWhyDidRender(
  componentName: string,
  props: Record<string, unknown>,
) {
  const previousProps = useRef(props)
  // compare previous props and props and console.log any the individual props that are different
  useEffect(() => {
    const changedProps = Object.keys(props).reduce(
      (acc, key) => {
        if (previousProps.current[key] !== props[key]) {
          acc[key] = { from: previousProps.current[key], to__: props[key] }
        }
        return acc
      },
      {} as Record<string, { from: unknown; to__: unknown }>,
    )

    if (Object.keys(changedProps).length > 0) {
      // eslint-disable-next-line no-console
      console.log(`Why did ${componentName} re-render?`, changedProps)
    }

    previousProps.current = props
  }, [componentName, props])
}
