import { useAuth } from "@/commons/auth";
import { Button, InputField } from "@/commons/components";
import React from "react";
import { Controller, useForm } from "react-hook-form";
import { Link, Navigate, useNavigate, useLocation } from "react-router";

const RegisterPage = () => {
  const { isAuthenticated, registerPassword } = useAuth();
  const { control, handleSubmit } = useForm({
    defaultValues: {
      name: "",
      email: "",
      password: "",
    },
  });
  const { state } = useLocation();
  const navigate = useNavigate();

  const registerWithPassword = async (data) => {
    const isRegisterSuccess = await registerPassword(data);
    if (isRegisterSuccess) {
      navigate(state || "/");
    }
  };

  if (isAuthenticated) {
    return <Navigate to="/" />;
  }

  return (
    <div className="min-h-full grid place-items-center py-16 px-6">
      <div className="prose w-full max-w-md">
        <h1 className="mb-2 text-white drop-shadow-[0_2px_8px_rgba(0,0,0,0.75)]">
          Daftar
        </h1>
        <div className="card flex-shrink-0 w-full border border-white/70 bg-white/95 shadow-2xl backdrop-blur">
          <form
            onSubmit={handleSubmit(registerWithPassword)}
            className="card-body not-prose"
          >
            <Controller
              name="name"
              control={control}
              render={({ field }) => (
                <InputField
                  label="Nama Lengkap"
                  placeholder="Masukkan nama lengkap Anda"
                  {...field}
                />
              )}
            />
            <Controller
              name="email"
              control={control}
              render={({ field }) => (
                <InputField
                  type="email"
                  label="Email"
                  placeholder="Masukkan email"
                  {...field}
                />
              )}
            />
            <Controller
              name="password"
              control={control}
              render={({ field }) => (
                <InputField
                  type="password"
                  label="Password"
                  placeholder="Masukkan password"
                  {...field}
                />
              )}
            />
            <Button type="submit" variant="primary" className="form-control">
              Daftar
            </Button>
            <div className="text-center text-sm text-neutral/70 mt-1">
              Sudah punya akun?{" "}
              <Link to="/login" className="btn-link normal-case">
                Log in
              </Link>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;
