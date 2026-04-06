import baseConfig from '../../eslint.config.js'

const config = [...baseConfig, { ignores: ['src/types.d.ts'] }]

export default config
