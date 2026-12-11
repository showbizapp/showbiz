import { LoginForm } from "@/components/auth/login-form"

export default function LoginPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-muted p-4">
      <div className="w-full max-w-md space-y-8">
        <div className="text-center space-y-2">
          <h1 className="text-3xl font-bold">Bem-vindo de volta</h1>
          <p className="text-muted-foreground">
            Entre com a sua conta para aceder ao ShowBiz
          </p>
        </div>
        <LoginForm />
        <div className="text-center text-sm">
          Ainda não tem conta?{" "}
          <a href="/registo" className="underline-offset-4 hover:underline">
            Registe-se
          </a>
        </div>
      </div>
    </div>
  )
}