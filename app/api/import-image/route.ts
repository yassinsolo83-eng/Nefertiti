// Passes a fixed list of The Inner Meridian photos to the Studio, which cannot
// download them straight from another website. Nothing outside this list is fetched.
import { NextResponse } from 'next/server'
import { retreatPhotos } from '@/sanity/tools/retreatPhotos'

export async function GET(req: Request) {
  const key = new URL(req.url).searchParams.get('photo') || ''
  if (!Object.hasOwn(retreatPhotos, key)) return new NextResponse('Not found', { status: 404 })

  const res = await fetch(retreatPhotos[key as keyof typeof retreatPhotos])
  if (!res.ok) return new NextResponse('Could not load the photo', { status: 502 })

  return new NextResponse(await res.arrayBuffer(), {
    headers: { 'Content-Type': res.headers.get('content-type') || 'image/webp' },
  })
}
