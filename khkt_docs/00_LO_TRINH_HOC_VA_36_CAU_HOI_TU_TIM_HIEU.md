# Lộ trình Học tập & 36 Câu hỏi Truy vết Toàn bộ Luồng dữ liệu — SafeLink VN

Chào Long, đây là bộ tài liệu riêng giúp em làm chủ hoàn toàn đề tài **SafeLink VN** từ cài đặt, hiểu bản chất dữ liệu – thuật toán đến thực nghiệm và bảo vệ trước hội đồng.

- **Kho mã nguồn chính thức (GitHub):** `https://github.com/tranhoangduylongthptthuanh0a-cpu/SafeLinkVN`
- **Nguyên tắc làm việc:** Mã nguồn trên GitHub chỉ chứa sản phẩm lõi; toàn bộ tài liệu học tập này nằm riêng trong gói hướng dẫn để em tự học, tự trả lời câu hỏi và thực nghiệm.

---

## Phần 1 — Thứ tự mở đọc bộ tài liệu

1. **`00_LO_TRINH_HOC_VA_36_CAU_HOI_TU_TIM_HIEU.md`** *(tệp này)*: Nắm kế hoạch từng ngày và làm dần 36 câu hỏi theo đúng tiến độ.
2. **`01_HUONG_DAN_CAI_DAT_VA_CHAY_WINDOWS.md`**: Làm theo từng bước để kéo code từ GitHub về máy Windows, bật giao diện Web `http://127.0.0.1:5000`, nạp tiện ích trình duyệt và chạy kiểm thử.
3. **`02_KIEN_THUC_NEN_TANG_AI_SAFELINKVN.md`** *(kèm 2 sơ đồ trong `figures/`)*: Đọc để hiểu bản chất bài toán, luồng biến đổi từ chữ $\to$ số $\to$ dự đoán và các con số thực nghiệm.
4. **`03_MAU_NHAT_KY_NGHIEN_CUU.md`** & **`04_MAU_KE_KHAI_CONG_CU_HO_TRO.md`**: Dùng để ghi chép trung thực từng buổi làm việc, quá trình thử nghiệm 30 học sinh và kê khai công cụ số theo kế hoạch trường.

---

## Phần 2 — Lộ trình 7 ngày (13/12 – 19/12/2026)

| Chặng | Ngày | Nhiệm vụ của Long | Sản phẩm nộp kiểm tra cho GVHD |
| :--- | :---: | :--- | :--- |
| **Chặng 1: Cài đặt & Dùng thử** | **13/12** | Làm theo tệp `01_...`: kéo code từ GitHub, cài môi trường `.venv`, chạy `app.py` (`http://127.0.0.1:5000`), thử đủ 5 tab + nạp tiện ích `extension\` + chạy `predict.py`. Đọc hết tệp `02_...` và làm **Câu 1–5**. | 02 ảnh chụp Web + Tiện ích chạy trên máy Windows + câu trả lời Câu 1–5. |
| **Chặng 2: Dữ liệu & Chuyển chữ thành số** | **14–15/12** | Mở xem `prepare_dataset.py`, `feature_extraction.py` và đối chiếu với Tab 1 (`Giải phẫu URL` & `Bảng 24 đặc trưng`) trên Web. Làm **Câu 6–19**. | Câu trả lời Câu 6–19 (tự giải thích bằng lời văn của em, không chép nguyên văn). |
| **Chặng 3: Học máy & Giải thích Zero-Blackbox** | **16/12** *(Kiểm tra tiến độ)* | Mở xem `models.py`, `train_model.py`, `predict.py` và Tab 5 (`Minh bạch Mô hình & Đối chứng`) trên Web. Làm **Câu 20–34**. | Nộp toàn bộ câu trả lời Câu 1–34 để thầy kiểm tra tiến độ giữa kỳ ngày 16/12. |
| **Chặng 4: Thực nghiệm ≥ 30 học sinh** | **17–18/12** | Chuẩn bị bộ 12–15 đường dẫn mô phỏng an toàn (không dùng link độc hại thật), tổ chức khảo sát ẩn danh 15 phút trên tối thiểu **30 học sinh THPT** (trước và sau khi xem giải thích tiếng Việt của SafeLink VN). | Bảng tổng hợp kết quả trước–sau của ≥ 30 học sinh + minh chứng phiếu khảo sát. |
| **Chặng 5: Nhật ký, Báo cáo & Tập bảo vệ** | **19/12** | Hoàn thiện `03_...`, `04_...`, đẩy cập nhật sạch (nếu có) lên GitHub đạt `pytest 6/6`, tập trình bày trọn bài nói 5–7 phút và trả lời phản biện (Câu 35–36). | Trọn bộ hồ sơ & bài trình bày sẵn sàng nộp ngày **20/12/2026**. |

---

## Phần 3 — 36 Câu hỏi Truy vết Toàn bộ Luồng dữ liệu

> **Cách làm bài:** Mỗi câu trả lời ngắn gọn **2–4 dòng** bằng cách hiểu của chính em, ghi rõ tên hàm/tệp hoặc con số quan sát được để chứng minh em đã tự kiểm tra thật.

### Nhóm 1 — Bài toán gốc & Kiến trúc ngoại tuyến (Câu 1–5)
*Tra cứu: `README.md`, `02_KIEN_THUC_NEN_TANG_AI_SAFELINKVN.md` (Phần 1), Tab 1–3 trên `http://127.0.0.1:5000`*

