// Hàm truy xuất dữ liệu danh mục theo ID.
(() => {
  'use strict';
  const db = window.KITE_CATALOG_DATA;
  const rows = table => Object.entries(table).map(([id, row]) => ({id, ...row}));
  const find = (table, id) => Object.prototype.hasOwnProperty.call(table, id)
    ? {id, ...table[id]} : null;
  const byProduct = (table, productId) => rows(table).filter(row => row.productId === productId);

  const getProducts = () => rows(db.products);
  const getProductById = id => find(db.products, id);
  const getModelsByProductId = id => byProduct(db.models, id);
  const getSkusByProductId = id => byProduct(db.skus, id);
  const getSkuById = id => find(db.skus, id);
  const getImage = id => {
    const src = db.images[id];
    return src ? '/' + src.replace(/^\/+/, '') : null;
  };
  const getProductMedia = (id, type) => {
    const gallery = (getProductById(id)?.galleryImageIds || []).map((imageId, position) => ({
      productId: id, type: 'gallery', imageId, position
    }));
    return [...gallery, ...byProduct(db.productMedia, id)]
      .filter(row => !type || row.type === type)
      .sort((a, b) => a.position - b.position);
  };
  const getProductSpecs = id => byProduct(db.productSpecs, id)
    .sort((a, b) => a.position - b.position);

  function getProductViewById(id) {
    const product = getProductById(id);
    if (!product) return null;
    const media = type => getProductMedia(id, type);
    return {
      ...product,
      defaultSku: product.defaultSkuId,
      heroImages: (product.heroImageIds || []).map(getImage).filter(Boolean),
      heroImage: getImage(product.heroImageIds?.[0]),
      gallery: media('gallery').map(row => getImage(row.imageId)),
      videos: media('video').map(row => ({src: row.src.startsWith('/') ? row.src : '/' + row.src, poster: getImage(row.posterImageId)})),
      description: media('description').map(row => getImage(row.imageId)),
      specs: getProductSpecs(id).map(row => [row.label, row.value]),
      skus: getSkusByProductId(id).map(sku => {
        const model = find(db.models, sku.modelId);
        const accessory = find(db.accessories, sku.accessoryId);
        const images = (sku.imageIds || model.imageIds || []).map(getImage).filter(Boolean);
        return {
          ...sku,
          model: model.name,
          accessory: accessory.name,
          images,
          image: images[0] || null,
          bannerImage: getImage(model.bannerImageId) || images[0] || null
        };
      })
    };
  }

  const getCatalog = () => ({
    config: db.config,
    products: getProducts().map(product => getProductViewById(product.id))
  });

  window.KiteRepository = {
    getProducts, getProductById, getModelsByProductId, getSkusByProductId,
    getSkuById, getImage, getProductMedia, getProductSpecs, getProductViewById, getCatalog
  };
})();
