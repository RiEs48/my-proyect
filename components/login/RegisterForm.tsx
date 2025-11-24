import Link from "next/link";

export default function RegisterForm() {
  return (
    <div className="bg-white mt-10 px-5 py-10 rounded-md shadow-md max-w-3xl mx-auto">
      <form action="" className="space-y-5">
        {" "}
        <div className="">
          <label htmlFor="" className="">
            Nombre
          </label>
          <input
            className="w-full p-3"
            type="email"
            placeholder="Tu correo/email aqui"
            id="email"
            name="email"
          />
        </div>
        <div className="">
          <label htmlFor="" className="">
            Apellidos
          </label>
          <input
            className="w-full p-3"
            type="email"
            placeholder="Tu correo/email aqui"
            id="email"
            name="email"
          />
        </div>
        <div className="">
          <label htmlFor="" className="">
            Email
          </label>
          <input
            className="w-full p-3"
            type="email"
            placeholder="Tu correo/email aqui"
            id="email"
            name="email"
          />
        </div>
        <div>
          <label htmlFor="" className="">
            Contraseña
          </label>
          <input
            className="w-full p-3 "
            type="password"
            placeholder="Tu contraseña aqui"
            id="password"
            name="password"
          />
        </div>
        <div>
          <label htmlFor="" className="">
            Repetir Contraseña
          </label>
          <input
            className="w-full p-3 "
            type="password_repeat"
            placeholder="Repite Tu Contraseña"
            id="password_repeat"
            name="password_repeat"
          />
        </div>
        <input
          type="submit"
          value="Crear Cuenta"
          className="bg-blue-700 w-full border rounded-lg p-3 font-bold text-white"
        />
        <div className="flex justify-between mt-2 text-sm">
          <Link href="/login">No tienes Cuenta Obtiene Una</Link>
          <Link href="/olvide">Olvidaste Tu password</Link>
        </div>
      </form>
    </div>
  );
}
