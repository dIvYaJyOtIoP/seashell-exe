import { Motif, type MotifName } from '../ocean/Motif'

type Props = { motif: MotifName; title: string; message: string }

export function EmptyState({ motif, title, message }: Props) {
  return (
    <section className="specimen mt-8 flex flex-col items-center px-6 py-12 text-center">
      <Motif name={motif} className="size-20 text-shell" />
      <h2 className="mt-5 text-2xl">{title}</h2>
      <p className="mt-2 max-w-sm text-pearl/75">{message}</p>
    </section>
  )
}
