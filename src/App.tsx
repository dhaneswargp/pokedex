import { useCallback, useEffect, useRef, useState } from 'react'
import { useInfiniteQuery, useQuery } from '@tanstack/react-query'
import { fetchPokemonPage, searchPokemon } from './api'
import { PokemonCard } from './PokemonCard'

function useDebounce(value: string, delay: number) {
  const [debounced, setDebounced] = useState(value)
  useEffect(() => {
    const id = setTimeout(() => setDebounced(value), delay)
    return () => clearTimeout(id)
  }, [value, delay])
  return debounced
}

function App() {
  const [search, setSearch] = useState('')
  const debouncedSearch = useDebounce(search, 400)
  const observerRef = useRef<IntersectionObserver | null>(null)

  const {
    data,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isLoading,
    isError,
  } = useInfiniteQuery({
    queryKey: ['pokemon'],
    queryFn: ({ pageParam }) => fetchPokemonPage(pageParam),
    initialPageParam: 0,
    getNextPageParam: (lastPage) => lastPage.nextOffset,
  })

  const {
    data: searchResults,
    isLoading: isSearching,
    isError: isSearchError,
  } = useQuery({
    queryKey: ['pokemon-search', debouncedSearch],
    queryFn: () => searchPokemon(debouncedSearch),
    enabled: debouncedSearch.length > 0,
  })

  const lastCardRef = useCallback(
    (node: HTMLDivElement | null) => {
      if (isFetchingNextPage) return
      if (observerRef.current) observerRef.current.disconnect()

      observerRef.current = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting && hasNextPage) {
          fetchNextPage()
        }
      })

      if (node) observerRef.current.observe(node)
    },
    [isFetchingNextPage, hasNextPage, fetchNextPage],
  )

  const isSearchMode = debouncedSearch.length > 0
  const allPokemon = data?.pages.flatMap((page) => page.pokemon) ?? []

  return (
    <div className="min-h-screen bg-gray-100">
      <header className="sticky top-0 z-10 bg-red-600 shadow-lg">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <h1 className="text-3xl font-bold text-white text-center mb-4">
            Pokedex
          </h1>
          <div className="relative max-w-md mx-auto">
            <input
              type="text"
              placeholder="Search Pokemon by name..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full px-4 py-2 pl-10 rounded-full bg-white/90 text-gray-800 placeholder-gray-400 outline-none focus:ring-2 focus:ring-yellow-400"
            />
            <svg
              className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-8">
        {isSearchMode ? (
          <div>
            {isSearching && (
              <p className="text-center text-gray-500 text-lg">Searching...</p>
            )}
            {isSearchError && (
              <p className="text-center text-red-500 text-lg">
                Error searching Pokemon.
              </p>
            )}
            {!isSearching && searchResults && searchResults.length > 0 && (
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
                {searchResults.map((pokemon) => (
                  <PokemonCard key={pokemon.id} pokemon={pokemon} />
                ))}
              </div>
            )}
            {!isSearching && searchResults && searchResults.length === 0 && !isSearchError && (
              <p className="text-center text-gray-500 text-lg">
                No Pokemon found for "{debouncedSearch}"
              </p>
            )}
          </div>
        ) : (
          <>
            {isLoading && (
              <p className="text-center text-gray-500 text-lg">
                Loading Pokemon...
              </p>
            )}
            {isError && (
              <p className="text-center text-red-500 text-lg">
                Error loading Pokemon.
              </p>
            )}
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
              {allPokemon.map((pokemon, i) => (
                <div
                  key={pokemon.id}
                  ref={i === allPokemon.length - 1 ? lastCardRef : undefined}
                >
                  <PokemonCard pokemon={pokemon} />
                </div>
              ))}
            </div>
            {isFetchingNextPage && (
              <p className="text-center text-gray-500 mt-6 text-lg">
                Loading more...
              </p>
            )}
          </>
        )}
      </main>
    </div>
  )
}

export default App
