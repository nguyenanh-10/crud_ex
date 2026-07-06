import React, { useEffect, useState } from 'react';
import productService from '../services/productService';
import categoryService from '../services/categoryService';

export default function ProductsPage() {
  // === PRODUCTS STATE ===
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  // Filter state
  const [selectedFilterCategory, setSelectedFilterCategory] = useState('all');

  // Product Form states
  const [showProductModal, setShowProductModal] = useState(false);
  const [currentProduct, setCurrentProduct] = useState({ id: null, name: '', price: '', categoryId: '' });
  const [productFormError, setProductFormError] = useState('');

  // === CATEGORIES STATE ===
  const [showCategorySection, setShowCategorySection] = useState(false);
  const [showCategoryModal, setShowCategoryModal] = useState(false);
  const [currentCategory, setCurrentCategory] = useState({ id: null, name: '', description: '' });
  const [categoryFormError, setCategoryFormError] = useState('');

  // ===================== FETCH DATA =====================

  const loadData = async () => {
    setLoading(true);
    try {
      const [cats, prods] = await Promise.all([
        categoryService.getAllCategories(),
        productService.getAllProducts()
      ]);
      setCategories(cats);
      setProducts(prods);
      setError(null);
    } catch (err) {
      console.error(err);
      setError("Không thể kết nối Backend API. Hãy chắc chắn máy chủ Spring Boot đang chạy ở cổng 8080!");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const refreshProducts = async () => {
    try {
      if (selectedFilterCategory === 'all') {
        const data = await productService.getAllProducts();
        setProducts(data);
      } else {
        const data = await productService.getProductsByCategoryId(Number(selectedFilterCategory));
        setProducts(data);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const refreshCategories = async () => {
    try {
      const data = await categoryService.getAllCategories();
      setCategories(data);
    } catch (err) {
      console.error(err);
    }
  };

  // ===================== PRODUCT HANDLERS =====================

  const handleOpenAddProduct = () => {
    if (categories.length === 0) {
      alert("Bạn phải tạo ít nhất một danh mục sản phẩm trước!");
      setShowCategorySection(true);
      return;
    }
    setCurrentProduct({
      id: null,
      name: '',
      price: '',
      categoryId: categories[0].id
    });
    setProductFormError('');
    setShowProductModal(true);
  };

  const handleOpenEditProduct = (prod) => {
    setCurrentProduct({
      id: prod.id,
      name: prod.name,
      price: prod.price,
      categoryId: prod.categoryId
    });
    setProductFormError('');
    setShowProductModal(true);
  };

  const handleProductSubmit = async (e) => {
    e.preventDefault();
    const { name, price, categoryId } = currentProduct;

    if (!name.trim()) return setProductFormError('Tên sản phẩm không được trống!');
    if (!price || Number(price) <= 0) return setProductFormError('Giá bán phải lớn hơn 0!');
    if (!categoryId) return setProductFormError('Vui lòng chọn danh mục!');

    try {
      const payload = {
        ...currentProduct,
        price: Number(price),
        categoryId: Number(categoryId)
      };

      if (currentProduct.id) {
        await productService.updateProduct(currentProduct.id, payload);
      } else {
        await productService.createProduct(payload);
      }
      await refreshProducts();
      setShowProductModal(false);
    } catch (err) {
      console.error(err);
      setProductFormError('Có lỗi xảy ra khi lưu sản phẩm!');
    }
  };

  const handleDeleteProduct = async (id) => {
    if (window.confirm("Bạn có chắc chắn muốn xóa sản phẩm này?")) {
      try {
        await productService.deleteProduct(id);
        await refreshProducts();
      } catch (err) {
        console.error(err);
        alert("Lỗi khi xóa sản phẩm!");
      }
    }
  };

  const handleFilterChange = async (e) => {
    const value = e.target.value;
    setSelectedFilterCategory(value);
    setLoading(true);
    try {
      if (value === 'all') {
        const data = await productService.getAllProducts();
        setProducts(data);
      } else {
        const data = await productService.getProductsByCategoryId(Number(value));
        setProducts(data);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  // ===================== CATEGORY HANDLERS =====================

  const handleOpenAddCategory = () => {
    setCurrentCategory({
      id: null,
      name: '',
      description: ''
    });
    setCategoryFormError('');
    setShowCategoryModal(true);
  };

  const handleOpenEditCategory = (cat) => {
    setCurrentCategory({
      ...cat
    });
    setCategoryFormError('');
    setShowCategoryModal(true);
  };

  const handleCategorySubmit = async (e) => {
    e.preventDefault();
    if (!currentCategory.name.trim()) {
      return setCategoryFormError('Tên danh mục không được trống!');
    }

    try {
      if (currentCategory.id) {
        await categoryService.updateCategory(currentCategory.id, currentCategory);
      } else {
        await categoryService.createCategory(currentCategory);
      }
      await refreshCategories();
      setShowCategoryModal(false);
    } catch (err) {
      console.error(err);
      setCategoryFormError('Có lỗi xảy ra khi lưu danh mục!');
    }
  };

  const handleDeleteCategory = async (id) => {
    if (window.confirm("Xóa danh mục này sẽ xóa TOÀN BỘ sản phẩm liên kết với nó! Bạn chắc chắn muốn xóa?")) {
      try {
        await categoryService.deleteCategory(id);
        await refreshCategories();
        await refreshProducts(); // Sản phẩm bị xóa cascading nên cần refresh
      } catch (err) {
        console.error(err);
        alert("Lỗi khi xóa danh mục!");
      }
    }
  };

  // Format currency helper
  const formatCurrency = (value) => {
    return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(value);
  };

  return (
    <div className="space-y-6">
      {/* PRODUCTS HEADER */}
      <div className="flex justify-between items-center pb-4 border-b border-slate-200">
        <div>
          <h1 className="text-lg font-bold text-slate-900">Quản lý Sản phẩm</h1>
          <p className="text-xs text-slate-500">Xem và thay đổi thông tin các sản phẩm</p>
        </div>
        <button
          onClick={handleOpenAddProduct}
          className="bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold px-4 py-2 rounded-lg transition-colors"
        >
          Thêm sản phẩm
        </button>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 p-3.5 rounded-lg text-xs">
          ⚠️ {error}
        </div>
      )}

      {/* FILTER BAR */}
      <div className="flex justify-between items-center p-3 bg-white border border-slate-200 rounded-xl">
        <div className="flex items-center gap-2">
          <span className="text-xs font-medium text-slate-500">Lọc theo danh mục:</span>
          <select
            value={selectedFilterCategory}
            onChange={handleFilterChange}
            className="px-2.5 py-1 rounded bg-slate-50 border border-slate-200 text-slate-700 text-xs focus:outline-none focus:border-slate-400"
          >
            <option value="all">Tất cả sản phẩm</option>
            {categories.map(cat => (
              <option key={cat.id} value={cat.id}>{cat.name}</option>
            ))}
          </select>
        </div>
        <div className="text-xs text-slate-400">
          Tổng số: <b className="text-slate-700">{products.length}</b>
        </div>
      </div>

      {/* PRODUCTS TABLE */}
      <div className="flat-card overflow-hidden">
        {loading ? (
          <div className="p-10 text-center text-slate-500 text-sm">
            Đang tải dữ liệu sản phẩm...
          </div>
        ) : products.length === 0 ? (
          <div className="p-10 text-center text-slate-400 text-sm">
            Chưa có sản phẩm nào. Nhấp vào "Thêm sản phẩm" để tạo mới!
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 text-slate-500 font-medium">
                  <th className="p-3.5 text-xs font-bold uppercase tracking-wider">Tên sản phẩm</th>
                  <th className="p-3.5 text-xs font-bold uppercase tracking-wider">Danh mục</th>
                  <th className="p-3.5 text-xs font-bold uppercase tracking-wider">Đơn giá</th>
                  <th className="p-3.5 text-xs font-bold uppercase tracking-wider text-right">Hành động</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700">
                {products.map((prod) => (
                  <tr key={prod.id} className="hover:bg-slate-50/50 transition-colors">
                    <td className="p-3.5 font-semibold text-slate-900">{prod.name}</td>
                    <td className="p-3.5">
                      <span className="inline-flex items-center px-2 py-0.5 rounded bg-slate-100 border border-slate-200 text-slate-600 text-[11px] font-medium">
                        {prod.categoryName}
                      </span>
                    </td>
                    <td className="p-3.5 text-slate-900 font-semibold">{formatCurrency(prod.price)}</td>
                    <td className="p-3.5 text-right space-x-1.5">
                      <button
                        onClick={() => handleOpenEditProduct(prod)}
                        className="text-xs text-indigo-600 hover:text-indigo-900 hover:bg-slate-100 px-2 py-1 rounded transition-colors"
                      >
                        Sửa
                      </button>
                      <button
                        onClick={() => handleDeleteProduct(prod.id)}
                        className="text-xs text-red-600 hover:text-red-900 hover:bg-red-50 px-2 py-1 rounded transition-colors"
                      >
                        Xóa
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* COLLAPSIBLE CATEGORIES MANAGEMENT */}
      <div className="flat-card overflow-hidden">
        <button
          onClick={() => setShowCategorySection(prev => !prev)}
          className="w-full flex justify-between items-center p-4 hover:bg-slate-50 transition-colors text-left"
        >
          <div>
            <h2 className="text-sm font-bold text-slate-900">Quản lý Danh mục liên kết</h2>
            <p className="text-[11px] text-slate-500">Mối quan hệ danh mục (1-Nhiều) với sản phẩm</p>
          </div>
          <div className="flex items-center gap-3">
            <span
              onClick={(e) => {
                e.stopPropagation();
                handleOpenAddCategory();
              }}
              className="text-xs font-semibold text-indigo-600 hover:text-indigo-800"
            >
              + Tạo danh mục mới
            </span>
            <span className="text-slate-400 text-sm">
              {showCategorySection ? '▲' : '▼'}
            </span>
          </div>
        </button>

        {showCategorySection && (
          <div className="border-t border-slate-200">
            {categories.length === 0 ? (
              <div className="p-8 text-center text-slate-400 text-sm">
                Chưa có danh mục nào. Hãy tạo danh mục trước để bắt đầu liên kết sản phẩm.
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-sm">
                  <thead>
                    <tr className="border-b border-slate-200 bg-slate-50 text-slate-500 font-medium">
                      <th className="p-3.5 text-xs font-bold uppercase tracking-wider w-16">ID</th>
                      <th className="p-3.5 text-xs font-bold uppercase tracking-wider">Tên Danh mục</th>
                      <th className="p-3.5 text-xs font-bold uppercase tracking-wider">Mô tả</th>
                      <th className="p-3.5 text-xs font-bold uppercase tracking-wider text-right">Hành động</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-slate-700">
                    {categories.map((cat) => (
                      <tr key={cat.id} className="hover:bg-slate-50/50 transition-colors">
                        <td className="p-3.5 font-mono text-xs text-slate-400">{cat.id}</td>
                        <td className="p-3.5 font-semibold text-slate-900">{cat.name}</td>
                        <td className="p-3.5 text-xs text-slate-500 max-w-sm truncate">
                          {cat.description || <span className="text-slate-300 italic">Không có mô tả</span>}
                        </td>
                        <td className="p-3.5 text-right space-x-1.5">
                          <button
                            onClick={() => handleOpenEditCategory(cat)}
                            className="text-xs text-indigo-600 hover:text-indigo-900 hover:bg-slate-100 px-2 py-1 rounded transition-colors"
                          >
                            Sửa
                          </button>
                          <button
                            onClick={() => handleDeleteCategory(cat.id)}
                            className="text-xs text-red-600 hover:text-red-900 hover:bg-red-50 px-2 py-1 rounded transition-colors"
                          >
                            Xóa
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}
      </div>

      {/* ===================== MODAL SẢN PHẨM ===================== */}
      {showProductModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40">
          <div className="bg-white max-w-md w-full rounded-xl overflow-hidden shadow-lg border border-slate-200 animate-in fade-in duration-150">
            <div className="px-5 py-3.5 border-b border-slate-100 flex justify-between items-center bg-slate-50">
              <h3 className="font-bold text-slate-900 text-sm">
                {currentProduct.id ? "Cập nhật sản phẩm" : "Tạo sản phẩm mới"}
              </h3>
              <button onClick={() => setShowProductModal(false)} className="text-slate-400 hover:text-slate-700 text-lg">
                &times;
              </button>
            </div>
            <form onSubmit={handleProductSubmit} className="p-5 space-y-4 text-sm">
              {productFormError && (
                <div className="text-xs text-red-600 bg-red-50 p-2.5 rounded border border-red-200">
                  {productFormError}
                </div>
              )}

              <div>
                <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">
                  Danh mục sản phẩm <span className="text-red-500">*</span>
                </label>
                <select
                  value={currentProduct.categoryId}
                  onChange={(e) => setCurrentProduct(prev => ({ ...prev, categoryId: e.target.value }))}
                  className="w-full px-3 py-2 rounded-lg bg-slate-50 border border-slate-300 text-slate-700 text-sm focus:outline-none focus:border-indigo-500"
                >
                  {categories.map(cat => (
                    <option key={cat.id} value={cat.id}>{cat.name}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">
                  Tên sản phẩm <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={currentProduct.name}
                  onChange={(e) => setCurrentProduct(prev => ({ ...prev, name: e.target.value }))}
                  placeholder="Ví dụ: Laptop Dell XPS 13"
                  className="w-full flat-input"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">
                  Đơn giá (VND) <span className="text-red-500">*</span>
                </label>
                <input
                  type="number"
                  value={currentProduct.price}
                  onChange={(e) => setCurrentProduct(prev => ({ ...prev, price: e.target.value }))}
                  placeholder="Ví dụ: 25000000"
                  min="0"
                  className="w-full flat-input"
                />
              </div>

              <div className="flex justify-end space-x-2 pt-2 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setShowProductModal(false)}
                  className="px-3.5 py-1.5 rounded-lg text-slate-600 hover:text-slate-900 hover:bg-slate-100 text-xs font-semibold transition-all"
                >
                  Hủy bỏ
                </button>
                <button
                  type="submit"
                  className="bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold px-4 py-1.5 rounded-lg transition-colors"
                >
                  {currentProduct.id ? "Lưu thay đổi" : "Tạo sản phẩm"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ===================== MODAL DANH MỤC ===================== */}
      {showCategoryModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40">
          <div className="bg-white max-w-md w-full rounded-xl overflow-hidden shadow-lg border border-slate-200 animate-in fade-in duration-150">
            <div className="px-5 py-3.5 border-b border-slate-100 flex justify-between items-center bg-slate-50">
              <h3 className="font-bold text-slate-900 text-sm">
                {currentCategory.id ? "Cập nhật danh mục" : "Tạo danh mục mới"}
              </h3>
              <button onClick={() => setShowCategoryModal(false)} className="text-slate-400 hover:text-slate-700 text-lg">
                &times;
              </button>
            </div>
            <form onSubmit={handleCategorySubmit} className="p-5 space-y-4 text-sm">
              {categoryFormError && (
                <div className="text-xs text-red-600 bg-red-50 p-2.5 rounded border border-red-200">
                  {categoryFormError}
                </div>
              )}

              <div>
                <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">
                  Tên danh mục <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={currentCategory.name}
                  onChange={(e) => setCurrentCategory(prev => ({ ...prev, name: e.target.value }))}
                  placeholder="Ví dụ: Điện thoại di động"
                  className="w-full flat-input"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">
                  Mô tả danh mục
                </label>
                <textarea
                  value={currentCategory.description}
                  onChange={(e) => setCurrentCategory(prev => ({ ...prev, description: e.target.value }))}
                  placeholder="Mô tả thông tin chi tiết..."
                  rows="3"
                  className="w-full flat-input resize-none"
                />
              </div>

              <div className="flex justify-end space-x-2 pt-2 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setShowCategoryModal(false)}
                  className="px-3.5 py-1.5 rounded-lg text-slate-600 hover:text-slate-900 hover:bg-slate-100 text-xs font-semibold transition-all"
                >
                  Hủy bỏ
                </button>
                <button
                  type="submit"
                  className="bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold px-4 py-1.5 rounded-lg transition-colors"
                >
                  {currentCategory.id ? "Lưu thay đổi" : "Tạo danh mục"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
