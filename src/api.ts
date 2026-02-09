import type { Pokemon, PokemonListItem, PokemonListResponse } from './types'

const BASE_URL = 'https://pokeapi.co/api/v2'
const PAGE_SIZE = 20

export async function fetchPokemonPage(pageParam: number): Promise<{
  pokemon: Pokemon[]
  nextOffset: number | null
}> {
  const res = await fetch(`${BASE_URL}/pokemon?offset=${pageParam}&limit=${PAGE_SIZE}`)
  const data: PokemonListResponse = await res.json()

  const pokemonDetails = await Promise.all(
    data.results.map(async (item) => {
      const detailRes = await fetch(item.url)
      return detailRes.json() as Promise<Pokemon>
    })
  )

  return {
    pokemon: pokemonDetails,
    nextOffset: data.next ? pageParam + PAGE_SIZE : null,
  }
}

let allPokemonNames: PokemonListItem[] | null = null

async function getAllPokemonNames(): Promise<PokemonListItem[]> {
  if (allPokemonNames) return allPokemonNames
  const res = await fetch(`${BASE_URL}/pokemon?limit=1302`)
  const data: PokemonListResponse = await res.json()
  allPokemonNames = data.results
  return allPokemonNames
}

export async function searchPokemon(query: string): Promise<Pokemon[]> {
  const term = query.toLowerCase().trim()
  if (!term) return []

  const allNames = await getAllPokemonNames()
  const matches = allNames.filter((p) => p.name.includes(term)).slice(0, 20)

  const results = await Promise.all(
    matches.map(async (item) => {
      const res = await fetch(item.url)
      return res.json() as Promise<Pokemon>
    })
  )

  return results
}
