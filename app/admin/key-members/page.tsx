import { AdminKeyMembers } from "@/components/admin/features/AdminKeyMembers";
import { AdminHeader } from "@/components/admin/shared/AdminHeader";

export default function AdminKeyMembersPage() {
  return (
    <div className="min-h-screen bg-gray-50/50">
      <AdminHeader />
      <main className="max-w-[1600px] mx-auto px-6 sm:px-10 lg:px-16 pt-12">
        <AdminKeyMembers />
      </main>
    </div>
  );
}
