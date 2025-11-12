const ItemCard = ({ item }) => {
  const { image_url: imageUrl, title, brand, condition, category } = item;

  return (
    <article className="group flex flex-col overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
      <div className="relative h-48 overflow-hidden bg-gray-100">
        {imageUrl ? (
          <img
            src={imageUrl}
            alt={title}
            className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full items-center justify-center bg-brand-light text-brand-dark">
            <span className="text-sm font-medium">No Image</span>
          </div>
        )}
      </div>
      <div className="flex flex-1 flex-col space-y-2 p-4">
        <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
        <div className="flex flex-wrap items-center gap-2 text-sm text-gray-600">
          {brand && <span className="rounded-full bg-gray-100 px-3 py-1">Brand: {brand}</span>}
          {condition && (
            <span className="rounded-full bg-gray-100 px-3 py-1 capitalize">Condition: {condition}</span>
          )}
          {category && (
            <span className="rounded-full bg-gray-100 px-3 py-1 capitalize">Category: {category}</span>
          )}
        </div>
      </div>
    </article>
  );
};

export default ItemCard;

