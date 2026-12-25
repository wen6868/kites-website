# Diều Độc Lạ

Chạy `node dev-server.js` rồi truy cập http://127.0.0.1:8000. Trang sản phẩm dùng URL gọn `/san-pham/dieu-bang-ung-4-day`; fragment mẫu dùng chữ dễ đọc và không lộ mã SKU.

## Chỉnh ảnh và sản phẩm

Sửa `assets/js/catalog-data.js`. Đường dẫn ảnh khai báo một lần trong `images`.

- `products[...].heroImageIds` là mảng ảnh banner. Có một ảnh thì ẩn nút chuyển, từ hai ảnh thì hiện nút.
- `models[...].imageIds` là ảnh riêng của mẫu, theo thứ tự mảng.
- `products[...].galleryImageIds` là ảnh chung, hiển thị sau ảnh mẫu.
- `skus[...].imageIds` là tùy chọn. Nếu có, danh sách này thay ảnh mẫu cho SKU đó.
- Ảnh trùng đường dẫn được gộp trong album.
- `productMedia` lưu video và ảnh mô tả. `productSpecs` lưu thông số.

Ví dụ

```js
// Trong models
"fire-eagle": {
  "productId": "eagle-kite",
  "name": "Đại Bàng Rực Lửa",
  "imageIds": ["detail-03", "detail-04"]
}

// Trong products
"eagle-kite": {
  "galleryImageIds": ["gallery-02", "gallery-03"]
}
```

Các bảng `skus`, `accessories`, `config` lưu giá, tùy chọn và số Zalo.

## Hàm truy xuất

`assets/js/catalog.js` cung cấp `window.KiteRepository`.

```js
KiteRepository.getProducts();
KiteRepository.getProductById('eagle-kite');
KiteRepository.getModelsByProductId('eagle-kite');
KiteRepository.getSkusByProductId('eagle-kite');
KiteRepository.getSkuById('6033477508035');
KiteRepository.getImage('detail-03');
KiteRepository.getProductMedia('eagle-kite', 'gallery');
KiteRepository.getProductViewById('eagle-kite');
```

Nguồn tham khảo là sản phẩm Taobao 1024248580261. Giá VND là giá minh họa. Website dùng HTML, CSS và JavaScript thuần.
