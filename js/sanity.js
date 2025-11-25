import { createClient } from 'https://esm.sh/@sanity/client'

export const client = createClient({
    projectId: 'l0v0m4dj',
    dataset: 'production',
    useCdn: true, // set to `false` to bypass the edge cache
    apiVersion: '2023-05-03', // use current date (YYYY-MM-DD) to target the latest API version
})

// Helper function to build image URL
import imageUrlBuilder from 'https://esm.sh/@sanity/image-url'
const builder = imageUrlBuilder(client)

export function urlFor(source) {
    return builder.image(source)
}
