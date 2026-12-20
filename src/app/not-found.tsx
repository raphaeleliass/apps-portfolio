import type { Metadata } from "next";
import Link from "next/link";
import { connection } from "next/server";
import { MessagePage } from "@/components/message-page";
import { getCatalog } from "@/lib/github";

export const metadata: Metadata = {
  title: { absolute: "Página não encontrada | Raphael Elias" },
};

export default async function NotFound() {
  await connection();
  const { profile } = await getCatalog();
  return (
    <MessagePage
      title="Página não encontrada."
      text="O endereço pode ter mudado ou o projeto pode ter saído da lista."
      profile={profile}
      action={
        <Link className="button button-solid" href="/#projetos">
          Voltar aos projetos
        </Link>
      }
    />
  );
}
