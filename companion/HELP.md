# Digital Projection HIGHlite

Controls Digital Projection HIGHlite projectors over the network (port 7000).

For feedbacks, variables and more commands, use the **DigitalProjection-projectors** module. It supports many newer models, including HIGHlite Laser and 4K.

## Setup

- **Protocol:** use TCP. Digital Projection's protocol guides only mention TCP. Connections made with an older version of this module may still be set to UDP. If the projector doesn't respond, change it to TCP.
- **Shutter:** the same command opens the shutter on some models and closes it on others. If Open Shutter closes the shutter, change this setting.

## Actions

- Power on and off
- Open and close the shutter
- Freeze and unfreeze the picture
- Increase and decrease brightness, contrast and saturation

## Limits

- With UDP, the connection shows OK even when the projector is off.
- With TCP, the connection log shows a warning when the projector refuses a command.
- Digital Projection recommends using only one control connection at a time.
