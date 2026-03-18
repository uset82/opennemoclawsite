// Tab Switching logic
const tabs = document.querySelectorAll('.tab');
const terminalBodies = document.querySelectorAll('.terminal-body');

tabs.forEach(tab => {
    tab.addEventListener('click', () => {
        // Remove active class from all tabs
        tabs.forEach(t => t.classList.remove('active'));
        // Add active class to clicked tab
        tab.classList.add('active');

        // Hide all terminal bodies
        terminalBodies.forEach(body => body.classList.add('hidden'));
        
        // Show the target terminal body
        const targetId = tab.getAttribute('data-target');
        document.getElementById(targetId).classList.remove('hidden');
    });
});

// Copy to Clipboard logic
function copyCode(elementId, btnElement) {
    const codeText = document.getElementById(elementId).innerText;
    navigator.clipboard.writeText(codeText).then(() => {
        const originalText = btnElement.innerText;
        btnElement.innerText = 'Copied!';
        btnElement.style.backgroundColor = 'rgba(0, 255, 255, 0.2)';
        btnElement.style.borderColor = 'rgba(0, 255, 255, 0.5)';
        
        setTimeout(() => {
            btnElement.innerText = originalText;
            btnElement.style.backgroundColor = '';
            btnElement.style.borderColor = '';
        }, 2000);
    }).catch(err => {
        console.error('Failed to copy: ', err);
    });
}
