// src/pages/ChangePass.tsx
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { User } from 'lucide-react';

export default function ResetPassword() {
  const [email, setEmail] = useState('');
  const [enviado, setEnviado] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    // Aqui você chama a API para disparar e-mail de recuperação
    setEnviado(true);
  }

  return (
    <div className="flex items-center justify-center min-h-screen bg-slate-800">
      <div className="w-full max-w-sm rounded-lg p-6">
        <div className="flex justify-center">
          <img
            src="https://devellop.com.br/static/logo.png"
            alt="Devellop Logo"
            className="h-16 object-contain"
          />
        </div>

        <div className="bg-white rounded-lg shadow-lg w-full max-w-sm p-6">
          {enviado ? (
            <div className="text-center text-gray-700">
              Um link de redefinição de senha foi enviado para <strong>{email}</strong>.
              <div className="mt-4">
                <Link to="/login" className="text-blue-600 hover:underline">
                  Voltar ao login
                </Link>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <h2 className="text-center text-2xl font-bold text-gray-800">
                Recuperar senha
              </h2>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <User className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Seu e-mail"
                  className="w-full pl-10 pr-3 py-2 border-b border-gray-300 focus:border-blue-500 focus:outline-none text-gray-700 placeholder-gray-400"
                  required
                />
              </div>
              <div className="flex items-center justify-between mt-1">
                <Link to="/login" className="text-sm text-gray-600 hover:underline">
                  Voltar ao login
                </Link>
                <button
                  type="submit"
                  className="px-4 py-2 bg-emerald-500 hover:bg-emerald-700 text-white text-sm font-semibold rounded transition-colors"
                >
                  Enviar link
                </button>

              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}