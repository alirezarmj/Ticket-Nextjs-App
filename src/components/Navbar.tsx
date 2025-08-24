
import { getCurrentUser } from "@/lib/current-user";
import NavbarClient from "./NavbarClient";
import { User } from "@/generated/prisma"; // Import from your Prisma client

const Navbar = async () => {
  let user: User | null = null;

  try {
    user = await getCurrentUser();
  } catch (error) {
    console.error("Error fetching user:", error);
  }

  return <NavbarClient user={user} />;
};

export default Navbar;
