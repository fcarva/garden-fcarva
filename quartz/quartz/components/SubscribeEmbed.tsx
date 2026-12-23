import { QuartzComponent, QuartzComponentConstructor, QuartzComponentProps } from "./types"
import { classNames } from "../util/lang"
import { FullSlug, joinSegments, pathToRoot, resolveRelative, simplifySlug } from "../util/path"

const shouldHideSlug = (slug: string) =>
  slug === "subscribe" || slug.startsWith("tags/") || slug.startsWith("topics/")

const SubscribeEmbed: QuartzComponent = ({ fileData, displayClass }: QuartzComponentProps) => {
  if (!fileData.filePath || !fileData.slug) {
    return null
  }

  const slug = simplifySlug(fileData.slug)
  if (shouldHideSlug(slug)) {
    return null
  }

  const subscribeHref = resolveRelative(fileData.slug, "subscribe" as FullSlug)
  const rssHref = joinSegments(pathToRoot(fileData.slug), "index.xml")
  const aboutHref = resolveRelative(fileData.slug, "sobre" as FullSlug)

  return (
    <section class={classNames(displayClass, "subscribe-embed")}>
      <p class="subscribe-kicker">
        <a href={subscribeHref}>Receive my updates</a>
      </p>
      <p class="subscribe-copy">
        Follow me via email, <a href={rssHref}>RSS</a>, <a href="https://x.com/fcarvaeth">Twitter</a>,
        and <a href={aboutHref}>other options</a>
      </p>
      <form
        class="subscribe-form"
        action="https://buttondown.com/api/emails/embed-subscribe/fcarva"
        method="post"
      >
        <label class="subscribe-visually-hidden" for="subscribe-email">
          Email address
        </label>
        <input
          id="subscribe-email"
          name="email"
          type="email"
          placeholder="Enter your email"
          required
        />
        <input type="hidden" name="embed" value="1" />
        <button type="submit">Sign up</button>
      </form>
    </section>
  )
}

SubscribeEmbed.css = `
.subscribe-embed {
  margin-top: 1.85rem;
  padding-top: 0;
  border-top: none;
}

.subscribe-embed.subscribe-page {
  margin-top: 0;
  padding-top: 0;
  border-top: none;
}

.subscribe-embed .subscribe-kicker {
  margin: 0 0 0.95rem 0;
  font-size: 1rem;
  line-height: 1.4;
}

.subscribe-embed .subscribe-kicker a {
  color: var(--gray);
  text-decoration: none;
}

.subscribe-embed .subscribe-kicker a:hover {
  color: var(--darkgray);
}

.subscribe-embed .subscribe-copy {
  margin: 0 0 1.6rem 0;
  color: var(--darkgray);
  line-height: 1.45;
  font-size: 1rem;
}

.subscribe-embed .subscribe-form {
  display: flex;
  align-items: center;
  gap: 0.9rem;
}

.subscribe-embed .subscribe-visually-hidden {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  border: 0;
}

.subscribe-embed input[type="email"] {
  flex: 1 1 auto;
  min-width: 0;
  color: var(--darkgray);
  background: transparent;
  border: none;
  border-bottom: 1px solid var(--lightgray);
  border-radius: 0;
  padding: 0.65rem 0;
  font-size: 1rem;
  outline: none;
}

.subscribe-embed input[type="email"]::placeholder {
  color: var(--gray);
}

.subscribe-embed input[type="email"]:focus {
  border-bottom-color: var(--gray);
}

.subscribe-embed button {
  border: 1px solid var(--dark);
  border-radius: 0.3rem;
  background: var(--dark);
  color: var(--light);
  font-size: 1rem;
  line-height: 1;
  padding: 0.85rem 1.25rem;
  cursor: pointer;
}

.subscribe-embed button:hover {
  opacity: 0.9;
}

@media all and (max-width: 800px) {
  .subscribe-embed .subscribe-form {
    align-items: stretch;
    flex-direction: column;
    gap: 0.7rem;
  }

  .subscribe-embed button {
    width: fit-content;
  }

  .subscribe-embed input[type="email"] {
    font-size: 1rem;
  }
}
`

export default (() => SubscribeEmbed) satisfies QuartzComponentConstructor