1. Khi người dùng bấm vào một đường dẫn lạ để kiểm tra (hoặc dùng công cụ tải nội dung trang đích về quét), những rủi ro nào có thể xảy ra ngay lập tức?
2. Danh sách đen trực tuyến (*Tin Nhiệm Mạng*, *Chống Lừa Đảo*) có ưu điểm gì và **2 nhược điểm cốt lõi** nào mà SafeLink VN giải quyết được?
3. "Chạy ngoại tuyến 100%" trong SafeLink VN cụ thể là làm những gì và **không làm** những gì (về kết nối mạng, phân giải DNS, quyền của `extension/manifest.json`)?
4. Tại sao hệ thống không chỉ in ra 1 chữ `"Nguy hiểm"` hoặc `"An toàn"` mà bắt buộc phải giải thích từng dấu hiệu bằng tiếng Việt?
5. Em hãy tự lấy 1 ví dụ URL giả mạo ngân hàng Việt Nam và 1 ví dụ URL bài báo chính thống nhắc tên ngân hàng đó; chỉ ra bằng mắt thường đâu là điểm khác biệt lớn nhất giữa 2 đường dẫn này.

---

### Nhóm 2 — Luồng Dữ liệu đầu vào & Chống rò rỉ (Câu 6–11)
*Tra cứu: `prepare_dataset.py`, `data/PROVENANCE.md`, `data/dataset_manifest.json`, `02_KIEN_THUC_NEN_TANG_AI_SAFELINKVN.md` (Phần 4.2)*

6. Bộ dữ liệu gốc **PhiUSIIL** trên UCI ban đầu có 54 đặc trưng lấy từ cả URL lẫn mã nguồn HTML. Đề tài mình đã lọc và giữ lại phần nào? Vì sao phải làm vậy?
7. Sau khi làm sạch dữ liệu huấn luyện, hệ thống còn **15.877 URL thuộc 9.464 tên miền**. Tại sao phải xóa URL trùng lặp và xử lý các URL bị "xung đột nhãn" (cùng một đường dẫn nhưng vừa ghi `0` vừa ghi `1`)?
8. Trong dữ liệu thực tế, nếu gần 100% link an toàn dùng `https://` còn đa số link lừa đảo dùng `http://`, mô hình học máy sẽ học nhầm "mẹo gian" (*Shortcut Bias*) gì? Kiểm tra trong `data/dataset_manifest.json` xem độ lệch `HTTPS` của `urls.csv` là bao nhiêu?
9. Giả sử 1 tên miền lừa đảo `vcb-login-24h.xyz` tạo ra 50 đường dẫn con (`/a`, `/b`, ...). Nếu chia ngẫu nhiên 80% học – 20% thi (*random split*) thì điều gì xảy ra với điểm kiểm tra?
10. **`StratifiedGroupKFold` (5 phần theo tên miền đăng ký gốc `eTLD+1`)** giải quyết lỗi ở câu 9 như thế nào? Tại sao vừa cần *Stratified* (phân tầng) vừa cần *Group* (theo nhóm)?
11. Ngoài `15.877` URL trong `data/urls.csv`, tại sao đề tài phải tạo thêm tập kiểm thử ngữ cảnh Việt Nam `data/vn_eval.csv` (**1.022 URL / 700 tên miền**)? Tập này dùng để huấn luyện hay chỉ dùng để kiểm tra độc lập (có bao nhiêu tên miền trùng với `urls.csv`)?

---

### Nhóm 3 — Biến CHỮ thành SỐ: 24 Đặc trưng & Char N-gram (Câu 12–19)
*Tra cứu: `feature_extraction.py`, Tab 1 trên Web (`Bảng 24 đặc trưng` & `Giải phẫu URL`), ảnh `figures/data_pipeline_vi_du_that.png`*

