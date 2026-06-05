/**
 * Keyboard/screen-reader "skip to main content" link.
 *
 * Visually hidden until focused, then it becomes the first visible, focusable
 * element on the page so keyboard and screen-reader users can jump straight
 * past the repeated header/navigation to the page's <main> region.
 * Targets the `#main-content` landmark that each page renders.
 */
export function SkipLink() {
  return (
    <a href="#main-content" className="skip-link">
      Skip to main content
    </a>
  )
}
