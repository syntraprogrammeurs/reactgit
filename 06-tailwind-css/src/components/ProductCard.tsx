function ProductCard() {
  return (
    <article className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:shadow-md">
      <img
        src="/images/gaming-mouse.svg"
        alt="Gaming Mouse"
        className="aspect-[4/3] w-full bg-slate-100 object-cover"
      />
      <div className="flex flex-1 flex-col gap-2 p-4">
        <h2 className="text-lg font-semibold text-slate-900">Gaming Mouse</h2>
        <p className="text-xl font-bold text-indigo-600">€ 49,99</p>
      </div>
    </article>
  );
}

export default ProductCard;
