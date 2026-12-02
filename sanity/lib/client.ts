import { createClient } from 'next-sanity'
import { projectId, dataset, apiVersion } from '../env'

export const client = createClient({
  projectId,
  dataset,
  apiVersion,
  useCdn: false, // read fresh content so Studio changes are not held back by the Sanity CDN
})
