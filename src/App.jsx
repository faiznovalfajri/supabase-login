import React, { use, useEffect, useState } from 'react'
import { supabase } from './lib/supabaseClient';

const App = () => {

  // untuk memasukkan nilai
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // menyimpan user dengan default null
  const [user, setUser] = useState(null);
  // menyimpan pesan kesalahan jika ada
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);


  // untuk tombol sign up
  const handleSignUp = async () => {
    setError("");
    setLoading(true);

    // mengirimkan permintaan pendaftaran ke supabase dengan informasi email dan password
    const { data, error } = await supabase.auth.signUp({ email, password });
    setLoading(false);

    // jika ada error maka akan menampilkan pesan
    if (error) return setError(error.message);

    // jika berhasil akan menjadi pengguna data, jika pendaftaran gagal akan status null
    setUser(data.user ?? null)
  }

  // untuk tombol login
  const handleLogin = async () => {
    setError("");
    setLoading(true);

    // mengirimkan permintaan pendaftaran ke supabase dengan informasi email dan password
    const { data, error } = await supabase.auth.signInWithPassword({ email, password });
    setLoading(false);

    // jika ada error maka akan menampilkan pesan
    if (error) return setError(error.message);

    // jika berhasil akan menjadi pengguna data, jika pendaftaran gagal akan status null
    setUser(data.user ?? null)
  }

  // untuk tombol logout
  const handleLogOut = async () => {
    setError("");
    setLoading(true);

    // mengirimkan permintaan pendaftaran ke supabase dengan informasi email dan password
    const { data, error } = await supabase.auth.signOut({ email, password });
    setLoading(false);

    // jika ada error maka akan menampilkan pesan
    if (error) return setError(error.message);

    // jika berhasil akan menjadi pengguna data, jika pendaftaran gagal akan status null
    setUser(data.user ?? null)
  }


  // mempertahankan sesi, bereaksi terhadap perubahan.
  useEffect(() => {
    const init = async () => {

      // mengambil sesi saat ini
      const { data: { session } } = await supabase.auth.getSession();

      // jika user sudah login, setUser akan update menjadi user data, jika tidak ada akan menjadi null
      setUser(session?.user ?? null);
    };
    init();

    // Pantau perubahan status autentikasi (login, logout, refresh)
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      // Perbarui status pengguna setiap kali otentikasi berubah.
      setUser(session?.user ?? null);
    });
    // Cleanup: unsubscribe ketika komponen di lepas
    return () => subscription.unsubscribe();
  }, [])

  return (
    <div className='w-screen h-screen flex justify-center items-center bg-[#f5f6fa]'>
      {!user ? (
        <div className='w-[300px] h-auto bg-white p-8 rounded-xl shadow-md text-center space-y-3'>
          <h2 className='mb-6 text-[#333] font-bold text-2xl'>React Superbase Login</h2>
          {error && <p className='text-red-600'>{error}</p>}
          {loading ? "Mohon Tunggu..." : ""}
          <input
            className='w-full p-[0.8rem] my-2 border border-[#ddd] rounded-lg text-base focus:outline-none'
            type="email"
            placeholder='Email'
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            className='w-full p-[0.8rem] my-2 border border-[#ddd] rounded-lg text-base focus:outline-none'
            type="password"
            placeholder='Password'
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <div className='flex justify-between mt-4'>
            <button
              className='flex-1 mx-1 p-[0.8rem] rounded-lg text-base cursor-pointer transition-colors duration-200 bg-[#4a90e2] text-white hover:bg-[#357abd] disabled:cursor-not-allowed'
              onClick={handleLogin}
              disabled={loading || !email || !password}
            >Login
            </button>

            <button
              className='flex-1 mx-1 p-[0.8rem] rounded-lg text-base cursor-pointer transition-colors duration-200 bg-[#2ecc71] text-white hover:bg-[#27ae60] disabled:cursor-not-allowed'
              onClick={handleSignUp}
              disabled={loading || !email || !password}>
              Sign Up</button>
          </div>
        </div>
      ) : (
        <div className='w-[300px] h-auto bg-white p-8 rounded-xl shadow-md text-center space-y-3'>
          <h2>Selamat Datang, {user.email}</h2>
          <button
            className='flex-1 mx-1 p-[0.8rem] rounded-lg text-base cursor-pointer transition-colors duration-200 bg-[#ec2139] text-white hover:bg-[#b40009] disabled:cursor-not-allowed'
            onClick={handleLogOut}
            disabled={loading}>
            {loading ? "Mohon Tunggu..." : "Log out"}
          </button>
        </div>
      )}

    </div>
  )
}

export default App