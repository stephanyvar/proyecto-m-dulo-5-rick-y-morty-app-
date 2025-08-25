function CharacterCard({ character }) {
    return (
    <div className="bg-white shadow-md rounded p-4 flex flex-col items-center">
        <img src={character.image} alt={character.name} className="w-24 h-24 rounded-full mb-2" />
        <h2 className="font-bold text-lg">{character.name}</h2>
        <p className="text-gray-500">{character.species}</p>
    </div>
    )
}

export default CharacterCard