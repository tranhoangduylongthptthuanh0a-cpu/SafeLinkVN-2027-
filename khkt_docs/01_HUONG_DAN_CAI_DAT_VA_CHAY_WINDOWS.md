# Hướng dẫn Học sinh (Windows): Tải Code, Chạy Phần mềm, Thực hành & Đồng bộ GitHub

Tài liệu cầm tay cho học sinh dùng máy **Windows 10 / 11** để kéo mã nguồn **SafeLink VN** từ GitHub, chạy Web kiểm tra ngoại tuyến cùng tiện ích trình duyệt trên máy, tự thực hành trên các chế độ của phần mềm và đẩy code đồng bộ khi chỉnh sửa.

---

## Phần 1 — Cài đặt & Kéo code về máy (chỉ làm bước cài ở lần đầu)

### 1.1. Cài 2 phần mềm nền
1. **Python 3.12:** Tải tại `https://www.python.org/downloads/`. Khi mở file cài, **BẮT BUỘC tick ô `Add python.exe to PATH`** ở dòng dưới cùng rồi mới bấm **Install Now**.
2. **Git cho Windows:** Tải tại `https://git-scm.com/downloads/win`, bấm **Next** liên tục để cài mặc định.

### 1.2. Tải code từ GitHub về máy (lần đầu)
Mở **Windows PowerShell** (hoặc chuột phải ngoài màn hình Desktop/ổ `D:\` → **Open in Terminal**) và chạy:

```powershell
git clone https://github.com/tranhoangduylongthptthuanh0a-cpu/SafeLinkVN.git
cd SafeLinkVN
```

> **Từ lần sau trở đi (khi thầy/bạn vừa cập nhật code mới):** Không cần `clone` lại nữa. Chỉ cần mở Terminal bên trong thư mục `SafeLinkVN` rồi gõ:
> ```powershell
> git pull origin main
> ```

### 1.3. Tạo môi trường riêng và cài thư viện (làm 1 lần đầu)
Đứng bên trong thư mục `SafeLinkVN`, chạy lần lượt 2 lệnh:

```powershell
python -m venv .venv
.\.venv\Scripts\python.exe -m pip install -r requirements.txt
```

*(Chờ khoảng 1–2 phút đến khi cài xong `Flask`, `scikit-learn`, `numpy`, `scipy`, `joblib`, `tldextract`, `matplotlib`, `pytest`).*

---

## Phần 2 — Chạy phần mềm & Ý nghĩa của từng giao diện

### 2.1. Lệnh bật hệ thống (mỗi khi sử dụng)
Mở PowerShell trong thư mục `SafeLinkVN` và chạy đúng 1 dòng:

```powershell
.\.venv\Scripts\python.exe app.py
```

Khi thấy dòng `* Running on http://127.0.0.1:5000`, **giữ nguyên cửa sổ PowerShell đó không tắt**, mở trình duyệt Chrome hoặc Microsoft Edge để sử dụng các công cụ sau:

| Công cụ | Đường dẫn / Cách mở | Vai trò & Ý nghĩa thực tế | Dùng khi nào? |
| :--- | :--- | :--- | :--- |
| **1. Giao diện Web chính (5 chế độ)** | `http://127.0.0.1:5000` | Kiểm tra link lừa đảo **100% ngoại tuyến** gồm 5 tab: *Phân tích 1 URL · Quét tin nhắn SMS/Zalo · Quét ảnh mã QR (Quishing) · Kiểm tra nhiều link · Minh bạch mô hình & Đối chứng*. Giải phẫu tên miền + chỉ rõ từng đặc trưng/mảnh chữ kéo điểm về An toàn hay Nguy hiểm (`Zero-Blackbox`). | Khi người dùng hoặc giám khảo muốn **thử chấm điểm thật** các đường link, tin nhắn Zalo, ảnh mã QR, hoặc xem bằng chứng minh bạch toán học và bảng đối chứng 8 mô hình. |
| **2. Công cụ dòng lệnh (`predict.py`)** | `.\.venv\Scripts\python.exe predict.py "<URL>"` | Chạy dự đoán trực tiếp không cần bật trình duyệt hay máy chủ Flask, in ngay xác suất, mức cảnh báo, độ khớp cây phụ và danh sách dấu hiệu. | Khi muốn kiểm tra nhanh trên Terminal hoặc đối chiếu kết quả từng URL lúc viết báo cáo. |
| **3. Tiện ích trình duyệt** | Mở `chrome://extensions` hoặc `edge://extensions` → bật **Developer mode** → **Load unpacked** → chọn thư mục `SafeLinkVN\extension` | Chạy ngầm ngay trong trình duyệt (`permissions: []`, chỉ dùng bộ trọng số `81,0 KB` không gửi dữ liệu ra mạng), tự gắn huy hiệu cảnh báo khi rê chuột qua liên kết trên web hoặc kiểm tra nhanh trong cửa sổ nhỏ. | Khi muốn demo **ứng dụng bảo vệ thực tế** ngay khi lướt web mà không cần bật Terminal/Python. |

*(Khi dùng xong muốn tắt máy chủ Flask, bấm vào cửa sổ PowerShell đang chạy và nhấn **`Ctrl + C`**).*

---

## Phần 3 — Hướng dẫn tự thực hành 5 tab trên `http://127.0.0.1:5000`

Mở `http://127.0.0.1:5000` và lần lượt trải nghiệm **5 tab** theo trình tự sau để thấy trọn luồng dữ liệu từ chữ $\to$ số $\to$ kết luận:

1. **Tab 1 — Phân tích 1 URL (Zero-Blackbox):**
   - **Thao tác:** Dán lần lượt 4 mẫu tiêu biểu rồi bấm phân tích:
     1. `https://dichvucong.gov.vn/p/home/dvc-trang-chu.html` (Cổng công `.gov.vn` hợp lệ)
     2. `https://vnexpress.net/vietcombank-tang-lai-suat-4700000.html` (Báo chí có nhắc tên ngân hàng)
     3. `http://v1etcombank-login.xyz/xacminh` (Giả mạo đổi `1 → i` + `.xyz`)
     4. `https://bit.ly/3xAbCdE` (Link rút gọn che đích)
   - **Điểm cần quan sát:** Phần **Giải phẫu đường link 4 phần**, bảng **24 đặc trưng**, danh sách **từng đặc trưng & mảnh Char N-gram kéo điểm cộng (`+`) hay trừ (`−`)**, điểm tổng cộng với phương trình tuyến tính và lý do xếp vào **3 mức thận trọng**.
2. **Tab 2 & Tab 3 — Quét tin nhắn SMS/Zalo & Quét ảnh mã QR:**
   - **Thao tác:** Dán 1 đoạn tin nhắn SMS giả mạo (chứa chữ và link) vào Tab Quét tin nhắn; hoặc tải 1 ảnh mã QR vào Tab Quét QR.
   - **Điểm cần nhớ:** Hệ thống bóc tách URL ngay trong trình duyệt/máy cá nhân rồi chuyển qua đúng bộ chấm điểm ngoại tuyến, không tải ảnh hay tin nhắn lên máy chủ ngoài.
3. **Tab 4 — Kiểm tra nhiều URL:**
   - **Thao tác:** Dán cùng lúc 5–10 link hỗn hợp sạch/xấu/rút gọn để xem hệ thống phân loại hàng loạt và phân biệt rõ ca nào báo **Cần kiểm tra thêm**.
4. **Tab 5 — Minh bạch Mô hình & Đối chứng:**
   - **Thao tác:** Xem bảng đối chứng **8 mô hình** (`F1`, `PR-AUC`, `ROC-AUC`, `Recall @ 5% FPR`), số liệu trên tập Việt Nam độc lập (`1.022 URL`), `Split Conformal 95%`, `Temporal Drift (≤ 2022 → ≥ 2023)`, `Adversarial Suite (6/6)` và **4 biểu đồ PNG**.
   - **Điểm cần nhớ:** Dùng tab này để đọc số liệu chuẩn khi làm bài tập tự tìm hiểu và luyện trình bày trước hội đồng.

---

## Phần 4 — Quy trình khi sửa code & đẩy đồng bộ lên GitHub

Mỗi khi các em chỉnh sửa code, giao diện hoặc dữ liệu trên máy Windows, **làm đúng 5 bước tuần tự** sau để tránh xung đột với GitHub:

1. **Bước A — Kéo bản mới nhất về trước khi sửa:**
   ```powershell
   git pull origin main
   ```
2. **Bước B — Chỉnh sửa code / giao diện.**
   *(Nếu chỉ sửa HTML/CSS/chú thích thì bỏ qua bước C. Nếu sửa công thức đặc trưng trong `feature_extraction.py`, sửa mô hình trong `models.py`/`train_model.py`, hoặc thêm dữ liệu vào `data\`, BẮT BUỘC chạy lại huấn luyện & xuất trọng số web):*
   ```powershell
   .\.venv\Scripts\python.exe train_model.py --data data\urls.csv --vn-eval data\vn_eval.csv --model-out model.joblib --report-dir reports
   .\.venv\Scripts\python.exe scripts\export_web_model.py
   ```
3. **Bước C — Chạy kiểm thử tự động trước khi đẩy (Bắt buộc đạt 6/6):**
   ```powershell
   .\.venv\Scripts\python.exe -m pytest -p no:cacheprovider -v tests\test_safelink.py
   ```
4. **Bước D — Kiểm tra những file sắp đẩy lên GitHub:**
   ```powershell
   git status
   ```
   *(Đảm bảo chỉ hiện các file mã nguồn/tài liệu đã sửa, không có thư mục rác hay file tạm).*
5. **Bước E — Đóng gói commit và đẩy lên GitHub:**
   ```powershell
   git add .
   git commit -m "Mô tả ngắn gọn phần vừa sửa (tiếng Việt không dấu hoặc tiếng Anh)"
   git push origin main
   ```

> **Lưu ý khi `git push` lần đầu trên Windows:**
> - Nếu Git chưa nhớ tên bạn, chạy 2 lệnh định danh (chỉ 1 lần):
>   ```powershell
>   git config --global user.name "Ten Cua Em"
>   git config --global user.email "email_dang_ky_github@gmail.com"
>   ```
> - Khi gõ `git push origin main` lần đầu, Windows sẽ bật cửa sổ **GitHub Sign in** → bấm **Sign in with your browser** và xác nhận đăng nhập là xong.

---

## Phần 5 — Xử lý nhanh 4 lỗi hay gặp trên Windows

| Lỗi gặp phải | Nguyên nhân | Cách khắc phục ngay |
| :--- | :--- | :--- |
| `'python' is not recognized...` | Quên tick `Add python.exe to PATH` khi cài Python. | Cài lại Python nhớ tick ô đó, hoặc thử dùng `py -m venv .venv` rồi gọi `.\.venv\Scripts\python.exe` như hướng dẫn trên. |
| Lỗi đỏ `running scripts is disabled on this system` | PowerShell chặn chạy file `Activate.ps1`. | **Không cần chạy lệnh `activate`.** Cứ gõ thẳng `.\.venv\Scripts\python.exe ...` là chạy luôn không bao giờ vướng lỗi này. |
| Mở `app.py` báo cổng `5000` đang bị chiếm | Đã có một cửa sổ `app.py` khác đang chạy ngầm. | Tắt cửa sổ cũ (`Ctrl + C`), hoặc đổi cổng nhanh bằng cách chạy `.\.venv\Scripts\python.exe -c "from app import app; app.run(port=5050)"` rồi vào `http://127.0.0.1:5050`. |
| `git push` báo `! [rejected] non-fast-forward` | Trên GitHub đã có commit mới hơn máy em. | Chạy `git pull --rebase origin main` trước rồi mới chạy lại `git push origin main`. |
