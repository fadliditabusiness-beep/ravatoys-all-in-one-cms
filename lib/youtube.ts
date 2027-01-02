/** Address of the player for a YouTube link, or null when it is not one. */
export function youtubeEmbedUrl(link: string | undefined): string | null {
  const id = link?.match(
    /^https:\/\/(?:(?:www\.|m\.)?youtube\.com\/(?:shorts\/|embed\/|watch\?(?:.*&)?v=)|youtu\.be\/)([\w-]{11})(?![\w-])/,
  )?.[1];
  return id ? `https://www.youtube-nocookie.com/embed/${id}` : null;
}
