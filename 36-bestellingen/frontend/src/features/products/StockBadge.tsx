type StockBadgeProps = {
  stock: number;
};

function StockBadge({ stock }: StockBadgeProps) {
  if (stock === 0) {
    return (
      <span className="w-fit rounded-full bg-red-100 px-2.5 py-1 text-xs font-semibold text-red-700">
        Uitverkocht
      </span>
    );
  }

  if (stock <= 3) {
    return (
      <span className="w-fit rounded-full bg-amber-100 px-2.5 py-1 text-xs font-semibold text-amber-800">
        Nog maar {stock} op voorraad
      </span>
    );
  }

  return (
    <span className="w-fit rounded-full bg-emerald-100 px-2.5 py-1 text-xs font-semibold text-emerald-700">
      Op voorraad
    </span>
  );
}

export default StockBadge;
