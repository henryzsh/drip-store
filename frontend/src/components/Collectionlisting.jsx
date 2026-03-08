import { collectionsData } from '../data/homeData'
import CollectionCard from './CollectionCard'

function CollectionListing ({ data = [] }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
      {data.map((collection, i) => (
        <div
          key={i}
          className="transition-transform duration-300 hover:-translate-y-2 hover:scale-105"
        >
          <CollectionCard {...collection} />
        </div>
      ))}
    </div>
  )
}

export default CollectionListing