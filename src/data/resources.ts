interface ResourceItem {
  to: string;
  title: string;
  description: string;
}

interface ResourceCategory {
  id: string;
  label: string;
  items: ResourceItem[];
}

export const resourceCategories: ResourceCategory[] = [
  {
    id: 'notes',
    label: 'Learning Notes',
    items: [],
  },
  {
    id: 'cheatsheets',
    label: 'Cheatsheets',
    items: [],
  },
  {
    id: 'documentation',
    label: 'Documentation',
    items: [],
  },
];
