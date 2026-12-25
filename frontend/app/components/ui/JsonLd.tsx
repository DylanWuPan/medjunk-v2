/** Server-rendered structured data (visible to crawlers without running JS). */
export default function JsonLd({data}: {data: object | object[]}) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{__html: JSON.stringify(data).replace(/</g, '\\u003c')}}
    />
  )
}
