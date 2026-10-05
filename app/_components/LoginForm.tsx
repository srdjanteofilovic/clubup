function LoginForm() {
  return (
    <div className="space-y-5">
      <div>
        <label
          htmlFor="email"
          className="mb-2 block text-sm font-medium text-gray-800"
        >
          Email adresa
        </label>

        <input
          id="email"
          name="email"
          type="email"
          placeholder="marko@email.com"
          className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3.5 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 hover:border-gray-400 focus:border-primary-500 focus:ring-4 focus:ring-primary-500/10 lg:text-base"
        />
      </div>

      <div>
        <label
          htmlFor="password"
          className="mb-2 block text-sm font-medium text-gray-800"
        >
          Lozinka
        </label>

        <input
          id="password"
          name="password"
          type="password"
          placeholder="Unesite lozinku"
          className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3.5 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 hover:border-gray-400 focus:border-primary-500 focus:ring-4 focus:ring-primary-500/10 lg:text-base"
        />

        <p className="mt-2 text-xs text-gray-500">
          Lozinka treba da sadrži najmanje 8 karaktera.
        </p>
      </div>

      <div className="pt-2">
        <button
          type="button"
          className="w-full cursor-pointer rounded-xl bg-primary-600 px-4 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-primary-700 focus:outline-none focus:ring-4 focus:ring-primary-500/20 lg:text-base"
        >
          Nastavi
          <span className="ml-2">→</span>
        </button>
      </div>
    </div>
  );
}

export default LoginForm;
