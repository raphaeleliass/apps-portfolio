import { MessagePage } from "@/components/message-page";

export default function NotFound() {
  return (
    <MessagePage
      title="Página não encontrada."
      text="O endereço pode ter mudado ou o projeto pode ter saído da lista."
    />
  );
}
