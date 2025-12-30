# Hướng dẫn Deploy lên Render

## Cách deploy lên Render

### Bước 1: Chuẩn bị
1. Đảm bảo code đã được commit và push lên GitHub/GitLab/Bitbucket
2. Có tài khoản Render (đăng ký tại https://render.com)

### Bước 2: Tạo Static Site trên Render

1. Đăng nhập vào Render Dashboard
2. Click **"New +"** → Chọn **"Static Site"**
3. Kết nối repository của bạn (GitHub/GitLab/Bitbucket)
4. Điền thông tin:
   - **Name**: `nhung-loi-tu-trai-tim` (hoặc tên bạn muốn)
   - **Branch**: `main` (hoặc branch chính của bạn)
   - **Root Directory**: (để trống)
   - **Build Command**: `npm install && npm run build`
   - **Publish Directory**: `dist`

5. Click **"Create Static Site"**

### Bước 3: Cấu hình (tùy chọn)

Render sẽ tự động detect cấu hình từ file `render.yaml` nếu có.

### Bước 4: Deploy

- Render sẽ tự động build và deploy
- Sau khi deploy xong, bạn sẽ có URL như: `https://nhung-loi-tu-trai-tim.onrender.com`

## Cấu trúc file

- `render.yaml`: File cấu hình cho Render (nếu dùng Blueprint)
- `package.json`: Chứa scripts build
- `vite.config.js`: Cấu hình Vite

## Lưu ý

1. **Environment Variables**: Không cần thiết cho static site này
2. **Custom Domain**: Có thể thêm custom domain trong Render dashboard
3. **Auto Deploy**: Render sẽ tự động deploy khi có commit mới (nếu bật)
4. **Build Time**: Lần đầu build có thể mất 5-10 phút

## Troubleshooting

### Build failed
- Kiểm tra logs trong Render dashboard
- Đảm bảo `package.json` có đầy đủ dependencies
- Kiểm tra Node.js version (Render dùng Node 18 mặc định)

### 404 khi truy cập routes
- Đảm bảo file `render.yaml` có cấu hình rewrite routes
- Hoặc thêm `_redirects` file trong `public/` folder

### Assets không load
- Kiểm tra `vite.config.js` có `base: '/'`
- Đảm bảo build output đúng trong `dist/` folder

## Alternative: Deploy như Web Service

Nếu muốn deploy như Web Service (Node.js), có thể dùng:

```yaml
services:
  - type: web
    name: nhung-loi-tu-trai-tim
    env: node
    buildCommand: npm install && npm run build
    startCommand: npm run start
    envVars:
      - key: NODE_ENV
        value: production
```

Và thêm `serve` package:
```bash
npm install --save-dev serve
```

Sau đó update `package.json`:
```json
"start": "serve -s dist -l $PORT"
```