12. Máy tính không hiểu nghĩa của chữ mà chỉ tính toán được trên số. Khi đưa đường dẫn `https://baomat.vietcombank-xacthuc.com.vn/dang-nhap?id=99` vào `inspect_url_anatomy` trong `feature_extraction.py`, chương trình tách nó thành các phần nào?
13. Nếu một lập trình viên tách tên miền gốc bằng cách đơn giản là *"lấy 2 phần cuối tính từ dấu chấm"*, chuyện gì sẽ xảy ra với `thptthuanhoa.edu.vn` và `dichvucong.gov.vn`? **Public Suffix List (PSL)** (`tldextract` ngoại tuyến) sửa lỗi này ra sao?
14. Mở `feature_extraction.py` và giải thích ý nghĩa thực tế của 6 đặc trưng sau (ghi rõ thuộc nhóm 16 đặc trưng chung hay 8 đặc trưng Việt Nam):
    - `subdomain_count`, `has_punycode`, `uses_shortener`
    - `brand_in_host_wrong_domain`, `brand_in_path_with_action`, `host_entropy`
15. Đặc trưng `brand_typosquat_similarity` (độ giống thương hiệu khi viết lệch kiểu `v1etcombank`, `viette1`) và `fake_gov_edu_pattern` bắt lỗi kẻ xấu theo nguyên tắc nào?
16. **Char N-gram (3–5 ký tự)** là gì? Em hãy tự tách tay 5 mảnh 3-ký-tự đầu tiên của chuỗi `vcb-xacthuc.xyz`. Vì sao trước khi tách Char N-gram hệ thống phải **cắt bỏ `http://` và `https://`**?
17. **TF-IDF** biến các mảnh 3–5 ký tự thành con số bằng cách nào? Tại sao một mảnh xuất hiện ở hầu hết mọi URL (như `.co`, `com`) lại có điểm TF-IDF thấp, còn mảnh đặc trưng như `xac`, `xyz` lại có trọng số phân biệt rõ hơn?
18. Trước khi đưa 24 đặc trưng số vào Hồi quy Logistic, tại sao phải qua bước **chuẩn hóa thang đo (`StandardScaler`)**? Điều gì xảy ra nếu giữ nguyên `url_length = 120` đứng cạnh `host_is_ip = 1`?
19. Cuối quá trình trích xuất, một đường dẫn ban đầu (1 dòng chữ) đã biến thành dữ liệu có dạng gì trước khi đưa vào mô hình học máy? (Mô tả rõ 2 khối ghép lại và nhãn đáp án $y$.)

---

### Nhóm 4 — Mô hình HỌC như thế nào & Đối chứng 8 mô hình (Câu 20–26)
*Tra cứu: `models.py`, `train_model.py`, `reports/latest_evaluation.json`, Tab 5 trên Web (`Minh bạch Mô hình & Đối chứng`), ảnh `figures/huong_dan_quy_trinh_ai.png`*

20. Trong học có giám sát (*Supervised Learning*), "học" thực chất là quá trình mô hình tự điều chỉnh tham số gì để cực tiểu hóa cái gì?
21. Với **Hồi quy Logistic**, sau khi huấn luyện xong, thứ mô hình lưu giữ là gì (`trọng số` $w_i$ và `hệ số chặn` $b$)? Nếu đặc trưng `brand_in_host_wrong_domain` học được trọng số **dương lớn** ($w > 0$), còn `is_vn_official_tld` học được trọng số **âm** ($w < 0$) thì điều đó có ý nghĩa gì?
22. So sánh ngắn gọn **cách học** của 4 họ mô hình khác nhau trong bảng đối chứng:
    - `rule_based_baseline` (luật cứng `if/else` viết tay)
    - `decision_tree` (1 cây quyết định chia nhánh `Nếu – Thì`)
    - `random_forest` & `hist_gradient_boosting` (nhiều cây quyết định phối hợp)
    - `hybrid_vn_char_lr` (Hồi quy Logistic trên 24 đặc trưng + Char N-gram)
23. Tại sao trong 8 mô hình lại có thêm **`majority_baseline`** (luôn đoán 1 nhãn duy nhất)? Nó dùng để chứng minh điều gì?
24. Nhìn vào kết quả đối chứng 5-fold trên `urls.csv`:
    - Chỉ 24 đặc trưng (`logistic_regression`): PR-AUC = **`0,8322`**
    - Chỉ Char N-gram (`char_ngram_lr`): PR-AUC = **`0,9628`**
    - Kết hợp cả hai (`hybrid_vn_char_lr`): PR-AUC = **`0,9667`** (và trên `vn_eval.csv` tăng F1 từ `0,9142` lên `0,9329`)
    Em rút ra kết luận gì từ các con số này? Nếu Char N-gram đã đạt `0,9628`, tại sao vẫn cần giữ 24 đặc trưng Việt Nam?
