import { InstanceStatus, TCPHelper, UDPHelper } from '@companion-module/base'

const PORT = 7000

export class Projector {
	#tcp
	#udp
	#events
	#openValue

	/**
	 * @param {{ host: string, protocol: 'tcp' | 'udp', shutterOpenValue: 0 | 1 }} options
	 * @param {{ onStatus: Function, onLog: Function }} events
	 */
	constructor({ host, protocol, shutterOpenValue }, events) {
		this.#events = events
		this.#openValue = shutterOpenValue
		if (!host) {
			events.onStatus(InstanceStatus.BadConfig, 'Enter the address of the projector')
			return
		}
		events.onStatus(InstanceStatus.Connecting)
		const socket = protocol === 'tcp' ? new TCPHelper(host, PORT) : new UDPHelper(host, PORT)
		if (protocol === 'tcp') {
			this.#tcp = socket
			socket.on('data', (data) => this.#receive(data.toString()))
		} else {
			this.#udp = socket
		}
		socket.on('status_change', (status, message) => events.onStatus(status, message))
		socket.on('error', (err) => events.onStatus(InstanceStatus.ConnectionFailure, err.message))
	}

	destroy() {
		this.#tcp?.destroy()
		this.#udp?.destroy()
	}

	/** @param {boolean} open */
	setShutter(open) {
		this.set('shutter', open ? this.#openValue : 1 - this.#openValue)
	}

	/** @param {0 | 1} value */
	set(setting, value) {
		this.#send(`${setting} = ${value}`)
	}

	/** @param {'+' | '-'} direction */
	step(setting, direction) {
		this.#send(`${setting} ${direction}`)
	}

	#send(command) {
		const socket = this.#tcp ?? this.#udp
		if (!socket || this.#tcp?.isConnected === false) {
			this.#events.onLog('warn', 'Not connected, so the command was not sent')
			return
		}
		socket.sendAsync(`*${command} \r`).catch((err) => this.#events.onLog('warn', `Command failed: ${err.message}`))
	}

	#receive(text) {
		const refused = /^\s*nac?k/im.test(text)
		this.#events.onLog(refused ? 'warn' : 'debug', `Projector answered: ${text.trim()}`)
	}
}
