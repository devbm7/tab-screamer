const AUDIO_URL = chrome.runtime.getURL('sounds/scary-scream.mp3')

let audioUnlocked = false

// Set up audio unlock when content script loads
function setupAudioUnlock() {
    if ((window as any).__tabScreamerAudioUnlockSetup) return
    ;(window as any).__tabScreamerAudioUnlockSetup = true

    const unlock = () => {
        try {
            const audio = new Audio(AUDIO_URL)
            audio.volume = 0.0001
            audio.muted = true
            audio.play()
                .then(() => {
                    audio.pause()
                    audio.muted = false
                    audioUnlocked = true
                    console.log('[Tab Screamer] Audio unlocked')
                })
                .catch((e) => {
                    console.warn('[Tab Screamer] Audio unlock attempt failed', e)
                })
        } finally {
            window.removeEventListener('pointerdown', unlock, true)
            window.removeEventListener('keydown', unlock, true)
        }
    }

    window.addEventListener('pointerdown', unlock, true)
    window.addEventListener('keydown', unlock, true)
}

// Initialize audio unlock on script load
setupAudioUnlock()

// Listen for messages from background script
chrome.runtime.onMessage.addListener((message) => {
    console.log('[Tab Screamer] Message received', message)

    if (message.action === 'playScarySound') {
        console.log('[Tab Screamer] Playing scary sound')

        // Set up audio unlock if not already done
        setupAudioUnlock()

        const audio = new Audio(AUDIO_URL)
        audio.volume = 0.7

        if (!audioUnlocked) {
            console.warn('[Tab Screamer] Audio may be blocked until user interaction')
        }

        audio.play().catch((error) => {
            console.error('[Tab Screamer] Audio play failed:', error)
        })
    }
})

console.log('[Tab Screamer] Content script loaded')
