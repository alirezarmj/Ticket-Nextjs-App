import { redirect } from "next/navigation";
import NewTicketForm from "./ticket-form";
import { getCurrentUser } from "@/lib/current-user";

const NewTicketPage = async () => {
  const user = await getCurrentUser();

  if (!user) {
    redirect("/login");
  }

  return (
    <div className=" bg-blue-50 flex items-center justify-center px-4 py-32">
      <NewTicketForm />
    </div>
  );
};

export default NewTicketPage;
