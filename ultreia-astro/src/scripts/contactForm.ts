/**
 * Contact form (§7.5). The site is static, so "sending" composes an email in
 * the visitor's own mail app (a `mailto:` URL) — nothing is stored or posted.
 * `?piece=<slug>` pre-selects the commission topic and names the piece.
 */

export interface ContactMessage {
  name: string;
  topic: string;
  piece?: string;
  message: string;
}

export interface MailCopy {
  greeting: string;
  signoff: string;
  pieceLabel: string;
}

/** Build the `mailto:` URL for a message. Subject and body are percent-encoded (RFC 6068). */
export function buildMailto(to: string, msg: ContactMessage, copy: MailCopy): string {
  const subject = msg.piece ? `${msg.topic} · ${msg.piece}` : msg.topic;
  const body = [
    copy.greeting,
    '',
    ...(msg.piece ? [`${copy.pieceLabel}: ${msg.piece}`, ''] : []),
    msg.message.trim(),
    '',
    copy.signoff,
    msg.name.trim(),
  ].join('\n');
  return `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

/** Display name of the piece requested via `?piece=<slug>`, or undefined for a missing/unknown slug. */
export function pieceFromQuery(search: string, pieces: Record<string, string>): string | undefined {
  const slug = new URLSearchParams(search).get('piece');
  return slug && Object.hasOwn(pieces, slug) ? pieces[slug] : undefined;
}

export function initContactForm(
  form: HTMLFormElement,
  location: Pick<Location, 'search' | 'assign'> = window.location,
) {
  const { email, pieces, greeting, signoff, pieceLabel } = form.dataset;
  if (!email || !pieces) return;

  const topic = form.elements.namedItem('topic') as HTMLSelectElement;
  const pieceField = form.querySelector<HTMLElement>('[data-piece-field]');
  const pieceInput = form.elements.namedItem('piece') as HTMLInputElement | null;

  const piece = pieceFromQuery(location.search, JSON.parse(pieces) as Record<string, string>);
  if (piece && pieceInput && pieceField) {
    pieceInput.value = piece;
    pieceField.hidden = false;
    topic.value = 'commission';
  }

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const value = (name: string) => (form.elements.namedItem(name) as HTMLInputElement).value;
    location.assign(
      buildMailto(
        email,
        {
          name: value('name'),
          topic: topic.selectedOptions[0]?.text ?? topic.value,
          piece: pieceInput?.value || undefined,
          message: value('message'),
        },
        { greeting: greeting ?? '', signoff: signoff ?? '', pieceLabel: pieceLabel ?? '' },
      ),
    );
  });
}
