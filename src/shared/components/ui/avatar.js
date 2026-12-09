function initials(name) {
  const parts = name.trim().split(/\s+/);
  return ((parts[0]?.[0] ?? "") + (parts.length > 1 ? parts.at(-1)[0] : "")).toUpperCase();
}

// Shows the GitHub profile picture when there is one, otherwise the user's initials.
export default function Avatar({ name, src, size = "size-8 text-xs" }) {
  if (src) {
    return (
      // Plain <img>: GitHub already serves small, cached avatars.
      // eslint-disable-next-line @next/next/no-img-element
      <img src={src} alt="" className={`shrink-0 rounded-full bg-accent object-cover ${size}`} />
    );
  }

  return (
    <span
      className={`flex shrink-0 items-center justify-center rounded-full bg-accent font-semibold text-foreground ring-1 ring-inset ring-border-strong/60 ${size}`}
    >
      {initials(name)}
    </span>
  );
}
