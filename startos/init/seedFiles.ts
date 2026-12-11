import { utils } from '@start9labs/start-sdk'
import { sdk } from '../sdk'
import { storeJson } from '../fileModels/store.json'

export const seedFiles = sdk.setupOnInit(async (effects, kind) => {
  await storeJson.update(effects, (current) => {
    if (current) return current
    if (kind !== 'install') {
      throw new Error(
        'Node-RED credential store is missing. Restore it from a backup.',
      )
    }
    return storeJson.validate({
      credentialSecret: utils.getDefaultString({
        charset: 'a-z,A-Z,0-9',
        len: 64,
      }),
    })
  })
})
