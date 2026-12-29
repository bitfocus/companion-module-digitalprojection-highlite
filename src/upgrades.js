// Companion counts how many of these have run, so only ever append to this list
export const UpgradeScripts = [
	// 2.0.0: the shutter setting is new, and anything but "tcp" used to mean UDP, including the old default "UDP"
	(_context, { config }) => {
		if (config) {
			config.protocol = config.protocol === 'tcp' ? 'tcp' : 'udp'
			config.shutter ??= 'on-opens'
		}
		return { updatedConfig: config, updatedActions: [], updatedFeedbacks: [] }
	},
]
