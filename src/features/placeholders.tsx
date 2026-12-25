import { EmptyState } from '../components/ui/EmptyState'
import { PageHeader } from '../components/ui/PageHeader'

export const Home = () => (
  <>
    <PageHeader title="A New Wave Begins" intro="The Department of Zoology welcomes its freshers." />
    <EmptyState motif="jellyfish" title="The tide is coming in" message="Freshers details will appear here once they are confirmed." />
  </>
)

export const Archive = () => (
  <>
    <PageHeader title="The Pearl Archive" intro="A specimen catalogue of the people in our department." />
    <EmptyState motif="pearl" title="No entries catalogued yet" message="Student entries will appear once the list is added with permission." />
  </>
)

export const Deep = () => (
  <>
    <PageHeader title="The Deep" intro="Our department, faculty and batches." />
    <EmptyState motif="coral" title="Faculty details to come" message="Names and designations will be added after they are confirmed." />
  </>
)

export const Vault = () => (
  <>
    <PageHeader title="Treasure Vault" intro="Photographs from the department." />
    <EmptyState motif="shell" title="No photographs yet" message="Memories will surface here after the first uploads." />
  </>
)

export const Current = () => (
  <>
    <PageHeader title="The Current" intro="Schedule, performances and notices." />
    <EmptyState motif="jellyfish" title="Nothing announced yet" message="Check back closer to the Freshers event." />
  </>
)

export const NotFound = () => (
  <>
    <PageHeader title="Uncharted water" intro="There is no page at this address." />
    <EmptyState motif="shell" title="Nothing here" message="Use the menu or the SEASHELL.EXE name to get back." />
  </>
)
