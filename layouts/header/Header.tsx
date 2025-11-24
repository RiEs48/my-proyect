import Link from "next/link";

export default function Header() {
  return (
    <header
      className="min-h-64 bg-amber-200"
      style={{ backgroundImage: "url('/tu-imagen.jpg')" }}
    >
      <div className="p-3">
        <nav className="">
          <div className="flex justify-end space-x-4">
            <Link
              rel="stylesheet"
              href="/auth/register"
              className=" text-blue-500 text-lg rounded-sm font-black uppercase flex  justify-end "
            >
              Registrarse
            </Link>

            <Link
              rel="stylesheet"
              href="/auth/login"
              className=" text-blue-500 text-lg rounded-sm font-black uppercase flex justify-end  "
            >
              Iniciar Sesion
            </Link>
          </div>

          <div className="p-4 ">
            <a href="">
              <h1 className="text-4xl text-blue-500 font-black">
                {" "}
                DevWebCamp{" "}
              </h1>
            </a>
            <p className="text-red-600 text-shadow-md text-2xl mb-3">
              Enero 24-25 2026{" "}
            </p>
            <p className="text-red-600 mb-4">En Linea -Presencial </p>
            <a
              href="/auth/register"
              className="bg-amber-700 text-white p-2 rounded-sm my-3"
            >
              Comprar Entradas
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}
