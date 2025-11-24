export default function Form() {
  return (
    <>
      <div className="space-y-5">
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
      <div className="space-y-5 mt-5">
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
    </>
  );
}
