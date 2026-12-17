const paths = {
  anchor:
    'M20 11v24M11 16h18M4 23q2 11 16 13 14-2 16-13M3 29l1-7 6 4m20 0 6-4 1 7M24 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0Z',
  gear: 'M17 3h6l1 5 4 2 5-2 3 5-4 4v6l4 4-3 5-5-2-4 2-1 5h-6l-1-5-4-2-5 2-3-5 4-4v-6l-4-4 3-5 5 2 4-2ZM27 20a7 7 0 1 1-14 0 7 7 0 1 1 14 0ZM22 20a2 2 0 1 1-4 0 2 2 0 1 1 4 0Z',
  trophy:
    'M10 5h20c0 12-3 19-10 19S10 17 10 5ZM10 8H4q0 11 10 11M30 8h6q0 11-10 11M20 24q0 9-7 9v3h14v-3q-7 0-7-9ZM13 33h14M14 9h12',
  letter: 'M3 8h34v24H3ZM3 9l17 14L37 9M3 31l12-12m10 0 12 12',
};
export function Insignia({ name }: { name: keyof typeof paths }) {
  return (
    <svg
      aria-hidden="true"
      width="36"
      height="36"
      viewBox="0 0 40 40"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinejoin="round"
      strokeLinecap="round"
    >
      <path d={paths[name]} />
    </svg>
  );
}
