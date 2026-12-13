
import { getDocuments } from "@/lib/documents";
import ChatClient from "./ChatClient";

export default async function ChatPage() {
  const { documents } = await getDocuments();

  return (
    <ChatClient
      documents={documents.map((document) => ({
        id: document.id,
        filename: document.filename,
      }))}
    />
  );
}