25. Tại sao `random_forest` (`0,9221`) và `hist_gradient_boosting` (`0,9287`) thường mạnh trên dữ liệu bảng, nhưng ở bài toán URL kết hợp thưa (nhiều nghìn mảnh chữ TF-IDF) lại đạt PR-AUC thấp hơn `hybrid_vn_char_lr` (`0,9667`) và cũng nặng hơn khi đưa lên trình duyệt?
26. Giải thích bằng ngôn ngữ đời thường ý nghĩa của các thước đo trong bảng kết quả: **Precision**, **Recall**, **F1-score**, **PR-AUC**, và **Recall tại ngưỡng báo nhầm `FPR = 5%`**. Nếu báo nhầm quá nhiều (`FPR` cao), người dùng sẽ phản ứng thế nào?

---

### Nhóm 5 — Luồng DỰ ĐOÁN, GIẢI THÍCH & CẢNH BÁO 3 MỨC (Câu 27–32)
*Tra cứu: `predict.py`, `app.py`, `scripts/export_web_model.py`, `extension/model_weights.json`, `extension/safelink_engine.js`, Tab 1 trên Web*

27. Khi người dùng dán 1 URL mới vào website `app.py` (hoặc chạy `predict.py`), hãy kể theo đúng thứ tự **5 bước** từ lúc nhận chữ đến lúc trả kết quả xác suất $p$ trên màn hình.
28. Sau khi tính được tổng điểm tuyến tính $z = b + \sum w_i x_i$, **hàm Sigmoid** $\sigma(z)$ làm nhiệm vụ gì để đổi $z$ thành xác suất lừa đảo từ `0%` đến `100%`?
29. Tại sao nói lời giải thích từ Hồi quy Logistic có độ **trung thực 100%** (*Zero-Blackbox*) với quyết định của mô hình? Đóng góp của từng đặc trưng (hoặc từng cụm ký tự) được tính bằng công thức nào và sai số cộng lại là bao nhiêu?
30. Nếu Hồi quy Logistic đã tự giải thích được rồi, **Cây quyết định phụ (tối đa 5 mức rẽ nhánh)** sinh ra để làm thêm việc gì? Độ khớp của cây phụ với mô hình chính là bao nhiêu (`77,28%`), và khi hai nhánh **không đồng thuận** thì hệ thống xử lý ra sao?
31. Tại sao hệ thống không dùng 1 ngưỡng cứng `50%` mà chia làm **3 mức** với 2 ngưỡng hiệu chỉnh Split Conformal 95% (`τ_low = 0,3695` và `τ_high = 0,6770`)? Vùng giữa *"Cần kiểm tra thêm"* (`Abstain`) có lợi ích gì?
32. Tệp `model.joblib` chạy ở Python nặng **`~7 MB`**, nhưng tiện ích trình duyệt Chrome/Edge chỉ cần tệp `extension/model_weights.json` nặng **`81,0 KB`** mà không cần cài Python. Mở xem cấu trúc JSON đó (hoặc `scripts/export_web_model.py`) để chỉ ra tệp `81,0 KB` thực chất chỉ lưu những thành phần nào?

---

### Nhóm 6 — Kiểm thử khắc nghiệt, Giới hạn trung thực & Thực nghiệm ≥ 30 học sinh (Câu 33–36)
*Tra cứu: `reports/latest_evaluation.json`, `tests/test_safelink.py`, `02_KIEN_THUC_NEN_TANG_AI_SAFELINKVN.md` (Phần 4.3–4.4), Tab 5 trên Web*

33. Phân biệt **12 tình huống biên** (*Stress Suite*) và **6 tình huống đối kháng** (*Adversarial Suite*). Em hãy nêu 2 ví dụ tình huống đối kháng mà mô hình cơ sở bỏ lọt nhưng `hybrid_vn_char_lr` chặn được (ví dụ chữ `'і'` / `'о'` tiếng Nga).
34. Kể chính xác **4 trường hợp** mà SafeLink VN **không thể** tự kết luận chỉ từ chuỗi URL (trang giả mạo trên Google Forms/lưu trữ hợp pháp, web thật bị chiếm quyền, tên miền mới cấu trúc trung tính, link rút gọn chưa giải mã đích). Nếu giám khảo hỏi *"Hệ thống không xử lý được 4 trường hợp này thì còn giá trị gì?"*, em sẽ trả lời thế nào?
35. Trong buổi thực nghiệm trên **tối thiểu 30 học sinh THPT** (12–15 đường dẫn trước và sau khi xem giải thích SafeLink VN), cần tổ chức thế nào để bảo đảm **an toàn** (không bấm link độc hại thật), **ẩn danh** và **khách quan** (không gợi ý đáp án)?
36. Em sẽ thu thập và tính những chỉ số nào từ bài thực nghiệm ≥ 30 học sinh để chứng minh phần giải thích tiếng Việt thực sự giúp các bạn nâng cao khả năng tự phát hiện link lừa đảo?
