import { isRtlLang, getArtworkTitleLines } from '@/lib/megacities'

/**
 * Native title large; optional small line in the page locale (fallback en).
 * If artwork language == page locale, only the native line is shown.
 */
export default function ArtworkTitle({
  artwork,
  pageLng,
  nativeClassName = '',
  localizedClassName = '',
  as: Tag = 'div',
}) {
  const { native, localized, nativeLng, showLocalized } = getArtworkTitleLines(
    artwork,
    pageLng,
  )

  return (
    <Tag className="artwork-title">
      <span
        className={`artwork-title__native ${nativeClassName}`.trim()}
        lang={nativeLng}
        dir={isRtlLang(nativeLng) ? 'rtl' : 'ltr'}
      >
        {native}
      </span>
      {showLocalized ? (
        <span
          className={`artwork-title__localized block ${localizedClassName}`.trim()}
          lang={pageLng}
        >
          {localized}
        </span>
      ) : null}
    </Tag>
  )
}
