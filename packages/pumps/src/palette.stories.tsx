import { css, cva } from '@msaspence/styled-system/css'
import type { ColorPalette, Token } from '@msaspence/styled-system/tokens'
import { token } from '@msaspence/styled-system/tokens'

import { Typography } from './display/Typography.tsx'

export default { title: 'Tokens/Palette' }

export function Full() {
  return (
    <div className={css({ width: 'full' })}>
      <Typography variant="sectionHeading">Traffic Lights</Typography>
      <ColorList>
        <Color color="red" />
        <Color color="orange" />
        <Color color="amber" />
        <Color color="yellow" />
        <Color color="lime" />
        <Color color="green" />
        <Color color="emerald" />
        <Color color="teal" />
      </ColorList>
      <Typography variant="sectionHeading">Blues & Purples</Typography>
      <ColorList>
        <Color color="cyan" />
        <Color color="sky" />
        <Color color="blue" />
        <Color color="indigo" />
        <Color color="violet" />
        <Color color="purple" />
        <Color color="fuchsia" />
        <Color color="pink" />
      </ColorList>
      <Typography variant="sectionHeading">Greys</Typography>
      <ColorList>
        <Color color="stone" />
        <Color color="gray" />
        <Color color="slate" />
        <Color color="zinc" />
      </ColorList>
    </div>
  )
}

function ColorList({ children }: { children: React.ReactNode }) {
  return <div className={css({ display: 'flex', gap: 4 })}>{children}</div>
}

const LEVELS = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950]
function Color({ color }: { color: ColorPalette }) {
  return (
    <div className={css({ display: 'flex', flexDirection: 'column', gap: 1 })}>
      {LEVELS.map((level) => (
        <Swatch color={color} key={level} level={level} />
      ))}
    </div>
  )
}

const swatchStyles = cva({
  base: { width: '150px', padding: 2, borderRadius: 4, fontSize: 'xs' },
  variants: {
    main: {
      true: {
        height: '60px',
        fontSize: 'lg',
        fontWeight: '500',
        paddingStart: 3,
      },
    },
    light: { true: { color: 'black' } },
  },
})

function Swatch({ color, level }: { color: ColorPalette; level: number }) {
  const tokenString = `colors.${color}.${level}` as Token
  const main = level === 400
  return (
    <div
      className={swatchStyles({ main: main, light: level < 500 })}
      style={{
        backgroundColor: token(tokenString),
        color: level >= 700 ? 'white' : 'black',
      }}
    >
      {main ? color : null}
    </div>
  )
}
