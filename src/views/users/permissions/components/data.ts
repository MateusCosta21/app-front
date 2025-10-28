import type { StatisticCardType } from "@/types";
import type { PermissionsTypes } from "@/views/users/permissions/components/types";

export const statistics: StatisticCardType[] = [
  {
    title: 'Employees',
    statistic: 54,
    icon: 'solar:users-group-two-rounded-bold-duotone',
  },
  {
    title: 'Assigned Manager',
    statistic: 13,
    icon: 'solar:backpack-bold-duotone',
  },
  {
    title: 'Project',
    statistic: 19,
    icon: 'solar:rocket-2-bold-duotone',
  },
  {
    title: 'License Used',
    statistic: 36,
    icon: 'solar:notebook-bold-duotone',
    suffix: '/50'
  },
];

export const permissionsList: PermissionsTypes[] = [
  {
    name: 'User Management',
    assignedTo: ['Manager'],
    createdAt: '4 Mar 2023, 08:30 am',
    lastUpdate: 'Today',
  },
  {
    name: 'Financial Management',
    assignedTo: ['Administrator', 'Developer'],
    createdAt: '27 Jun 2024, 12:00 am',
    lastUpdate: 'Yesterday',
  },
  {
    name: 'Content Management',
    assignedTo: ['Manager', 'Administrator'],
    createdAt: '02 Dec 2023, 02:30 am',
    lastUpdate: '06 Dec 2023',
  },
  {
    name: 'Payroll',
    assignedTo: ['Manager', 'Administrator', 'Analyst', 'Trial'],
    createdAt: '27 Jun 2024, 12:00 am',
    lastUpdate: '14 May 2024',
  },
  {
    name: 'Reporting',
    assignedTo: ['Manager', 'Trial', 'Developer'],
    createdAt: '13 Aug 2024, 07:05 am',
    lastUpdate: 'Today',
  },
  {
    name: 'API Controls',
    assignedTo: ['Manager', 'Analyst'],
    createdAt: '28 Sep 2023, 01:20 pm',
    lastUpdate: '10 Oct 2023',
  },
  {
    name: 'Disputes Management<',
    assignedTo: ['Manager', 'Developer'],
    createdAt: '10 Feb 2025, 06:00 pm',
    lastUpdate: 'Yesterday',
  },
  {
    name: 'Database Management',
    assignedTo: ['Manager', 'Administrator', 'Developer'],
    createdAt: '19 Jul 2024, 09:45 pm',
    lastUpdate: 'Yesterday',
  },
  {
    name: 'Repository Management',
    assignedTo: ['Administrator', 'Developer'],
    createdAt: '05 Jan 2024, 11:00 am',
    lastUpdate: '03 Dec 2023',
  },
];