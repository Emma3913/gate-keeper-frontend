import React from "react";
import { RecentActivity } from "../components/dashboard/RecentActivity";

const UsersPage = () => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-1 gap-6">
      <RecentActivity />
    </div>
  );
};

export default UsersPage;
