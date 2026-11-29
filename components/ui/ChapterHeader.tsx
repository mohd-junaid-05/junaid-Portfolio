interface ChapterHeaderProps {
  number: string;
  kanji: string;
  chapterName: string;
  titlePrefix: string;
  titleAccent?: string;
  intro?: string;
  titleId: string;
  reveal?: boolean;
}

/**
 * Shared editorial chapter header primitive: watermark numeral, Japanese + mono chapter kicker,
 * two-tone display heading, and optional lede paragraph.
 */
export function ChapterHeader({
  number,
  kanji,
  chapterName,
  titlePrefix,
  titleAccent,
  intro,
  titleId,
  reveal = true,
}: ChapterHeaderProps) {
  const revealAttr = reveal ? 'up' : undefined;

  return (
    <header className="chead">
      <span
        className="chead__ghost display outline-text"
        data-parallax="-14"
        aria-hidden="true"
      >
        {number}
      </span>
      <p className="chead__label label" data-reveal={revealAttr}>
        <span className="jp" aria-hidden="true">
          {kanji}
        </span>
        <span>
          {'//'} Chapter {number} &mdash; {chapterName}
        </span>
      </p>
      <h2
        id={titleId}
        className="chead__title display"
        data-reveal={reveal ? 'lines' : undefined}
      >
        {titlePrefix}
        {titleAccent ? (
          <>
            {' '}
            <span className="accent">{titleAccent}</span>
          </>
        ) : null}
      </h2>
      {intro ? (
        <p className="chead__intro" data-reveal={revealAttr}>
          {intro}
        </p>
      ) : null}
    </header>
  );
}
