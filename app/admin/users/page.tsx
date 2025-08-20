import { Button } from '@/components/ui/button';
import StatsCards from '@/components/admin/users/StatsCards';
import Filters from '@/components/admin/users/Filters';
import DataTable from '@/components/admin/users/DataTable';
import { Card } from '@/components/ui/card';
import UserDialog from '@/components/admin/users/UserDialog';

export default function UsersPage() {
  return (
    <div className="container mx-auto py-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">User Management</h1>
        <UserDialog mode="add">
          <Button>Add User</Button>
        </UserDialog>
      </div>

      <StatsCards />

      <Card className="p-4 mb-6">
        <Filters />
      </Card>

      <DataTable />
    </div>
  );
}
