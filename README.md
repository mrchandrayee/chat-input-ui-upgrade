# Chat Input UI Upgrade

Runnable recreation of the supplied screen recording's Basic and Premium chat input bars.

## Run locally
No build step or dependencies are required.

```bash
python3 -m http.server 8000
```
Open http://localhost:8000

## Features
- Basic composer: emoji control, text input, attachment picker and send button.
- Premium composer: plus/more, camera capture, attachment, emoji, send and microphone controls.
- Enter sends; Shift+Enter keeps a new line in the premium textarea.
- Emoji picker inserts a selected emoji.
- File and camera controls open native file pickers.
- Microphone uses browser `getUserMedia` + `MediaRecorder` after explicit click and permission.
- Responsive layout and reduced-motion support.

## Source-faithful details visible in the recording
The source shows the title "CHAT INPUT UI UPGRADE", Basic Chat Input UI and Premium Chat Input UI.
Visible HTML structure includes `.premium-chat`, `.chat-input-wrap`, `.premium-input`, `.input-icon`, `.divider`, `.premium-actions`, `.send-btn`, and `.voice-btn`.
Visible CSS details include flex alignment, 8px gap, 12px 8px padding, 1px solid `#d2e8eb` border, `50px` border-radius, white background, `#58636b` icon colour, hover colour `#20aebe`, turquoise send/voice buttons, a gradient shadow, and a slight button scale-down interaction.
Some of the tiny code panels are not fully legible, so this project recreates the visible structure and interaction as a complete working implementation rather than claiming a byte-for-byte copy. No chat backend/API is connected; messages are demonstrated locally in the page.
