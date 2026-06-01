import { useEffect, useState } from 'react'
import { api, ApiError, type ApiUser } from '../lib/api'

const emptyForm = () => ({
  name: '',
  email: '',
  password: '',
  is_admin: false,
})

export default function AdminUsersPanel() {
  const [list, setList] = useState<ApiUser[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [form, setForm] = useState(emptyForm())
  const [saving, setSaving] = useState(false)

  const load = () => {
    setLoading(true)
    api
      .adminListUsers()
      .then(({ data }) => setList(data))
      .catch((err) =>
        setError(err instanceof ApiError ? err.message : 'Gagal memuat pengguna')
      )
      .finally(() => setLoading(false))
  }

  useEffect(() => {
    load()
  }, [])

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault()
    setSaving(true)
    setError(null)
    try {
      await api.adminCreateUser(form)
      setForm(emptyForm())
      load()
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Gagal menambah pengguna')
    } finally {
      setSaving(false)
    }
  }

  const handleDelete = async (id: number) => {
    if (!confirm('Hapus pengguna ini?')) return
    try {
      await api.adminDeleteUser(id)
      load()
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Gagal menghapus')
    }
  }

  const inputClass =
    'w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-900 text-gray-900 dark:text-white text-sm'

  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-1">
        Kelola Pengguna
      </h2>
      <p className="text-gray-600 dark:text-gray-400 text-sm mb-6">
        Tambah akun pengguna atau administrator baru
      </p>

      {error && (
        <div className="mb-4 p-3 bg-red-50 dark:bg-red-900/30 text-red-700 rounded-lg text-sm">
          {error}
        </div>
      )}

      <div className="grid lg:grid-cols-2 gap-8">
        <form
          onSubmit={handleCreate}
          className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow border dark:border-gray-700 space-y-4"
        >
          <h3 className="font-semibold dark:text-white">Tambah Pengguna Baru</h3>
          <div>
            <label className="block text-sm font-medium dark:text-gray-200 mb-1">Nama</label>
            <input
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className={inputClass}
            />
          </div>
          <div>
            <label className="block text-sm font-medium dark:text-gray-200 mb-1">Email</label>
            <input
              required
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className={inputClass}
            />
          </div>
          <div>
            <label className="block text-sm font-medium dark:text-gray-200 mb-1">
              Password
            </label>
            <input
              required
              type="password"
              minLength={6}
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              className={inputClass}
            />
          </div>
          <label className="flex items-center gap-2 text-sm dark:text-gray-300">
            <input
              type="checkbox"
              checked={form.is_admin}
              onChange={(e) => setForm({ ...form, is_admin: e.target.checked })}
            />
            Jadikan administrator
          </label>
          <button
            type="submit"
            disabled={saving}
            className="w-full py-2.5 bg-[#2d5f3f] text-white rounded-lg font-medium disabled:opacity-50"
          >
            {saving ? 'Menyimpan...' : 'Simpan Pengguna'}
          </button>
        </form>

        <div className="bg-white dark:bg-gray-800 rounded-xl shadow border dark:border-gray-700 overflow-hidden">
          <div className="p-4 border-b dark:border-gray-700">
            <h3 className="font-semibold dark:text-white">Daftar Pengguna</h3>
          </div>
          {loading ? (
            <p className="p-6 text-gray-500">Memuat...</p>
          ) : (
            <ul className="divide-y dark:divide-gray-700 max-h-[480px] overflow-y-auto">
              {list.map((u) => (
                <li
                  key={u.id}
                  className="p-4 flex justify-between items-start gap-2"
                >
                  <div>
                    <p className="font-medium dark:text-white">{u.name}</p>
                    <p className="text-xs text-gray-500">{u.email}</p>
                    {u.is_admin && (
                      <span className="text-xs bg-[#2d5f3f] text-white px-2 py-0.5 rounded mt-1 inline-block">
                        Admin
                      </span>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() => handleDelete(u.id)}
                    className="text-xs text-red-600 shrink-0"
                  >
                    Hapus
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  )
}
