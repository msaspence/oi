import nx from '@nx/eslint-plugin'

import baseConfig from '../../eslint.config.js'

const config = [...nx.configs['flat/react'], ...baseConfig]

export default config
