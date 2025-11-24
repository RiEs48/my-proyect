import Link from "next/link";
import React from "react";

export default function Barra() {
  return (
    <div className="bg-blue-800  flex ">
      <Link href="#" className="text-center text-white text-3xl font-bold ">
        DevWeb
      </Link>
      <nav className="flex flex-4 justify-end space-x-3 ">
        <Link
          href="#"
          className=" text-3xl text-white uppercase font-bold hover:bg-white hover:text-blue-600"
        >
          Evento
        </Link>
        <Link
          href="#"
          className=" text-3xl text-white uppercase font-bold hover:bg-white hover:text-blue-600 "
        >
          paquetes
        </Link>{" "}
        <Link
          href="#"
          className=" text-3xl text-white uppercase font-bold hover:bg-white hover:text-blue-600"
        >
          Conferencias
        </Link>{" "}
        <Link
          href="#"
          className=" text-3xl text-white uppercase font-bold hover:bg-white hover:text-blue-600"
        >
          Comprar Entradas
        </Link>
      </nav>
    </div>
  );
}
