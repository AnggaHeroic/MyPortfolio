import { Suspense } from 'react'
import { connection } from 'next/server'
import { supabase } from '@/lib/supabase'

async function DaftarProyek() {
  await connection() // ambil data saat halaman dibuka
  const { data, error } = await supabase.from('projects').select('*').order('id')

  if (error) return <p>Gagal memuat: {error.message}</p>

  return (
    <ul className="space-y-4">
      {data.map((proyek) => (
        <li key={proyek.id} className="rounded-lg border p-4">
          <h2 className="font-semibold">{proyek.title}</h2>
          <p>{proyek.description}</p>
        </li>
      ))}
    </ul>
  )
}

export default function HalamanProyek() {
  return (
    <main className="mx-auto max-w-2xl p-8">
      <h1 className="mb-6 text-2xl font-bold">Proyek Saya</h1>
      <Suspense fallback={<p>Memuat...</p>}>
        <DaftarProyek />
      </Suspense>
    </main>
  )
}