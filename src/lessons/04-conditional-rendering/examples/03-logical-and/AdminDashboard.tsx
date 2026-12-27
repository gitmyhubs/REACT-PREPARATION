interface AdminDashboardProps {
  isAdmin: boolean;
}
export default function AdminDashboard({ isAdmin }: AdminDashboardProps) {
  return (
    <>
      <div>
        <h2>User Dashboard</h2>
        {isAdmin && <p style={{ color: 'green' }}>Admin Access</p>}

        {isAdmin && <p>Welcome to User Dashboard</p>}
      </div>
    </>
  );
}
