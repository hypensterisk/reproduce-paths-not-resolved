import { defineConfig, globalIgnores } from 'eslint/config'
import type {
  ConfigWithExtends,
  Config,
} from '@eslint/config-helpers'
import * as tseslint from 'typescript-eslint'
import js from '@eslint/js'
import { importX } from 'eslint-plugin-import-x'
import globals from 'globals'
import { createTypeScriptImportResolver } from 'eslint-import-resolver-typescript'

const baseConfig: ConfigWithExtends = {
  languageOptions: { parserOptions: { projectService: true } },
  settings: {
    'import-x/resolver-next': [
      createTypeScriptImportResolver({
        alwaysTryTypes: true,
        project:'./tsconfig.json' // when set to ['tsconfig.node.json','tsconfig.app.json'] doesnt error
      })
    ]
  }
}

const nodeConfig : ConfigWithExtends= {
  files: ['**/*.ts'],
  ignores: ['src'],
  languageOptions: { globals: globals.nodeBuiltin },
}

const appConfig :ConfigWithExtends= {
  files: ['src/**/*.{ts,tsx}'],
  languageOptions: { globals: globals.browser }
}

const config: Config[] = defineConfig([
  globalIgnores(['**/*.{js,cjs,mjs}']),
  js.configs.recommended,
  tseslint.configs.strictTypeChecked,
  importX.flatConfigs.recommended as ConfigWithExtends,
  importX.flatConfigs.typescript as ConfigWithExtends,
  baseConfig,
  nodeConfig,
  appConfig,
])

export default config
