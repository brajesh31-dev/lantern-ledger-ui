const status = document.querySelector('#gallery-copy-status');

for (const button of document.querySelectorAll('button[data-copy]')) {
  const command = document.getElementById(button.dataset.copy);
  if (!command || !navigator.clipboard?.writeText) continue;
  button.hidden = false;
  let resetTimer;

  button.addEventListener('click', async () => {
    clearTimeout(resetTimer);
    try {
      await navigator.clipboard.writeText(command.textContent.trim());
      button.textContent = 'Copied';
      if (status) status.textContent = 'Install command copied.';
    } catch {
      const selection = window.getSelection();
      if (selection) {
        const range = document.createRange();
        range.selectNodeContents(command);
        selection.removeAllRanges();
        selection.addRange(range);
      }
      command.focus({preventScroll:true});
      if (status) status.textContent = 'Clipboard access was unavailable. Copy the selected command manually.';
    }
    resetTimer = setTimeout(() => {
      button.textContent = 'Copy';
      if (status) status.textContent = '';
    }, 2400);
  });
}
