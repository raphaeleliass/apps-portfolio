"use client";

import { useEffect } from "react";
import { MessagePage } from "@/components/message-page";

export default function ErrorPage({
  error,
  retry,
}: {
  error: unknown;
  retry: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <MessagePage
      title="Algo deu errado."
      text="Não foi possível mostrar esta página. Tente novamente."
      action={
        <button className="button button-solid" type="button" onClick={retry}>
          Tentar novamente
        </button>
      }
    />
  );
}
