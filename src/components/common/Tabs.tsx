import { Tab, TabGroup, TabList, TabPanel, TabPanels } from '@headlessui/react';
import type { ReactNode } from 'react';

export function Tabs({ tabs }: { tabs: { label: string; content: ReactNode }[] }) {
  return (
    <TabGroup>
      <TabList className="flex gap-1 rounded-xl bg-gray-100 p-1 dark:bg-gray-800">
        {tabs.map((t) => (
          <Tab
            key={t.label}
            className="rounded-lg px-4 py-2 text-sm font-medium text-gray-600 outline-none data-focus:ring-2 data-focus:ring-primary-400 data-hover:text-gray-900 data-selected:bg-white data-selected:text-primary-700 data-selected:shadow dark:text-gray-300 dark:data-selected:bg-gray-900 dark:data-selected:text-primary-300"
          >
            {t.label}
          </Tab>
        ))}
      </TabList>
      <TabPanels className="mt-4">
        {tabs.map((t) => (
          <TabPanel key={t.label}>{t.content}</TabPanel>
        ))}
      </TabPanels>
    </TabGroup>
  );
}
