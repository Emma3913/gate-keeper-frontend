import React from 'react'
import { PermissionsTable } from '../components/dashboard/PermissionsTable'

const Permissions = () => {
    return (
        <div className="relative max-w-7xl mx-auto space-y-8">
            <div className="lg:col-span-2">
                <PermissionsTable />
            </div>
        </div>
    )
}

export default Permissions