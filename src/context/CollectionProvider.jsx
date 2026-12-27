import { useCallback, useMemo } from 'react'
import { CollectionContext } from './CollectionContext.js'
import { useLocalStorage } from '../hooks/useLocalStorage.js'

// Global state: favorit dan catatan dibagikan ke seluruh aplikasi.
export function CollectionProvider({ children }) {
  const [favorites, setFavorites] = useLocalStorage('etalase:favorites', [])
  const [notes, setNotes] = useLocalStorage('etalase:notes', {})

  const toggleFavorite = useCallback(
    (id) =>
      setFavorites((list) => (list.includes(id) ? list.filter((x) => x !== id) : [...list, id])),
    [setFavorites],
  )

  const addNote = useCallback(
    (productId, note) =>
      setNotes((all) => ({
        ...all,
        [productId]: [{ ...note, id: Date.now() }, ...(all[productId] ?? [])],
      })),
    [setNotes],
  )

  const removeNote = useCallback(
    (productId, noteId) =>
      setNotes((all) => ({
        ...all,
        [productId]: (all[productId] ?? []).filter((note) => note.id !== noteId),
      })),
    [setNotes],
  )

  const value = useMemo(
    () => ({ favorites, notes, toggleFavorite, addNote, removeNote }),
    [favorites, notes, toggleFavorite, addNote, removeNote],
  )

  return <CollectionContext.Provider value={value}>{children}</CollectionContext.Provider>
}