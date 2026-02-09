export interface PokemonListResponse {
  count: number
  next: string | null
  previous: string | null
  results: PokemonListItem[]
}

export interface PokemonListItem {
  name: string
  url: string
}

export interface Pokemon {
  id: number
  name: string
  sprites: {
    other: {
      'official-artwork': {
        front_default: string
      }
    }
  }
  types: PokemonType[]
  height: number
  weight: number
}

export interface PokemonType {
  slot: number
  type: {
    name: string
    url: string
  }
}
