export type MotifName = 'shell' | 'jellyfish' | 'coral' | 'pearl'

const paths: Record<MotifName, string> = {
  shell: 'M32 54 8 26C14 6 50 6 56 26ZM32 54 19 14M32 54V10M32 54l13-40',
  jellyfish: 'M12 30C12 2 52 2 52 30q-5-5-10 0-5-5-10 0-5-5-10 0-5-5-10 0M22 34q-7 10 0 24M32 34q7 12 0 26M42 34q-7 10 0 24',
  coral: 'M32 60V30M32 44 18 32V16M18 30 9 23M32 36l14-12V8M46 22l9-7M32 30 27 8',
  pearl: 'M54 32a22 22 0 1 1-44 0 22 22 0 0 1 44 0ZM20 28q2-10 12-12',
}

export function Motif({ name, className }: { name: MotifName; className?: string }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="1.5"
      strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
      <path d={paths[name]} />
    </svg>
  )
}
