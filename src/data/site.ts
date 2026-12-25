// All editable content lives here. Publish real details only with permission.
export type Student = { name: string; batch: string; roll?: string; photo?: string }
export type Faculty = { name: string; role: string; photo?: string }
export type Batch = { name: string; note: string }
export type Item = { time: string; title: string; detail?: string }
export type Photo = { src: string; alt: string; caption?: string }

// Example: { name: 'Full name', batch: '1st year', roll: 'optional', photo: '/students/file.webp' }
export const students: Student[] = []
export const faculty: Faculty[] = []
export const batches: Batch[] = []
// Example: { time: '10:00 AM', title: 'Item title', detail: 'optional' }
export const schedule: Item[] = []
export const performances: Item[] = []
export const notices: string[] = []
// Put image files in public/memories/ and use paths like '/memories/file.webp'
export const photos: Photo[] = []
export const event = { date: '', venue: '' }
