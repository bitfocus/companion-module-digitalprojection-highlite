export function getActions(instance) {
	const action = (name, run) => ({ name, options: [], callback: () => instance.device && run(instance.device) })
	const set = (name, setting, value) => action(name, (device) => device.set(setting, value))
	const step = (name, setting, direction) => action(name, (device) => device.step(setting, direction))
	return {
		powerOn: set('Power On Projector', 'power', 1),
		powerOff: set('Power Off Projector', 'power', 0),
		shutterOpen: action('Open Shutter', (device) => device.setShutter(true)),
		shutterClose: action('Close Shutter', (device) => device.setShutter(false)),
		freeze: set('Freeze Input', 'freeze', 1),
		unfreeze: set('Unfreeze Input', 'freeze', 0),
		'bright+': step('Increase Brightness', 'brightness', '+'),
		'bright-': step('Decrease Brightness', 'brightness', '-'),
		'cont+': step('Increase Contrast', 'contrast', '+'),
		'cont-': step('Decrease Contrast', 'contrast', '-'),
		'sat+': step('Increase Saturation', 'saturation', '+'),
		'sat-': step('Decrease Saturation', 'saturation', '-'),
	}
}
