import { useEffect } from 'react'

export function PageHeader({ title, intro }: { title: string; intro: string }) {
  useEffect(() => {
    document.title = `${title} · SEASHELL.EXE`
  }, [title])

  return (
    <header className="register-rule pb-6">
      <h1 className="text-4xl sm:text-5xl">{title}</h1>
      <p className="mt-3 max-w-prose text-pearl/75">{intro}</p>
    </header>
  )
}
