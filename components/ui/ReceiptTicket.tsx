import type { ReceiptCredential } from '@/data/types';

interface ReceiptTicketProps {
  receipt: ReceiptCredential;
}

/**
 * Single serrated paper receipt card for Chapter 06 (`#receipts`).
 * Renders verified evidence links when available, or truthful public-facing evidence notes without fabricating URLs.
 */
export function ReceiptTicket({ receipt }: ReceiptTicketProps) {
  const isVerified = receipt.status === 'verified';
  const stampText = isVerified ? 'RECEIVED' : 'PENDING';
  const detailText = receipt.detail.value ?? receipt.detail.note ?? 'Details unavailable.';
  const verifiedLinks = receipt.evidenceLinks?.filter((link) => link.verified && Boolean(link.url)) ?? [];
  const hasSingleUrl = verifiedLinks.length === 0 && Boolean(receipt.credentialUrl.value);

  return (
    <li className="ticket" data-reveal="fold">
      <p className="ticket__no label">
        Receipt No. {receipt.index}
        {receipt.credentialType ? ` · ${receipt.credentialType}` : ''}
      </p>
      <div className="ticket__head">
        <h3 className="ticket__rank display">{receipt.title}</h3>
        <span
          className="ticket__stamp display"
          data-reveal="stamp"
          aria-label={`Status: ${stampText}`}
        >
          {stampText}
        </span>
      </div>
      <p className="ticket__event">{receipt.issuer}</p>
      <p className="ticket__detail label">{detailText}</p>

      <div className="ticket__built">
        <span className="label">Evidence</span>
        {verifiedLinks.length > 0 ? (
          <div className="ticket__links">
            {verifiedLinks.map((link) => (
              <a
                key={link.url}
                className="textlink"
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
              >
                {link.label}
              </a>
            ))}
          </div>
        ) : hasSingleUrl && receipt.credentialUrl.value ? (
          <a
            className="textlink"
            href={receipt.credentialUrl.value}
            target="_blank"
            rel="noopener noreferrer"
          >
            View credential
          </a>
        ) : (
          <span className="ticket__note">{receipt.evidenceNote}</span>
        )}
      </div>
    </li>
  );
}
