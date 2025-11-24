import RegisterForm from "@/components/login/RegisterForm";

export default function page() {
  return (
    <main className="container max-w[120rem] mx-auto ">
      <div className="content-center mt-10">
        {}
        <h2 className="font-extrabold text-3xl text-center text-blue-700">
          Crea Tu cuenta en Dev
        </h2>
        <p className="text-2xl text-center text-black font-bold">
          Registrate En Nombre de empresa
        </p>
        <RegisterForm />
      </div>
    </main>
  );
}
