/**
 * Baileys is a TypeScript library for the WhatsApp Web API.
 *
 * - Documentation: https://baileys.wiki
 * - Self-hosting checklist: https://baileys.wiki/production
 * - Project status and maintainers: https://baileys.wiki/status
 * - WhatsApp Web protobuf and MEX browser: https://sentinel.polymorfa.com
 *
 * @packageDocumentation
 */
import makeWASocket from './Socket/index'

export { proto } from 'protococktail'
export * from './Utils/index'
export * from './Types/index'
export * from './Defaults/index'
export * from './WABinary/index'
export * from './WAM/index'
export * from './WAUSync/index'

export const BAILEYSBUSS_VERSION = '2026.11.05'

export type WASocket = ReturnType<typeof makeWASocket>
export { makeWASocket }
export default makeWASocket
