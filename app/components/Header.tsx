import { useEffect, useRef, useState } from 'react';
import { Icon } from '@/app/components/Icon';

function SearchMenu({
    searchChange,
    generos,
    genreFilters,
    setGenreFilters,
}: {
    searchChange: (value: string) => void;
    generos: { id: string; name: string; color: string }[];
    genreFilters: string[];
    setGenreFilters: (ids: string[]) => void;
}) {
    const [filterOpen, setFilterOpen] = useState(false);
    const filterRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!filterOpen) return;

        function handlePointerDown(event: PointerEvent) {
            if (!filterRef.current?.contains(event.target as Node)) {
                setFilterOpen(false);
            }
        }

        function handleKeyDown(event: KeyboardEvent) {
            if (event.key === 'Escape') setFilterOpen(false);
        }

        document.addEventListener('pointerdown', handlePointerDown);
        document.addEventListener('keydown', handleKeyDown);
        return () => {
            document.removeEventListener('pointerdown', handlePointerDown);
            document.removeEventListener('keydown', handleKeyDown);
        };
    }, [filterOpen]);

    function toggleGenreFilter(id: string) {
        setGenreFilters(
            genreFilters.includes(id)
                ? genreFilters.filter((selectedId) => selectedId != id)
                : [...genreFilters, id],
        );
    }

    return (
        <div className="flex gap-3 items-center h-full">
            <div className="flex bg-bg-card p-2 rounded-lg gap-1 h-10/12 focus-within:bg-bg-elevated border border-border-subtle">
                <Icon
                    x={40}
                    y={40}
                    src="/magnifying-glass-solid-full.svg"
                    alt="Criar cifra"
                ></Icon>
                <input
                    onChange={(e) => searchChange(e.target.value)}
                    type="text"
                    placeholder="pesquisar..."
                    className="w-full focus:outline-0 text-text-main"
                />
            </div>
            <div className="relative" ref={filterRef}>
                <button
                    onClick={() => setFilterOpen((open) => !open)}
                    className="active:bg-bg-elevated p-1 rounded-lg"
                    title="Filtrar por gênero"
                    aria-label="Filtrar por gênero"
                    aria-expanded={filterOpen}
                >
                <Icon
                    x={40}
                    y={40}
                    src="/sliders-solid-full.svg"
                    alt="Filtrar"
                />
                </button>
                {filterOpen && (
                    <div
                        role="group"
                        aria-label="Filtrar por gênero"
                        className="absolute right-0 top-full z-[60] mt-1 flex max-h-60 min-w-48 flex-col gap-2 overflow-y-auto rounded-md border border-border-subtle bg-bg-card p-3 text-text-main shadow-md"
                    >
                        <div className="flex items-center justify-between gap-3">
                            <span className="font-semibold">Gêneros</span>
                            <button
                                type="button"
                                onClick={() => setGenreFilters([])}
                                className="text-sm text-text-subtle"
                            >
                                Limpar
                            </button>
                        </div>
                        {generos.length === 0 && (
                            <span className="text-sm text-text-subtle">Nenhum gênero criado</span>
                        )}
                        {generos.map((genero) => (
                            <label key={genero.id} className="flex cursor-pointer items-center gap-2">
                                <input
                                    type="checkbox"
                                    checked={genreFilters.includes(genero.id)}
                                    onChange={() => toggleGenreFilter(genero.id)}
                                    className="h-4 w-4 appearance-none rounded border border-border-subtle bg-bg-card checked:border-main checked:bg-main"
                                />
                                <span
                                    className="h-3 w-3 shrink-0 rounded-full"
                                    style={{ backgroundColor: genero.color }}
                                />
                                <span className="truncate">{genero.name}</span>
                            </label>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}

export function Header({
    openForm,
    searchChange,
    generos,
    genreFilters,
    setGenreFilters,
}: {
    openForm: () => void;
    searchChange: (value: string) => void;
    generos: { id: string; name: string; color: string }[];
    genreFilters: string[];
    setGenreFilters: (ids: string[]) => void;
}) {
    return (
        <header className="fixed top-0 left-0 right-0 z-50 mx-1 flex gap-6 justify-center rounded-lg h-14 items-center bg-bg-card p-1 shadow-md">
            <div
                className=" flex rounded-full bg-main-active h-fit align-middle
                transition-transform duration-300 ease-in-out hover:scale-110 active:scale-110
                not-dark:bg-main
                "
            >
                <button className="p-1" onClick={() => openForm()}>
                    <Icon
                        x={40}
                        y={40}
                        src="/plus-solid-full.svg"
                        alt="Criar cifra"
                        className="Branco"
                    />
                </button>
            </div>
            <SearchMenu
                searchChange={searchChange}
                generos={generos}
                genreFilters={genreFilters}
                setGenreFilters={setGenreFilters}
            />
        </header>
    );
}
