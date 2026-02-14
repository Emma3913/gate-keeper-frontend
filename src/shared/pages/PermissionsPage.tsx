import React from "react";
import { PermissionsTable } from "../components/dashboard/PermissionsTable";
import { RecentActivity } from "../components/dashboard/RecentActivity";

const PermissionsPage = () => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-1 gap-6">
      <PermissionsTable />
    </div>
  );
};

export default PermissionsPage;
