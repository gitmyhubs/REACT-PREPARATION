export type Lesson = {
  to: string;
  number: string;
  title: string;
  description?: string;
};

export type LessonCategory = {
  id: string;
  label: string;
  lessons: Lesson[];
};

export const lessonCategories: LessonCategory[] = [
  {
    id: 'props',
    label: 'Props & Components',
    lessons: [
      {
        to: '/props/basic-props',
        number: '01',
        title: 'Basic Props',
        description: 'Pass data into components and make them reusable.',
      },
      {
        to: '/props/typescript-props',
        number: '02',
        title: 'TypeScript Props',
        description: 'Type your props with interfaces and optional fields.',
      },
      {
        to: '/props/props-with-destructuring',
        number: '03',
        title: 'Props with destructuring',
        description: 'props, destructuring, default value',
      },
    ],
  },

  {
    id: 'conditional rendering',
    label: 'Conditional Rendering',
    lessons: [
      {
        to: '/conditional-rendering/if-else',
        number: '01',
        title: 'if-else',
        description: 'if-else conditional rendering',
      },
      {
        to: '/conditional-rendering/ternary-operator',
        number: '02',
        title: 'ternary-operator',
        description: 'ternary operator conditional rendering',
      },
      {
        to: '/conditional-rendering/logical-AND-operator',
        number: '03',
        title: 'Logical AND Operator',
        description: 'Logical AND Operator conditional rendering',
      },
    ],
  },

  {
    id: 'state',
    label: 'State & Hooks',
    lessons: [
      {
        to: '/state/useState/counter',
        number: '01',
        title: 'useState Counter',
      },
      {
        to: '/state/useState/counter-app',
        number: '02',
        title: 'useState Counter with MUI',
      },
      {
        to: '/state/useState/change-name',
        number: '03',
        title: 'useState Change Name',
      },
      {
        to: '/state/useState/skills',
        number: '04',
        title: 'Displaying Skills by using useState',
      },
      {
        to: '/state/useState/login',
        number: '05',
        title: 'Login/Logout functionality',
      },
      {
        to: '/state/useState/ShowHidePassword',
        number: '06',
        title: 'Show/Hide password',
      },
    ],
  },
];

export const allLessons = lessonCategories.flatMap(
  (category) => category.lessons,
);
