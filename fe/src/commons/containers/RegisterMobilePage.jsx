import { useAuth } from "@/commons/auth";
import { Button, InputField } from "@/commons/components";
import React from "react";
import { Controller, useForm } from "react-hook-form";
import { Link, Navigate, useNavigate, useLocation } from "react-router";
import useAppearanceStore from "@/commons/appearance/store";
import { MdArrowBack } from "react-icons/md";

const RegisterMobilePage = () => {
  const { isAuthenticated, registerPassword } = useAuth();
  const { control, handleSubmit } = useForm({
    defaultValues: {
      name: "",
      email: "",
      password: "",
    },
  });
  const navigate = useNavigate();
  const { colorTheme } = useAppearanceStore();

  const location = useLocation();
  const params = new URLSearchParams(location.search);
  const homeUrl = params.get("homeUrl");

  const registerWithPassword = async (data) => {
    const isRegisterSuccess = await registerPassword(data);
    if (isRegisterSuccess) {
      navigate(homeUrl || "/");
    }
  };

  if (isAuthenticated) {
    return <Navigate to={homeUrl} />;
  }

  return (
    <div data-theme={colorTheme} className="prose mx-auto min-h-full max-w-md p-4">
      <h3 className="m-0 flex items-center rounded-t-lg bg-primary p-5 text-white">
        <Link to={homeUrl} className="no-underline">
          <MdArrowBack className="mr-4" color="white" />
        </Link>
        Register
      </h3>
      <form
        onSubmit={handleSubmit(registerWithPassword)}
        className="card-body not-prose rounded-b-lg border border-white/70 bg-white/95 shadow-2xl backdrop-blur"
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
          <Link
            to={`/mobile/login?homeUrl=${homeUrl}`}
            className="btn-link normal-case"
            replace
          >
            Log in
          </Link>
        </div>
      </form>
    </div>
  );
};

export default RegisterMobilePage;
