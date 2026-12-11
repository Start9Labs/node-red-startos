import { FileHelper, z } from '@start9labs/start-sdk'
import { sdk } from '../sdk'

export const adminUser = 'admin'
export const defaultTimezone = 'Etc/UTC'

const shape = z.looseObject({
  adminPasswordHash: z.string().optional().catch(undefined),
  // Rotating this makes every credential stored in flows_cred.json undecryptable.
  credentialSecret: z.string().min(1),
  safeMode: z.boolean().catch(false),
  timezone: z.string().catch(defaultTimezone),
})

export const storeJson = FileHelper.json(
  { base: sdk.volumes.startos, subpath: 'store.json' },
  shape,
)
