// Loads GIFs from GIPHY for the Emoji Picker: <EmojiPicker loadGifs={giphy("your API key")}>.
// Get a key at https://developers.giphy.com. A new key is a beta key: 100 calls an hour.
// GIPHY's rules (https://developers.giphy.com/docs/api), which this follows:
//   - call the API and load the pictures straight from the person's browser, never through your own server
//   - show the results as they come: don't cache, filter or reorder them, or change their links
//   - show the official "Powered By GIPHY" mark (https://media.giphy.com/giphy-attribution-marks.zip):
//     pass it to EmojiPickerSource as children
import type { EmojiPickerGif, EmojiPickerLoadGifs } from "@/components/ui/emoji-picker"

type Rendition = { url: string; webp?: string; width: string; height: string }

type GiphyGif = {
  id: string
  url: string
  title: string
  alt_text?: string
  images: { fixed_height: Rendition; fixed_height_still: Rendition }
}

type GiphyOptions = {
  /** The strongest content to show. Default: "g", suitable for everyone. */
  rating?: "g" | "pg" | "pg-13" | "r"
  /** How many GIFs to load at once. Default: 24. Beta keys get 50 at most. */
  limit?: number
  /** Two-letter language of the search words. Default: "en". */
  lang?: string
}

export function giphy(
  apiKey: string,
  { rating = "g", limit = 24, lang = "en" }: GiphyOptions = {}
): EmojiPickerLoadGifs {
  return async ({ search, signal }) => {
    const params = new URLSearchParams({ api_key: apiKey, rating, limit: String(limit) })
    if (search) {
      params.set("q", search.slice(0, 50))
      params.set("lang", lang)
    }
    const response = await fetch(
      `https://api.giphy.com/v1/gifs/${search ? "search" : "trending"}?${params}`,
      { signal }
    )
    if (!response.ok) throw new Error(`GIPHY answered ${response.status}`)
    const { data } = (await response.json()) as { data: GiphyGif[] }

    return data.map(({ id, url, title, alt_text, images }): EmojiPickerGif => {
      const gif = images.fixed_height
      return {
        id,
        title: alt_text || title || "GIF",
        src: gif.webp || gif.url,
        stillSrc: images.fixed_height_still.url,
        width: Number(gif.width),
        height: Number(gif.height),
        url,
      }
    })
  }
}
