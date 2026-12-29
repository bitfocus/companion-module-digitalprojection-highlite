export function getConfigFields() {
	return [
		{
			type: 'textinput',
			id: 'host',
			label: 'Address of the projector',
			width: 6,
			default: '',
			minLength: 1,
		},
		{
			type: 'dropdown',
			id: 'protocol',
			label: 'Protocol',
			description: 'Use TCP unless your projector only works with UDP',
			width: 6,
			default: 'tcp',
			choices: [
				{ id: 'tcp', label: 'TCP' },
				{ id: 'udp', label: 'UDP' },
			],
		},
		{
			type: 'dropdown',
			id: 'shutter',
			label: 'Shutter',
			description: 'Change this if Open Shutter closes the shutter',
			width: 12,
			default: 'on-opens',
			choices: [
				{ id: 'on-opens', label: 'On opens: HIGHlite 660, 730, 740 and 8000' },
				{ id: 'on-closes', label: 'On closes: HIGHlite Laser II and 4K, E-Vision Laser' },
			],
		},
	]
}
