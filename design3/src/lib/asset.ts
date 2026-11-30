/** Path to a file in public/images. Next.js does not add the base path to these itself. */
export const asset = (file: string) => `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/images/${file}`;

/** Path to a file in public/media. */
export const media = (file: string) => `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/media/${file}`;
