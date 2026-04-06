import {
  defineAnimationStyles,
  defineConfig,
  defineGlobalStyles,
  defineKeyframes,
  defineSemanticTokens,
  defineTextStyles,
  defineTokens,
} from '@pandacss/dev'

export default defineConfig({
  // Whether to use css reset
  preflight: true,
  forceConsistentTypeExtension: true,
  // Where to look for your css declarations
  // We have to look in ../.. for when panda is run within each package
  // and ./ for when panda is run from the monorepo root (lint rules are the only situation)
  include: [
    '../../apps/**/*.{js,jsx,ts,tsx}',
    '../../packages/**/*.{js,jsx,ts,tsx}',
    '../../packages/pumps/.storybook/*.tsx',
    './apps/**/*.{js,jsx,ts,tsx}',
    './packages/**/*.{js,jsx,ts,tsx}',
    './packages/pumps/.storybook/*.tsx',
  ],

  globalVars: {
    '--global-font-body': 'Work Sans, Helvetica, Arial, sans-serif',
    '--default-font-family': 'Work Sans, Helvetica, Arial, sans-serif',
  },
  globalCss: defineGlobalStyles({ kbd: { fontFamily: 'inherit' } }),

  // Files to exclude
  exclude: [],

  // Useful for theme customization
  conditions: { light: '.light &', dark: '.dark &' },
  theme: {
    extend: {
      breakpoints: { xs: '500px' },
      containerNames: ['passcode'],
      containerSizes: { condensedPasscode: '250px' },

      animationStyles: defineAnimationStyles({
        'caret-blink': {
          value: {
            animationName: 'caret-blink',
            animationDuration: 'snail',
            animationTimingFunction: 'ease-out',
            animationIterationCount: 'infinite',
          },
        },
        enter: {
          value: {
            animationName: 'enter',
            animationDuration:
              'var(--animation-duration, var(--durations-fast,0.2s))',
            animationTimingFunction:
              'var(--animation-timing-function, ease-out)',
            animationIterationCount: 'var(--animation-iteration-count, 1)',
            animationDirection: 'var(--animation-direction, normal)',
            animationFillMode: 'var(--animation-fill-mode, both)',
          },
        },
        exit: {
          value: {
            animationName: 'exit',
            animationDuration:
              'var(--animation-duration, var(--durations-fast, 0.2s))',
            animationTimingFunction: 'var(--animation-ease, ease)',
            animationDelay: 'var(--animation-animation-delay, 0s)',
            animationIterationCount:
              'var(--animation-animation-iteration-count, 1)',
            animationDirection: 'var(--animation-animation-direction, normal)',
            animationFillMode: 'var(--animation-animation-fill-mode, both)',
          },
        },
      }),

      keyframes: defineKeyframes({
        'caret-blink': {
          '0%, 70%, 100%': { opacity: '1' },
          '20%, 50%': { opacity: '0' },
        },
        enter: {
          '0%': {
            height: 'var(--animation-enter-height, auto)',
            opacity: 'var(--animation-enter-opacity,1)',
            transform:
              'translate3d(var(--animation-enter-translate-x,0), var(--animation-enter-translate-y,0),0) scale3d(var(--animation-enter-scale,1), var(--animation-enter-scale,1), var(--animation-enter-scale,1)) rotate(var(--animation-enter-rotate, 0))',
          },
        },
        exit: {
          '100%': {
            height: 'var(--animation-exit-height, auto)',
            opacity: 'var(--animation-exit-opacity,1)',
            transform:
              'translate3d(var(--animation-exit-translate-x,0), var(--animation-exit-translate-y,0),0) scale3d(var(--animation-exit-scale,1), var(--animation-exit-scale,1), var(--animation-exit-scale,1)) rotate(var(--animation-exit-rotate, 0))',
          },
        },
        'background-swipe': {
          '100%': { backgroundPosition: '500px 50%' },
          '0%': { backgroundPosition: '0 50%' },
        },
        'outline-ping': {
          '0%': {
            outline:
              '0 solid color-mix(in srgb, var(--colors-primary), transparent 80%)',
          },
          '50%': {
            outline:
              '20px solid color-mix(in srgb, var(--colors-primary), transparent 90%)',
          },
          '100%': { outline: '60px solid transparent' },
        },
      }),

      textStyles: defineTextStyles({
        appHeader: {
          value: {
            fontFamily: 'var(--font-family)',
            fontWeight: 'light',
            fontSize: '3xl',
          },
        },
        pageHeading: {
          value: {
            letterSpacing: '-0.05em',
            fontFamily: 'var(--font-family)',
            fontWeight: 600,
            fontSize: '2xl',
            lineHeight: '1.8rem',
          },
        },
        pageSubHeading: {
          value: {
            fontFamily: 'var(--font-family)',
            fontWeight: 'light',
            fontSize: 'md',
            lineHeight: '1.5rem',
          },
        },
        subHeading: { value: { fontWeight: 'light', fontSize: 'lg' } },
        entityHeading: { value: { fontWeight: 'bold', fontSize: 'lg' } },
        sectionHeading: { value: { fontWeight: 'bold', fontSize: 'lg' } },
        paragraphHeading: { value: { fontWeight: 'bold', fontSize: 'md' } },
        button: {
          value: {
            fontFamily: 'var(--font-family)',
            fontWeight: '400',
            fontSize: 'md',
          },
        },
        body: {
          value: {
            fontFamily: 'var(--global-font-body)',
            fontWeight: 'regular',
            fontSize: 'sm',
            letterSpacing: '0',
            textDecoration: 'None',
            textTransform: 'None',
            _selection: {
              // @ts-expect-error - panda types don't like backgroundColor on _selection but it works at runtime
              backgroundColor: 'var(--colors-primary)',
              color: 'white', // set selected text to white
            },
          },
        },
      }),
      tokens: defineTokens({
        colors: {
          red: {
            // #E45D51
            '50': { value: '#fceae9' },
            '100': { value: '#f8d6d3' },
            '200': { value: '#f1ada7' },
            '300': { value: '#ea847b' },
            '400': { value: '#e35b4f' },
            '500': { value: '#dd3222' },
            '600': { value: '#b0281c' },
            '700': { value: '#841e15' },
            '800': { value: '#58140e' },
            '900': { value: '#2c0a07' },
            '950': { value: '#1f0705' },
          },
          orange: {
            // #E87A52
            '50': { value: '#fceee8' },
            '100': { value: '#f9dcd2' },
            '200': { value: '#f3baa5' },
            '300': { value: '#ed9778' },
            '400': { value: '#e8744a' },
            '500': { value: '#e2521d' },
            '600': { value: '#b54117' },
            '700': { value: '#873112' },
            '800': { value: '#5a210c' },
            '900': { value: '#2d1006' },
            '950': { value: '#200b04' },
          },
          amber: {
            // #EDAF59
            '50': { value: '#fcf4e8' },
            '100': { value: '#fae9d1' },
            '200': { value: '#f5d3a3' },
            '300': { value: '#f0bd75' },
            '400': { value: '#eba747' },
            '500': { value: '#e69119' },
            '600': { value: '#b87414' },
            '700': { value: '#8a570f' },
            '800': { value: '#5c3a0a' },
            '900': { value: '#2e1d05' },
            '950': { value: '#201404' },
          },
          yellow: {
            // #EEDE61
            '50': { value: '#fdfae8' },
            '100': { value: '#faf5d1' },
            '200': { value: '#f5eca3' },
            '300': { value: '#f0e275' },
            '400': { value: '#ecd846' },
            '500': { value: '#e7cf18' },
            '600': { value: '#b9a513' },
            '700': { value: '#8a7c0f' },
            '800': { value: '#5c530a' },
            '900': { value: '#2e2905' },
            '950': { value: '#201d03' },
          },
          lime: {
            // #B9E06A
            '50': { value: '#f6fce8' },
            '100': { value: '#ecf9d2' },
            '200': { value: '#d9f4a4' },
            '300': { value: '#c6ee77' },
            '400': { value: '#b4e949' },
            '500': { value: '#a1e31c' },
            '600': { value: '#81b616' },
            '700': { value: '#608811' },
            '800': { value: '#405b0b' },
            '900': { value: '#202d06' },
            '950': { value: '#162004' },
          },
          green: {
            // #9EC359
            '50': { value: '#f4f8ec' },
            '100': { value: '#e9f1da' },
            '200': { value: '#d3e4b4' },
            '300': { value: '#bdd68f' },
            '400': { value: '#a7c969' },
            '500': { value: '#91bb44' },
            '600': { value: '#749636' },
            '700': { value: '#577029' },
            '800': { value: '#3a4b1b' },
            '900': { value: '#1d250e' },
            '950': { value: '#141a09' },
          },
          emerald: {
            // #65B571
            '50': { value: '#eef7ef' },
            '100': { value: '#ddeedf' },
            '200': { value: '#badec0' },
            '300': { value: '#98cda0' },
            '400': { value: '#75bd80' },
            '500': { value: '#53ac60' },
            '600': { value: '#428a4d' },
            '700': { value: '#32673a' },
            '800': { value: '#214527' },
            '900': { value: '#112213' },
            '950': { value: '#0c180d' },
          },
          teal: {
            // #62B393
            '50': { value: '#eef7f3' },
            '100': { value: '#ddeee7' },
            '200': { value: '#baded0' },
            '300': { value: '#98cdb8' },
            '400': { value: '#75bda0' },
            '500': { value: '#53ac88' },
            '600': { value: '#428a6d' },
            '700': { value: '#326752' },
            '800': { value: '#214537' },
            '900': { value: '#11221b' },
            '950': { value: '#0c1813' },
          },
          cyan: {
            // #69DBE1
            '50': { value: '#eafafb' },
            '100': { value: '#d4f5f7' },
            '200': { value: '#aaebee' },
            '300': { value: '#7fe1e6' },
            '400': { value: '#55d7dd' },
            '500': { value: '#2accd5' },
            '600': { value: '#22a4aa' },
            '700': { value: '#197b80' },
            '800': { value: '#115255' },
            '900': { value: '#08292b' },
            '950': { value: '#061d1e' },
          },

          sky: {
            // #64BBDE
            '50': { value: '#eaf7fb' },
            '100': { value: '#d5eff6' },
            '200': { value: '#aadfee' },
            '300': { value: '#80cfe5' },
            '400': { value: '#56bfdc' },
            '500': { value: '#2bafd4' },
            '600': { value: '#238ca9' },
            '700': { value: '#1a697f' },
            '800': { value: '#114655' },
            '900': { value: '#09232a' },
            '950': { value: '#06191e' },
          },

          blue: {
            '50': { value: '#e9f6fb' },
            '100': { value: '#d3ecf8' },
            '200': { value: '#a8d9f0' },
            '300': { value: '#7cc6e9' },
            '400': { value: '#51b4e1' },
            '500': { value: '#25a1da' },
            '600': { value: '#1e81ae' },
            '700': { value: '#166083' },
            '800': { value: '#0f4057' },
            '900': { value: '#07202c' },
            '950': { value: '#05161f' },
          },

          indigo: {
            // #83A8D8
            '50': { value: '#ecf1f9' },
            '100': { value: '#d8e4f3' },
            '200': { value: '#b1c8e7' },
            '300': { value: '#8badda' },
            '400': { value: '#6492ce' },
            '500': { value: '#3d77c2' },
            '600': { value: '#315f9b' },
            '700': { value: '#254774' },
            '800': { value: '#182f4e' },
            '900': { value: '#0c1827' },
            '950': { value: '#09111b' },
          },
          violet: {
            // #D2B4E1
            '50': { value: '#edeef8' },
            '100': { value: '#dbdcf0' },
            '200': { value: '#b7b9e1' },
            '300': { value: '#9297d3' },
            '400': { value: '#6e74c4' },
            '500': { value: '#4a51b5' },
            '600': { value: '#3b4191' },
            '700': { value: '#2c316d' },
            '800': { value: '#1e2048' },
            '900': { value: '#0f1024' },
            '950': { value: '#0a0b19' },
          },
          purple: {
            // #998BCB
            '50': { value: '#f0edf7' },
            '100': { value: '#e0dcef' },
            '200': { value: '#c1b9df' },
            '300': { value: '#a295d0' },
            '400': { value: '#8372c0' },
            '500': { value: '#644fb0' },
            '600': { value: '#503f8d' },
            '700': { value: '#3c2f6a' },
            '800': { value: '#282046' },
            '900': { value: '#141023' },
            '950': { value: '#0e0b19' },
          },
          fuchsia: {
            // #D17DB4
            '50': { value: '#f8ecf4' },
            '100': { value: '#f2d9e9' },
            '200': { value: '#e4b4d3' },
            '300': { value: '#d78ebe' },
            '400': { value: '#ca68a8' },
            '500': { value: '#bd4292' },
            '600': { value: '#973575' },
            '700': { value: '#712858' },
            '800': { value: '#4b1b3a' },
            '900': { value: '#260d1d' },
            '950': { value: '#1a0914' },
          },
          pink: {
            // #EE9CAF

            '50': { value: '#fbe9ed' },
            '100': { value: '#f8d3dc' },
            '200': { value: '#f0a8b9' },
            '300': { value: '#e97c96' },
            '400': { value: '#e15172' },
            '500': { value: '#da254f' },
            '600': { value: '#ae1e3f' },
            '700': { value: '#831630' },
            '800': { value: '#570f20' },
            '900': { value: '#2c0710' },
            '950': { value: '#1f050b' },
          },
          grey: {
            // #AAA7A7
            '50': { value: '#f3f2f2' },
            '100': { value: '#e6e5e5' },
            '200': { value: '#cdcbcb' },
            '300': { value: '#b4b1b1' },
            '400': { value: '#9b9797' },
            '500': { value: '#827d7d' },
            '600': { value: '#686464' },
            '700': { value: '#4e4b4b' },
            '800': { value: '#343232' },
            '900': { value: '#1a1919' },
            '950': { value: '#121111' },
          },
          stone: {
            // #B5B3AC
            '50': { value: '#f3f3f1' },
            '100': { value: '#e7e6e4' },
            '200': { value: '#cfcec9' },
            '300': { value: '#b7b5ae' },
            '400': { value: '#9f9c93' },
            '500': { value: '#878478' },
            '600': { value: '#6c6960' },
            '700': { value: '#514f48' },
            '800': { value: '#363530' },
            '900': { value: '#1b1a18' },
            '950': { value: '#131211' },
          },
          slate: {
            // #A7ACB2
            50: { value: '#f1f2f3' },
            100: { value: '#e4e5e7' },
            200: { value: '#c8ccd0' },
            300: { value: '#adb2b8' },
            400: { value: '#9298a0' },
            500: { value: '#777f88' },
            600: { value: '#5f656d' },
            700: { value: '#474c52' },
            800: { value: '#2f3337' },
            900: { value: '#18191b' },
            950: { value: '#111213' },
          },
          zinc: {
            // #A5B2B6
            50: { value: '#f1f3f4' },
            100: { value: '#e3e7e8' },
            200: { value: '#c7cfd1' },
            300: { value: '#abb7ba' },
            400: { value: '#8f9ea3' },
            500: { value: '#73868c' },
            600: { value: '#5c6b70' },
            700: { value: '#455154' },
            800: { value: '#2e3638' },
            900: { value: '#171b1c' },
            950: { value: '#101314' },
          },
          white: { value: '#fff' },
          black: { value: '#000' },
        },
        durations: {
          lightning: { value: '100ms' },
          fast: { value: '200ms' },
          normal: { value: '300ms' },
          slow: { value: '500ms' },
          snail: { value: '1s' },
        },
        fontSizes: {
          '2xs': { value: '10px' },
          xs: { value: '12px' },
          sm: { value: '14px' },
          md: { value: '16px' },
          lg: { value: '18px' },
          xl: { value: '20px' },
          '2xl': { value: '24px' },
          '3xl': { value: '30px' },
        },

        fontWeights: {
          light: { value: '300' },
          regular: { value: '400' },
          medium: { value: '500' },
          semibold: { value: '600' },
          bold: { value: '700' },
        },
        radii: { md: { value: '0.5rem' } },
      }),
      semanticTokens: defineSemanticTokens({
        colors: {
          background: {
            value: { _light: '{colors.white}', _dark: '{colors.zinc.800}' },
          },
          'code-background': {
            value: { _light: '{colors.zinc.800}', _dark: '{colors.zinc.700}' },
          },
          'code-lang-background': {
            value: { _light: '{colors.zinc.700}', _dark: '{colors.zinc.600}' },
          },
          foreground: {
            value: { _light: '{colors.slate.900}', _dark: '{colors.zinc.50}' },
          },
          card: {
            value: { _light: '{colors.stone.100}', _dark: '{colors.zinc.950}' },
          },
          'card-foreground': {
            value: { _light: '{colors.slate.900}', _dark: '{colors.zinc.50}' },
          },
          popover: {
            value: { _light: '{colors.white}', _dark: '{colors.zinc.950}' },
          },
          'popover-foreground': {
            value: { _light: '{colors.slate.900}', _dark: '{colors.zinc.50}' },
          },
          brand: {
            value: {
              _light: '{colors.purple.950}',
              _dark: '{colors.purple.800}',
            },
          },
          primary: {
            value: { _light: '{colors.slate.800}', _dark: '{colors.zinc.50}' },
          },
          'primary-foreground': {
            value: { _light: '{colors.slate.50}', _dark: '{colors.zinc.800}' },
          },
          secondary: {
            value: { _light: '{colors.slate.100}', _dark: '{colors.zinc.700}' },
          },
          'secondary-foreground': {
            value: { _light: '{colors.slate.900}', _dark: '{colors.zinc.50}' },
          },
          success: {
            value: {
              _light: '{colors.green.500}',
              _dark: '{colors.green.700}',
            },
          },
          muted: {
            value: { _light: '{colors.slate.100}', _dark: '{colors.zinc.700}' },
          },
          'muted-foreground': {
            value: { _light: '{colors.slate.500}', _dark: '{colors.zinc.400}' },
          },
          accent: {
            value: { _light: '{colors.slate.100}', _dark: '{colors.zinc.800}' },
          },
          'accent-foreground': {
            value: { _light: '{colors.slate.900}', _dark: '{colors.zinc.50}' },
          },
          destructive: {
            value: { _light: '{colors.rose.500}', _dark: '{colors.rose.700}' },
          },
          'destructive-foreground': {
            value: { _light: '{colors.slate.50}', _dark: '{colors.zinc.50}' },
          },
          constructive: {
            value: {
              _light: '{colors.green.500}',
              _dark: '{colors.green.700}',
            },
          },
          'constructive-foreground': {
            value: { _light: '{colors.green.50}', _dark: '{colors.green.900}' },
          },
          border: {
            value: { _light: '{colors.slate.400}', _dark: '{colors.zinc.700}' },
          },
          input: {
            value: { _light: '{colors.slate.200}', _dark: '{colors.zinc.800}' },
          },
          ring: {
            value: { _light: '{colors.slate.400}', _dark: '{colors.zinc.400}' },
          },
        },
      }),
    },
  },
  // The output directory for your css system
  outdir: '../../packages/styled-system',
})
