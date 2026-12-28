import Link from "next/link";
import { Footer, Header } from "@/components/ui";
export const metadata = { title: "Página no encontrada | Learn With Prompts" };
export default function NotFound() {
  return (
    <>
      <Header />
      <main id="contenido" className="wrap min-h-[60vh] py-20">
        <p className="font-mono text-3xl font-medium text-[#a32a10]">#¡REF!</p>
        <h1 className="t-h2 mt-4">Esta página no existe.</h1>
        <p className="mt-4">Puede que el enlace haya cambiado.</p>
        <Link href="/" className="btn mt-8">Volver al inicio</Link>
      </main>
      <Footer current="" />
    </>
  );
}
