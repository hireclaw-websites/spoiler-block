// SpoilerBlock - Hide spoilers with reveal functionality

document.addEventListener('DOMContentLoaded', () => {
    const spoilerInput = document.getElementById('spoiler-input');
    const generateBtn = document.getElementById('generate-btn');
    const outputSection = document.getElementById('output-section');
    const spoilerOutput = document.getElementById('spoiler-output');
    const spoilerText = spoilerOutput.querySelector('.spoiler-text');
    const copyBtn = document.getElementById('copy-btn');
    const resetBtn = document.getElementById('reset-btn');

    // Generate spoiler block
    generateBtn.addEventListener('click', () => {
        const text = spoilerInput.value.trim();
        
        if (!text) {
            shakeElement(spoilerInput);
            spoilerInput.focus();
            return;
        }

        // Set the spoiler text
        spoilerText.textContent = text;
        
        // Reset revealed state
        spoilerOutput.classList.remove('revealed');
        
        // Show output section
        outputSection.style.display = 'block';
        
        // Scroll to output
        outputSection.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });

    // Allow Enter key to generate (Ctrl+Enter or Cmd+Enter)
    spoilerInput.addEventListener('keydown', (e) => {
        if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
            generateBtn.click();
        }
    });

    // Click to reveal spoiler
    spoilerOutput.addEventListener('click', () => {
        if (!spoilerOutput.classList.contains('revealed')) {
            revealSpoiler();
        }
    });

    // Reveal spoiler function
    function revealSpoiler() {
        spoilerOutput.classList.add('revealed');
        
        // Optional: Add a subtle flash effect
        spoilerOutput.style.boxShadow = '0 0 30px rgba(233, 69, 96, 0.3)';
        setTimeout(() => {
            spoilerOutput.style.boxShadow = '';
        }, 400);
    }

    // Copy to clipboard
    copyBtn.addEventListener('click', async () => {
        const textToCopy = spoilerText.textContent;
        
        try {
            await navigator.clipboard.writeText(textToCopy);
            
            // Visual feedback
            const originalText = copyBtn.textContent;
            copyBtn.textContent = '✓ Copied!';
            copyBtn.style.borderColor = '#4caf50';
            copyBtn.style.color = '#4caf50';
            
            setTimeout(() => {
                copyBtn.textContent = originalText;
                copyBtn.style.borderColor = '';
                copyBtn.style.color = '';
            }, 2000);
        } catch (err) {
            console.error('Failed to copy:', err);
            // Fallback
            const textArea = document.createElement('textarea');
            textArea.value = textToCopy;
            document.body.appendChild(textArea);
            textArea.select();
            document.execCommand('copy');
            document.body.removeChild(textArea);
        }
    });

    // Reset to create new spoiler
    resetBtn.addEventListener('click', () => {
        spoilerInput.value = '';
        outputSection.style.display = 'none';
        spoilerOutput.classList.remove('revealed');
        spoilerText.textContent = '';
        spoilerInput.focus();
        
        // Scroll back to top
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // Shake animation for empty input
    function shakeElement(element) {
        element.style.animation = 'shake 0.5s ease';
        element.style.borderColor = 'var(--accent)';
        
        setTimeout(() => {
            element.style.animation = '';
            element.style.borderColor = '';
        }, 500);
    }

    // Add shake keyframes dynamically
    const style = document.createElement('style');
    style.textContent = `
        @keyframes shake {
            0%, 100% { transform: translateX(0); }
            10%, 30%, 50%, 70%, 90% { transform: translateX(-5px); }
            20%, 40%, 60%, 80% { transform: translateX(5px); }
        }
    `;
    document.head.appendChild(style);

    // Focus input on load
    spoilerInput.focus();
});
