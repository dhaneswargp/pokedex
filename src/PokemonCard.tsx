import type { Pokemon } from './types'

const typeColors: Record<string, string> = {
  normal: 'bg-gray-400',
  fire: 'bg-red-500',
  water: 'bg-blue-500',
  electric: 'bg-yellow-400',
  grass: 'bg-green-500',
  ice: 'bg-cyan-300',
  fighting: 'bg-red-700',
  poison: 'bg-purple-500',
  ground: 'bg-amber-600',
  flying: 'bg-indigo-300',
  psychic: 'bg-pink-500',
  bug: 'bg-lime-500',
  rock: 'bg-yellow-700',
  ghost: 'bg-purple-700',
  dragon: 'bg-indigo-600',
  dark: 'bg-gray-700',
  steel: 'bg-gray-400',
  fairy: 'bg-pink-300',
}

export function PokemonCard({ pokemon }: { pokemon: Pokemon }) {
  const image = pokemon.sprites.other['official-artwork'].front_default

  return (
    <div className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-shadow p-4 flex flex-col items-center">
      <span className="self-end text-gray-400 text-sm font-mono">
        #{String(pokemon.id).padStart(3, '0')}
      </span>
      <img
        src={image}
        alt={pokemon.name}
        className="w-32 h-32 object-contain"
        loading="lazy"
      />
      <h2 className="mt-2 text-lg font-semibold capitalize">{pokemon.name}</h2>
      <div className="flex gap-2 mt-2">
        {pokemon.types.map((t) => (
          <span
            key={t.type.name}
            className={`${typeColors[t.type.name] ?? 'bg-gray-400'} text-white text-xs px-3 py-1 rounded-full capitalize`}
          >
            {t.type.name}
          </span>
        ))}
      </div>
      <div className="flex gap-4 mt-3 text-sm text-gray-500">
        <span>H: {pokemon.height / 10}m</span>
        <span>W: {pokemon.weight / 10}kg</span>
      </div>
    </div>
  )
}
