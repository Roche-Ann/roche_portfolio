/**
 * Code and Content Protection Module
 * Disables:
 * 1. Right Click (context menu)
 * 2. Copy, Cut & Drag
 * 3. Inspect shortcuts (F12, Ctrl+Shift+I / Cmd+Opt+I, Ctrl+Shift+J / Cmd+Opt+J, Ctrl+Shift+C / Cmd+Opt+C, Ctrl+U / Cmd+Opt+U, Ctrl+S)
 */

let toastTimeout = null;

function showProtectionNotice(message = 'Source code and content are protected.') {
  let toast = document.getElementById('roche-protection-toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'roche-protection-toast';
    toast.className = 'fixed bottom-6 left-1/2 -translate-x-1/2 z-50 px-4 py-2 rounded-full bg-[#1E1A29]/95 text-white border border-[#FF8C42]/50 shadow-2xl text-xs font-bold transition-all duration-300 pointer-events-none select-none opacity-0 translate-y-2';
    document.body.appendChild(toast);
  }

  toast.textContent = message;
  toast.style.opacity = '1';
  toast.style.transform = 'translate(-50%, 0)';

  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => {
    if (toast) {
      toast.style.opacity = '0';
      toast.style.transform = 'translate(-50%, 8px)';
    }
  }, 2200);
}

export function initCodeProtection() {
  // 1. Disable Right Click (Context Menu)
  const handleContextMenu = (e) => {
    // allow right click inside form inputs if user is typing
    if (['INPUT', 'TEXTAREA'].includes(e.target.tagName)) {
      return;
    }
    e.preventDefault();
    showProtectionNotice('Right-click is disabled to protect portfolio assets.');
  };

  // 2. Disable Copy & Cut
  const handleCopyCut = (e) => {
    if (['INPUT', 'TEXTAREA'].includes(e.target.tagName)) {
      return;
    }
    e.preventDefault();
    showProtectionNotice('Content copying is disabled.');
  };

  // 3. Disable Dragging of Images
  const handleDragStart = (e) => {
    if (e.target.tagName === 'IMG') {
      e.preventDefault();
    }
  };

  // 4. Disable DevTools / Inspect Keyboard Shortcuts
  const handleKeyDown = (e) => {
    const isMac = navigator.platform.toUpperCase().indexOf('MAC') >= 0;
    const modifier = isMac ? e.metaKey : e.ctrlKey;

    // F12
    if (e.key === 'F12' || e.keyCode === 123) {
      e.preventDefault();
      showProtectionNotice('Developer inspection is disabled.');
      return;
    }

    // Ctrl+Shift+I / Cmd+Option+I (Inspect)
    // Ctrl+Shift+J / Cmd+Option+J (Console)
    // Ctrl+Shift+C / Cmd+Option+C (Elements)
    if (
      (modifier && e.shiftKey && (e.key === 'I' || e.key === 'i' || e.key === 'J' || e.key === 'j' || e.key === 'C' || e.key === 'c')) ||
      (isMac && e.metaKey && e.altKey && (e.key === 'i' || e.key === 'I' || e.key === 'j' || e.key === 'J' || e.key === 'c' || e.key === 'C'))
    ) {
      e.preventDefault();
      showProtectionNotice('Developer inspection shortcuts are disabled.');
      return;
    }

    // Ctrl+U / Cmd+Option+U (View Page Source)
    if (
      (modifier && (e.key === 'u' || e.key === 'U')) ||
      (isMac && e.metaKey && e.altKey && (e.key === 'u' || e.key === 'U'))
    ) {
      e.preventDefault();
      showProtectionNotice('View Source is disabled.');
      return;
    }

    // Ctrl+S / Cmd+S (Save Page)
    if (modifier && (e.key === 's' || e.key === 'S')) {
      e.preventDefault();
      showProtectionNotice('Page saving is disabled.');
      return;
    }
  };

  document.addEventListener('contextmenu', handleContextMenu);
  document.addEventListener('copy', handleCopyCut);
  document.addEventListener('cut', handleCopyCut);
  document.addEventListener('dragstart', handleDragStart);
  window.addEventListener('keydown', handleKeyDown);

  return () => {
    document.removeEventListener('contextmenu', handleContextMenu);
    document.removeEventListener('copy', handleCopyCut);
    document.removeEventListener('cut', handleCopyCut);
    document.removeEventListener('dragstart', handleDragStart);
    window.removeEventListener('keydown', handleKeyDown);
  };
}
