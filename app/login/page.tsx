import { loginAction } from "./login-action";

export default function LoginPage() {
  return (
    <form action={loginAction} className="max-w-sm mx-auto space-y-4 p-6 border rounded-xl">
      <h1 className="text-xl font-bold">ورود</h1>
      <p className="text-sm text-gray-600">برای دیدن Dashboard روی دکمهٔ زیر کلیک کن.</p>
      <button className="px-4 py-2 rounded-lg bg-gray-900 text-white">Login (set cookie)</button>
    </form>
  );
}
