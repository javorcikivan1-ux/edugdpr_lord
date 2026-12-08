import React from 'react';

export function ServiceMenuLabel({ item }: { item: { name: string; logo?: string } }) {
  return item.logo ? (
    <img src={item.logo} alt={item.name} className="-ml-2 block h-7 w-28 rounded bg-white object-contain object-left" />
  ) : item.name;
}
