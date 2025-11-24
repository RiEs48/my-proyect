import Link from "next/link";

export default function ForgotForm() {
  return (
    <div className="bg-white mt-10 px-5 py-10 rounded-md shadow-md max-w-3xl mx-auto">
      <form action="" className="space-y-5">
        {" "}
        <div className="">
          <label htmlFor="" className="">
            Email
          </label>
          <input
            className="w-full p-3"
            type="email"
            placeholder="Tu Correo aqui "
            id="email"
            name="email"
          />
        </div>
        <input
          type="submit"
          value="Recuperar Contraseña"
          className="bg-blue-700 w-full border rounded-lg p-3 font-bold text-white"
        />
        <div className="flex justify-between mt-2 text-sm">
          <Link href="/login">Ya tienes Cuenta? Iniciar Sesion</Link>
          <Link href="/olvide">Olvidaste Tu password</Link>
        </div>
      </form>
    </div>
  );
}
