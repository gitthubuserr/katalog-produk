export function validateNote({ name, text }) {
  const errors = {}
  if (!name.trim()) errors.name = 'Nama wajib diisi.'
  else if (name.trim().length < 3) errors.name = 'Nama minimal 3 karakter.'
  if (!text.trim()) errors.text = 'Catatan wajib diisi.'
  else if (text.trim().length < 10) errors.text = 'Catatan minimal 10 karakter.'
  return errors
}