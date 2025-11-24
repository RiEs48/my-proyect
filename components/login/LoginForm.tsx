import Link from "next/link";
import Form from "./Form";

export default function LoginForm() {
  return (
    <div className="bg-white mt-10 px-5 py-10 rounded-md shadow-md max-w-3xl mx-auto">
      <form action="">
        {" "}
        <Form />
        <input
          type="submit"
          value="Iniciar Sesion"
          className="bg-blue-700 w-full border rounded-lg p-3 font-bold text-white mt-5"
        />
        <div className="flex justify-between mt-2 text-sm">
          <Link href="/registro">No tienes Cuenta Obtiene Una</Link>
          <Link href="/olvide">Olvidaste Tu password</Link>
        </div>
      </form>
    </div>
  );
}
