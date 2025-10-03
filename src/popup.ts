console.log('[Tab Screamer] Popup script loaded')

// Display basic extension info
document.addEventListener('DOMContentLoaded', () => {
    const title = document.querySelector('h1') || document.createElement('h1')
    if (title.textContent === '') {
        title.textContent = 'Tab Screamer'
    }

    const description = document.querySelector('p') || document.createElement('p')
    if (description.textContent === '') {
        description.textContent = 'Plays a scary sound when you open new tabs!'
    }
})
