import TrPage from '../blog'

// Force EN locale for this page
export default function EnPage(props) {
  return <TrPage {...props} __forceLocale="en" />
}

export async function getStaticProps() {
  const { blogListesi } = await import('../../lib/blog-liste')
  return { props: { yazilar: blogListesi('en') } }
}
