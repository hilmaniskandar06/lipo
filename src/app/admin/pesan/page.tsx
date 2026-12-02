import { getContactMessages } from "@/lib/data/admin-data";
import { MessageInbox } from "@/components/admin/MessageInbox";

export default async function AdminPesanPage() {
  const messages = await getContactMessages();

  return <MessageInbox messages={messages} />;
}
