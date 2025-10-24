"use client";

import React from "react";
import { ClerkProvider, SignInButton, SignUpButton, SignedIn, SignedOut, UserButton } from "@clerk/nextjs";

export default function ClientRoot({ children }) {
  return (
    <ClerkProvider>
      {/* Header con componentes preconstruidos de Clerk */}
      <header className="flex justify-end items-center p-4 gap-4 h-16">
        <SignedOut>
          <SignInButton redirectUrl="/dashboard">
            <button className="px-4 py-2 rounded bg-gray-100">Iniciar sesión</button>
          </SignInButton>
          <SignUpButton redirectUrl="/dashboard">
            <button className="bg-[#6c47ff] text-white rounded-full font-medium text-sm sm:text-base h-10 sm:h-12 px-4 sm:px-5 cursor-pointer">
              Crear cuenta
            </button>
          </SignUpButton>
        </SignedOut>
        <SignedIn>
          <UserButton />
        </SignedIn>
      </header>

      {children}
    </ClerkProvider>
  );
}
