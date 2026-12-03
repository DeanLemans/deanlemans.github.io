import { ComponentChildren } from "preact"
import { QuartzComponentProps } from "../types"

const authorName = "Dean Henny Anton Lemans Haar"

/**
 * Hidden microformats (h-card + h-entry) so webmention/IndieWeb tools can read
 * the author and post info. Home page gets the h-card, every other page an
 * h-entry wrapping the content with the h-card as author.
 */
export function Microformats({
  componentData,
  children,
}: {
  componentData: QuartzComponentProps
  children: ComponentChildren
}) {
  const { cfg, fileData } = componentData
  const siteUrl = `https://${cfg.baseUrl}`
  const authorCard = (
    <div class="h-card p-author" hidden>
      <a class="p-name u-url u-uid" href={siteUrl}>
        {authorName}
      </a>
      <img class="u-photo" src={`${siteUrl}/static/icon.png`} alt="" />
    </div>
  )

  if (fileData.slug === "index") {
    return (
      <>
        {authorCard}
        {children}
      </>
    )
  }

  const created = fileData.dates?.created
  const modified = fileData.dates?.modified
  return (
    <div class="h-entry">
      {authorCard}
      <span class="p-name" hidden>
        {fileData.frontmatter?.title ?? fileData.slug}
      </span>
      <a class="u-url" href={`${siteUrl}/${fileData.slug}`} hidden />
      {created && <time class="dt-published" datetime={created.toISOString()} hidden />}
      {modified && <time class="dt-updated" datetime={modified.toISOString()} hidden />}
      <div class="e-content">{children}</div>
    </div>
  )
}
