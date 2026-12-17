import { useEffect, useState } from 'react';
import { db } from '@/app/db';
import { type genero } from '@/app/types';

export function useGeneros() {
    const [generos, setGeneros] = useState<genero[]>([]);

    useEffect(() => {
        db.generos.toArray().then(setGeneros);
    }, []);

    async function addGenero(name: string, color: string) {
        const genero: genero = {
            id: crypto.randomUUID(),
            name: name.trim(),
            color,
        };
        await db.generos.add(genero);
        setGeneros((old) => [...old, genero]);
        return genero;
    }

    async function updateGenero(id: string, name: string, color: string) {
        await db.generos.update(id, { name: name.trim(), color });
        setGeneros((old) =>
            old.map((genero) => genero.id == id ? { ...genero, name: name.trim(), color } : genero),
        );
    }

    async function deleteGenero(id: string) {
        await db.transaction('rw', db.generos, db.cifras, async () => {
            await db.generos.delete(id);
            await db.cifras.where('generoId').equals(id).modify({ generoId: undefined });
        });
        setGeneros((old) => old.filter((genero) => genero.id != id));
    }

    return { generos, addGenero, updateGenero, deleteGenero };
}
