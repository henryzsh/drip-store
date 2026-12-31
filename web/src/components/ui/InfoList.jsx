function InfoList({ items }) {
  return (
    <dl className="text-sm font-medium leading-5.5 tracking-[0.25px]">
      {items.map((item) => (
        <div key={item.label} className="mb-2.5 flex gap-2 last:mb-0">
          <dt className="shrink-0 text-light-gray">{item.label}</dt>
          <dd className="min-w-0 break-words text-dark-gray">{item.value}</dd>
        </div>
      ))}
    </dl>
  );
}

export default InfoList;
