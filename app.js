/**
 * AI Writing Tool MVP - Demo mode with simulated AI responses
 */

// Demo responses for each action type (simulated AI - uses input context)
const DEMO_RESPONSES = {
  improve: (text) => {
    const cleaned = text.replace(/\s+/g, ' ').trim();
    const capped = cleaned.charAt(0).toUpperCase() + cleaned.slice(1);
    const withPeriod = capped.endsWith('.') || capped.endsWith('!') || capped.endsWith('?') ? capped : capped + '.';
    return withPeriod;
  },
  expand: (text) => {
    const expansions = [
      " Furthermore, this perspective offers valuable insights that merit deeper consideration.",
      " In addition, experts suggest that exploring these ideas further can lead to more comprehensive understanding.",
      " Moreover, taking a holistic approach often yields better results in practice."
    ];
    const ext = expansions[text.length % expansions.length];
    return text + (text.endsWith('.') ? '' : '.') + ext;
  },
  shorten: (text) => {
    const words = text.split(/\s+/);
    const target = Math.max(8, Math.floor(words.length * 0.4));
    return words.slice(0, target).join(' ') + (words.length > target ? '...' : '');
  },
  summarize: (text) => {
    const words = text.split(/\s+/);
    const key = words.slice(0, 5).join(' ');
    return `Summary: "${key}..." — The text covers the main topic with supporting points. Key takeaway: the core message is conveyed concisely.`;
  },
  rewrite: (text) => {
    const words = text.split(/\s+/);
    const swaps = [['the', 'a'], ['is', 'represents'], ['and', 'as well as'], ['but', 'however']];
    let out = text;
    swaps.forEach(([a, b]) => {
      out = out.replace(new RegExp(`\\b${a}\\b`, 'gi'), b);
    });
    return out || text;
  }
};

// DOM elements
const userInput = document.getElementById('user-input');
const outputArea = document.getElementById('output-area');
const outputPlaceholder = document.getElementById('output-placeholder');
const outputContent = document.getElementById('output-content');
const copyBtn = document.getElementById('copy-btn');
const actionBtns = document.querySelectorAll('.action-btn');

// Simulated AI delay (ms)
const AI_DELAY = 800;
const TYPING_SPEED = 25;

/**
 * Simulate AI processing with typing effect
 */
async function simulateAIResponse(action, inputText) {
  const response = DEMO_RESPONSES[action](inputText);
  
  // Simulate processing delay
  await new Promise(resolve => setTimeout(resolve, AI_DELAY));
  
  return response;
}

/**
 * Type text character by character for natural feel
 */
function typeText(element, text) {
  return new Promise((resolve) => {
    element.textContent = '';
    element.classList.add('typing');
    
    let i = 0;
    const timer = setInterval(() => {
      if (i < text.length) {
        element.textContent += text[i];
        i++;
      } else {
        clearInterval(timer);
        element.classList.remove('typing');
        resolve();
      }
    }, TYPING_SPEED);
  });
}

/**
 * Show output with optional typing animation
 */
async function showOutput(text, animate = true) {
  outputPlaceholder.classList.add('hidden');
  outputContent.classList.add('visible');
  outputArea.classList.add('has-content');
  
  if (animate) {
    await typeText(outputContent, text);
  } else {
    outputContent.textContent = text;
  }
}

/**
 * Reset output to placeholder state
 */
function resetOutput() {
  outputContent.textContent = '';
  outputContent.classList.remove('visible');
  outputPlaceholder.classList.remove('hidden');
  outputArea.classList.remove('has-content');
}

/**
 * Handle action button click
 */
async function handleAction(e) {
  const btn = e.currentTarget;
  const action = btn.dataset.action;
  const inputText = userInput.value.trim();
  
  if (!inputText) {
    userInput.focus();
    userInput.placeholder = 'Please enter some text first...';
    setTimeout(() => {
      userInput.placeholder = 'Paste or type your text here...';
    }, 2000);
    return;
  }
  
  // Loading state
  btn.classList.add('loading');
  actionBtns.forEach(b => b.disabled = true);
  
  try {
    const response = await simulateAIResponse(action, inputText);
    await showOutput(response);
  } catch (err) {
    showOutput('Something went wrong. Please try again.', false);
  } finally {
    btn.classList.remove('loading');
    actionBtns.forEach(b => b.disabled = false);
  }
}

/**
 * Copy output to clipboard
 */
async function copyToClipboard() {
  const text = outputContent.textContent;
  if (!text) return;
  
  try {
    await navigator.clipboard.writeText(text);
    copyBtn.classList.add('copied');
    copyBtn.querySelector('.copy-text').textContent = 'Copied!';
    setTimeout(() => {
      copyBtn.classList.remove('copied');
      copyBtn.querySelector('.copy-text').textContent = 'Copy';
    }, 2000);
  } catch (err) {
    console.error('Copy failed:', err);
  }
}

/**
 * Initialize app
 */
function init() {
  // Action buttons
  actionBtns.forEach(btn => {
    btn.addEventListener('click', handleAction);
  });
  
  // Copy button
  copyBtn.addEventListener('click', copyToClipboard);
  
  // Reset output when input changes (optional - keeps last result visible)
  // userInput.addEventListener('input', () => {
  //   if (!outputContent.textContent) return;
  //   resetOutput();
  // });
}

init();
