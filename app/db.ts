import { Dexie, type EntityTable } from 'dexie';
import { type cifra, type genero } from '@/app/types'

export const db = new Dexie('cifraDb') as Dexie & {
    cifras: EntityTable<cifra, 'id'>;
    generos: EntityTable<genero, 'id'>;
};

db.version(1).stores({
    cifras: 'id, name, link, autor',
});

db.version(2).stores({
    cifras: 'id, name, link, autor, generoId',
    generos: 'id, name, color',
});
