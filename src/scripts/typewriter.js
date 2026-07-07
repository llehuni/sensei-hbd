/**
 * Typewriter animation utility
 * Animates text character-by-character into a DOM element.
 */

/**
 * Types text into an element character by character.
 * @param {HTMLElement} element - Target element
 * @param {string} text - Text to type
 * @param {number} speed - Milliseconds per character
 * @param {AbortSignal} [signal] - Optional abort signal
 * @returns {Promise<void>}
 */
export function typewrite(element, text, speed = 35, signal = null) {
  return new Promise((resolve, reject) => {
    let i = 0;
    element.textContent = '';
    element.style.opacity = '1';

    function tick() {
      if (signal?.aborted) {
        element.textContent = text;
        resolve();
        return;
      }
      if (i < text.length) {
        element.textContent += text.charAt(i);
        i++;
        setTimeout(tick, speed);
      } else {
        resolve();
      }
    }
    tick();
  });
}

/**
 * Types multiple lines sequentially into a container.
 * Creates a new <div> for each line.
 * @param {HTMLElement} container - Parent container
 * @param {string[]} lines - Array of text lines
 * @param {object} options
 * @param {number} options.charSpeed - ms per character
 * @param {number} options.lineDelay - ms between lines
 * @param {string} options.lineClass - CSS class for each line
 * @param {AbortSignal} [options.signal] - Optional abort signal
 * @returns {Promise<void>}
 */
export async function typewriteLines(container, lines, options = {}) {
  const {
    charSpeed = 35,
    lineDelay = 400,
    lineClass = '',
    signal = null,
  } = options;

  for (const line of lines) {
    if (signal?.aborted) break;

    const div = document.createElement('div');
    if (lineClass) div.className = lineClass;
    container.appendChild(div);
    await typewrite(div, line, charSpeed, signal);
    await delay(lineDelay);
  }
}

/**
 * Adds a blinking cursor element after the target.
 * @param {HTMLElement} element
 * @param {string} colorClass - 'cursor--cyan' or '' for green
 * @returns {HTMLElement} The cursor element
 */
export function addCursor(element, colorClass = '') {
  const cursor = document.createElement('span');
  cursor.className = `cursor ${colorClass}`;
  cursor.setAttribute('aria-hidden', 'true');
  element.appendChild(cursor);
  return cursor;
}

/**
 * Removes a cursor element.
 * @param {HTMLElement} cursor
 */
export function removeCursor(cursor) {
  if (cursor && cursor.parentNode) {
    cursor.parentNode.removeChild(cursor);
  }
}

/**
 * Promise-based delay.
 * @param {number} ms
 * @returns {Promise<void>}
 */
export function delay(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}
