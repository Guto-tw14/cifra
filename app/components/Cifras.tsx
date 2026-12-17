import { cifra, genero } from '@/app/types'
import { Icon } from '@/app/components/Icon'

function getContrastColor(hex: string) {
    const match = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    if (!match) return '#ffffff';

    const channels = match.slice(1).map((channel) => {
        const value = parseInt(channel, 16) / 255;
        return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
    });
    const luminance = 0.2126 * channels[0] + 0.7152 * channels[1] + 0.0722 * channels[2];

    return luminance > 0.179 ? '#111827' : '#ffffff';
}

export function ListCifras({
    cifras,
    search,
    options,
    generos,
}: {
    cifras: cifra[];
    search: string;
    options: (id: string) => void;
    generos: genero[];
}) {
    function markSearch(text: string, search: string) {
        if (search.trim() == '') {
            return text;
        }
        const textLower = text.toLowerCase();
        const searchLower = search.toLowerCase();

        const elements: React.ReactNode[] = [];
        let start = 0;

        while (true) {
            const index = textLower.indexOf(searchLower, start);
            if (index == -1) {
                elements.push(text.slice(start));
                break;
            }
            elements.push(text.slice(start, index));
            elements.push(
                <b key={index}>
                    {text.slice(index, index + search.length)}
                </b>,
            );
            start = index + search.length;
        }
        return elements;
    }
    return (
        <section className="flex flex-col gap-1 text-text-main rounded-md">
            {cifras.map((cifra) => {
                const genero = generos.find((item) => item.id == cifra.generoId);

                return (
                    <div
                        key={cifra.id}
                        className="flex w-full gap-1"
                    >
                        <button
                            onClick={() => {options(cifra.id)}}
                            className="rounded-lg bg-bg-card active:bg-bg-elevated p-2 min-w-14"
                        >
                            <Icon
                                x={40}
                                y={40}
                                src="/ellipsis-vertical-solid-full.svg"
                                alt="Editar"
                            ></Icon>
                        </button>
                        <a
                            href={cifra.link}
                            target="_blank"
                            className="grow min-w-0 flex flex-col justify-start rounded-md bg-bg-card p-2 active:bg-bg-elevated"
                        >
                            <div className="flex flex-wrap items-center gap-2">
                                <span className="text-xl break-words whitespace-normal">
                                    {markSearch(cifra.name, search)}
                                </span>
                                {genero && (
                                    <span
                                        className="inline-flex max-w-full rounded-full px-2 py-0.5 text-xs font-semibold break-words"
                                        style={{
                                            backgroundColor: genero.color,
                                            color: getContrastColor(genero.color),
                                        }}
                                    >
                                        {markSearch(genero.name, search)}
                                    </span>
                                )}
                            </div>
                            <span className="text-sm text-text-subtle break-words whitespace-normal">
                                {markSearch(cifra.autor, search)}
                            </span>
                        </a>
                    </div>
                );
            })}
        </section>
    );
}