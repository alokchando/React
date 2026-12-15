const layouts = {
    grid:'grid grid-cols-1 gap-4',
    flex:'flex gap-2'
}
function Container({children,layout='grid'}) {
  return (
    <div className={`${layouts[layout]} border h-210 w-120 grid place-items-center`}>
        <h1 className="text-3xl">Container</h1>
      {children}
    </div>
  );
}

export default Container;