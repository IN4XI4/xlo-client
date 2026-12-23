export function SegmentedTabs({ items, active, onChange }) {
  return (
    <div className="inline-flex max-w-full gap-0.5 self-start overflow-x-auto rounded-xl bg-[#EEF3F8] p-[3px]">
      {items.map((item) => {
        const isActive = item.key === active;
        return (
          <button key={item.key} type="button" aria-pressed={isActive} onClick={() => onChange(item.key)}
            className={`whitespace-nowrap rounded-[9px] px-3 py-1.5 text-[13px] font-semibold
              ${isActive
                ? 'bg-white text-gray-900 shadow-[0_1px_2px_rgba(17,25,40,0.05),0_4px_16px_rgba(17,25,40,0.04)]'
                : 'text-gray-600 hover:text-gray-900'}`}>
            {item.label}
          </button>
        );
      })}
    </div>
  );
}
