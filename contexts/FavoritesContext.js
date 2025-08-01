import React, { createContext, useState } from 'react';

export const FavoritesContext = createContext();

export function FavoritesProvider({ children }) {
    const [favorites, setFavorites] = useState([]);

    function toggleFavorite(pokemon) {
        setFavorites((prev) => {
            if (prev.find((p) => p.name === pokemon.name)) {
                return prev.filter((p) => p.name !== pokemon.name);
            } else {
                return [...prev, pokemon];
            }
        });
    }

    function isFavorite(pokemon) {
        return favorites.some((p) => p.name === pokemon.name);
    }

    return (
        <FavoritesContext.Provider value={{ favorites, toggleFavorite, isFavorite }}>
            {children}
        </FavoritesContext.Provider>
    );
}
