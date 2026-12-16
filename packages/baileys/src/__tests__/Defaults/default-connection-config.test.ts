import { DEFAULT_CONNECTION_CONFIG } from '../../Defaults'

describe('DEFAULT_CONNECTION_CONFIG', () => {
	it('keeps full history sync disabled by default', () => {
		expect(DEFAULT_CONNECTION_CONFIG.syncFullHistory).toBe(false)
	})
})
