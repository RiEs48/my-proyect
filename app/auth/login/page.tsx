import Form from "@/components/login/Form";
import LoginForm from "@/components/login/LoginForm";
import RegisterForm from "@/components/login/RegisterForm";

export default function page() {
  return (
    <main className="container max-w[120rem] mx-auto ">
      <div className="content-center mt-10">
        {}
        <h2 className="font-extrabold text-3xl text-center text-blue-700">
          Iniciar Sesion
        </h2>
        <p className="text-2xl text-center text-black font-bold">
          Inicia Sesion en Nombre De Empresa
        </p>
        <LoginForm />
      </div>
    </main>
  );
}
