# CRUD App — Spring Boot + ReactJS

Ứng dụng quản lý Sản phẩm và Danh mục sử dụng **Spring Boot (Backend)** và **ReactJS (Frontend)**.

---

## Yêu cầu hệ thống

| Công cụ | Phiên bản |
|---|---|
| Java | 17 trở lên |
| Maven | 3.6 trở lên |
| Node.js | 18 trở lên |

---

## Cách chạy dự án

### 1. Chạy Backend (Spring Boot)

Mở terminal tại thư mục `backend/`:

```bash
mvn spring-boot:run
```

Máy chủ sẽ khởi động tại: `http://localhost:8080`

> **Xem dữ liệu trong database:** Mở `http://localhost:8080/h2-console`
> - JDBC URL: `jdbc:h2:mem:cruddb`
> - Username: `sa`
> - Password: *(để trống)*

---

### 2. Chạy Frontend (ReactJS)

Mở terminal khác tại thư mục `frontend/`:

```bash
# Lần đầu: cài thư viện
npm install

# Chạy ứng dụng
npm run dev
```

Truy cập giao diện tại: `http://localhost:5173`

---

## Cấu trúc thư mục

```
Crud_va/
├── backend/                     # Spring Boot API
│   └── src/main/java/.../
│       ├── config/              # Cấu hình CORS và dữ liệu mẫu
│       ├── controller/          # REST API Endpoints
│       ├── dto/                 # Data Transfer Objects
│       ├── model/               # JPA Entities (ánh xạ database)
│       ├── repository/          # Tương tác database
│       └── service/             # Xử lý nghiệp vụ
│
└── frontend/                    # ReactJS UI
    └── src/
        ├── components/          # Navbar, Layout
        ├── pages/               # Trang quản lý sản phẩm
        ├── router/              # Cấu hình định tuyến
        └── services/            # Gọi REST API
```

---

## Các API chính

| Method | Endpoint | Mô tả |
|---|---|---|
| GET | `/api/products` | Lấy toàn bộ sản phẩm |
| POST | `/api/products` | Tạo sản phẩm mới |
| PUT | `/api/products/{id}` | Cập nhật sản phẩm |
| DELETE | `/api/products/{id}` | Xóa sản phẩm |
| GET | `/api/categories` | Lấy toàn bộ danh mục |
| POST | `/api/categories` | Tạo danh mục mới |
| PUT | `/api/categories/{id}` | Cập nhật danh mục |
| DELETE | `/api/categories/{id}` | Xóa danh mục |
