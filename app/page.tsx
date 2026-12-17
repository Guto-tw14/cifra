"use client";
import { useState } from "react";
import { Form } from "@/app/components/Form";
import { Header } from "@/app/components/Header";
import { ListCifras } from "@/app/components/Cifras";
import { Options } from "@/app/components/Options";
import { useCifras } from "@/app/hooks/useCifras";
import { Confirm } from "@/app/components/Confirm";
import { FormMode } from "./types";
import { useGeneros } from "@/app/hooks/useGeneros";

export default function Main() {
  const [form, setFormMode] = useState<FormMode>(null);
  const [options, setOptions] = useState(false);
  const [confirm, setConfirm] = useState(false);
  const [search, setSearch] = useState("");
  const [genreFilters, setGenreFilters] = useState<string[]>([]);
  const [selectedCifra, setSelectedCifra] = useState<string | null>(null);

  const { cifras, addCifra, deleteCifra, editCifra, refreshCifras } = useCifras();
  const { generos, addGenero, updateGenero, deleteGenero } = useGeneros();

  const filterCifras = cifras.filter((cifra) => {
    const genero = generos.find((item) => item.id == cifra.generoId);
    const searchText = search.toLowerCase();
    return (
      cifra.name.toLowerCase().includes(searchText) ||
      cifra.autor?.toLocaleLowerCase().includes(searchText) ||
      genero?.name.toLocaleLowerCase().includes(searchText)
    ) && (
      genreFilters.length === 0 ||
      (cifra.generoId !== undefined && genreFilters.includes(cifra.generoId))
    );
  });

  return (
    <main className="flex flex-col min-h-screen p-1 pt-15 gap-1 bg-bg">
      <Header
        openForm={() => setFormMode("add")}
        searchChange={setSearch}
        generos={generos}
        genreFilters={genreFilters}
        setGenreFilters={setGenreFilters}
      />

      {form && (
        <Form
          closeForm={() => setFormMode(null)}
          filledFields={form == "edit" ? cifras.find(cifra => cifra.id == selectedCifra) : undefined}
          generos={generos}
          addGenero={addGenero}
          updateGenero={updateGenero}
          deleteGenero={async (id) => {
            await deleteGenero(id);
            await refreshCifras();
          }}
          submitForm={async (values) => {
            if (form == "edit" && selectedCifra) {
              await editCifra(selectedCifra, values);
              setOptions(false)
            } else {
              await addCifra(values);
            }
            setFormMode(null);
          }}
        />
      )}
      <ListCifras
        cifras={filterCifras}
        search={search}
        generos={generos}
        options={(id) => {
          setSelectedCifra(id);
          setOptions(true);
        }}
      ></ListCifras>
      {options && selectedCifra && (
        <Options
          name={
            cifras.find((cifra) => cifra.id == selectedCifra)?.name || "Cifra"
          }
          closeOptions={() => setOptions(false)}
          deleteCifra={() => {
            setConfirm(true);
          }}
          editCifra={() => {
            setFormMode('edit')
          }}
        ></Options>
      )}
      {confirm && selectedCifra && (
        <Confirm
          confirm={() => {
            deleteCifra(selectedCifra);
            setSelectedCifra(null);
            setConfirm(false);
          }}
          cancel={() => {
            setConfirm(false);
          }}
          text="Você tem certeza?"
        ></Confirm>
      )}
    </main>
  );
}
