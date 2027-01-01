import { SearchBar } from '../property/SearchBar'
import { Container } from '../ui/Container'

export function SearchSection(props) {
  return (
    <section className="bg-surface pb-14 lg:pb-20" aria-label="Property search">
      <Container>
        <SearchBar {...props} />
      </Container>
    </section>
  )
}
