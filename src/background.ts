// Listen for new tab creation
chrome.tabs.onCreated.addListener(async (tab) => {
    console.log('[Tab Screamer] New tab created:', tab.id)

    // Ensure tab has a valid ID
    if (!tab.id) {
        console.error('[Tab Screamer] Tab created without ID')
        return
    }

    // Skip chrome:// URLs (internal Chrome pages)
    if (tab.url && tab.url.startsWith('chrome://')) {
        console.log('[Tab Screamer] Skipping chrome:// URL:', tab.url)
        return
    }

    // Wait a moment for content script to load, then send message
    setTimeout(async () => {
        try {
            await chrome.tabs.sendMessage(tab.id!, { action: 'playScarySound' })
            console.log('[Tab Screamer] Sound trigger sent to content script')
        } catch (error) {
            // If message fails, try injecting script directly
            console.log('[Tab Screamer] Message failed, trying direct injection:', error instanceof Error ? error.message : String(error))

            try {
                await chrome.scripting.executeScript({
                    target: { tabId: tab.id! },
                    func: () => {
                        const audio = new Audio(chrome.runtime.getURL('sounds/scary-scream.mp3'))
                        audio.volume = 0.7
                        audio.play().catch(error => {
                            console.error('[Tab Screamer] Failed to play sound:', error)
                        })
                    }
                })
                console.log('[Tab Screamer] Audio player injected successfully')
            } catch (injectionError) {
                console.error('[Tab Screamer] Failed to inject audio player:', injectionError)
            }
        }
    }, 100) // Small delay to let content script load
})
