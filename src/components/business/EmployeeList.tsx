import { useState } from 'react';
import { Table } from '@/components/ui/Table';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';

interface Employee {
  id: string;
  name: string;
  email: string;
  department: string;
  membershipLevel: string;
  status: string;
  enrollmentDate: Date;
}

interface EmployeeListProps {
  employees: Employee[];
  onAddEmployee?: () => void;
  onEditEmployee?: (id: string) => void;
  onRemoveEmployee?: (id: string) => void;
}

export function EmployeeList({
                               employees,
                               onAddEmployee,
                               onEditEmployee,
                               onRemoveEmployee
                             }: EmployeeListProps) {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredEmployees = employees.filter(emp =>
    emp.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    emp.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const columns = [
    {
      key: 'name',
      header: 'Employee Name',
      accessor: 'name' as keyof Employee,
    },
    {
      key: 'email',
      header: 'Email',
      accessor: 'email' as keyof Employee,
    },
    {
      key: 'department',
      header: 'Department',
      accessor: 'department' as keyof Employee,
    },
    {
      key: 'level',
      header: 'Membership',
      accessor: (emp: Employee) => (
        <span className="inline-flex px-2 py-1 text-xs font-medium rounded-full bg-blue-100 text-blue-800">
          {emp.membershipLevel}
        </span>
      ),
    },
    {
      key: 'status',
      header: 'Status',
      accessor: (emp: Employee) => (
        <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${
          emp.status === 'ACTIVE'
            ? 'bg-green-100 text-green-800'
            : 'bg-gray-100 text-gray-800'
        }`}>
          {emp.status}
        </span>
      ),
    },
    {
      key: 'actions',
      header: 'Actions',
      align: 'right' as const,
      accessor: (emp: Employee) => (
        <div className="flex justify-end gap-2">
          <Button size="sm" variant="secondary" onClick={() => onEditEmployee?.(emp.id)}>
            Edit
          </Button>
          <Button size="sm" variant="danger" onClick={() => onRemoveEmployee?.(emp.id)}>
            Remove
          </Button>
        </div>
      ),
    },
  ];

  return (
    <Card
      title={`Employees (${employees.length})`}
      actions={
        <div className="flex gap-2">
          <Input
            placeholder="Search employees..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-64"
          />
          <Button onClick={onAddEmployee}>Add Employee</Button>
        </div>
      }
    >
      <Table
        data={filteredEmployees}
        columns={columns}
        emptyMessage="No employees found"
      />
    </Card>
  );
}