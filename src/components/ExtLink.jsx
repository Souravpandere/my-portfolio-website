// External link with a small arrow that nudges on hover.
// If href is empty, renders a clearly labelled placeholder instead of a dead link.
export default function ExtLink({ href, children, placeholder, className = "" }) {
  if (!href) {
    return (
      <span className={`ext ext--missing ${className}`} title="Set this in src/data.js">
        {placeholder || `${children} (not set)`}
      </span>
    );
  }
  const external = /^https?:/.test(href);
  return (
    <a
      className={`ext ${className}`}
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      <span>{children}</span>
      <span className="ext__arrow" aria-hidden="true">↗</span>
    </a>
  );
}
