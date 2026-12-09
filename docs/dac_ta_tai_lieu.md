

## MỤC LỤC

- [NHẬN XÉT](#nhận-xét)
- [BẢNG PHÂN CÔNG NHIỆM VỤ NHÓM](#bảng-phân-công-nhiệm-vụ-nhóm)
- [CHƯƠNG 1. TỔNG QUAN](#chương-1-tổng-quan)
  - [1.1. Lý do chọn đề tài](#11-lý-do-chọn-đề-tài)
  - [1.2. Mục tiêu của đề tài](#12-mục-tiêu-của-đề-tài)
  - [1.3. Giới hạn và phạm vi đề tài](#13-giới-hạn-và-phạm-vi-đề-tài)
  - [1.4. Kết quả dự kiến đạt được](#14-kết-quả-dự-kiến-đạt-được)
- [CHƯƠNG 2. KIẾN THỨC NỀN TẢNG](#chương-2-kiến-thức-nền-tảng)
  - [2.1. Cơ sở lý thuyết](#21-cơ-sở-lý-thuyết)
  - [2.2. Công cụ sử dụng](#22-công-cụ-sử-dụng)
- [CHƯƠNG 3. PHÂN TÍCH VÀ THIẾT KẾ HỆ THỐNG](#chương-3-phân-tích-và-thiết-kế-hệ-thống)
  - [3.1. Khảo sát hệ thống](#31-khảo-sát-hệ-thống)
  - [3.2. Phân tích hệ thống](#32-phân-tích-hệ-thống)
  - [3.2.6. Thiết kế cơ sở dữ liệu](#326-thiết-kế-cơ-sở-dữ-liệu)
- [CHƯƠNG 4. XÂY DỰNG CHƯƠNG TRÌNH](#chương-4-xây-dựng-chương-trình)
  - [4.1. Công nghệ và môi trường xây dựng](#41-công-nghệ-và-môi-trường-xây-dựng)
  - [4.2. Giao diện chương trình](#42-giao-diện-chương-trình)
  - [4.3. Kiểm thử](#43-kiểm-thử)
- [KẾT LUẬN](#kết-luận)
- [TÀI LIỆU THAM KHẢO](#tài-liệu-tham-khảo)

---


## CHƯƠNG 1. TỔNG QUAN

### 1.1. Lý do chọn đề tài

Trà sữa Đô Đô là chuỗi cửa hàng kinh doanh đồ uống theo mô hình đồng giá và bán mang đi, ra mắt tại miền Bắc từ năm 2021 và hiện đã phát triển hơn 70 cửa hàng trên toàn quốc. Quy mô mở rộng nhanh khiến khối lượng công việc quản lý tại từng cửa hàng — từ bán hàng, kiểm soát nguyên liệu, chăm sóc khách hàng đến thống kê tài chính — ngày càng lớn.

Qua khảo sát thực tế tại cơ sở số 17 Lương Thế Vinh, phường Đại Mỗ, Hà Nội, nhóm nhận thấy cửa hàng vẫn quản lý nhân viên qua tin nhắn, ghi chép tồn kho thủ công bằng sổ sách, chưa có công cụ thống nhất để quản lý khách hàng, đơn hàng và xử lý phản hồi trên các kênh mạng xã hội. Những hạn chế này dễ dẫn tới sai sót, chậm trễ và khó kiểm soát khi quy mô cửa hàng ngày càng tăng.

Xuất phát từ thực tế đó, nhóm lựa chọn đề tài **“Phân tích và thiết kế hệ thống quản lý quán trà sữa”** nhằm vận dụng kiến thức đã học trong học phần Đồ án Hệ thống thông tin để khảo sát, phân tích nghiệp vụ và xây dựng một hệ thống phần mềm hỗ trợ cửa hàng quản lý hoạt động kinh doanh một cách khoa học, chính xác và hiệu quả hơn.

### 1.2. Mục tiêu của đề tài

Đề tài hướng tới xây dựng một hệ thống hỗ trợ giới thiệu, bán sản phẩm và quản lý hoạt động của cửa hàng trà sữa, đảm bảo các mục tiêu sau đối với từng nhóm đối tượng sử dụng:

- **Đối với khách hàng:** có thể tìm kiếm, xem thông tin chi tiết sản phẩm; đặt hàng và lựa chọn phương thức thanh toán phù hợp; tương tác, phản hồi hoặc khiếu nại với cửa hàng.
- **Đối với quản lý và nhân viên:** đăng nhập hệ thống bằng tài khoản được cấp; quản lý nhân viên, sản phẩm, khách hàng, đơn hàng và truyền thông (đăng bài quảng bá, tương tác, xử lý bình luận).
- **Đối với kế toán:** lập bảng lương, thống kê tài chính, thanh toán hóa đơn nhập kho và quyết toán.

Từ đó, hệ thống giúp cửa hàng số hóa các nghiệp vụ đang thực hiện thủ công, giảm sai sót, tiết kiệm thời gian quản lý và nâng cao trải nghiệm của khách hàng.

### 1.3. Giới hạn và phạm vi đề tài

Hệ thống được xây dựng dưới dạng ứng dụng web, phục vụ cho một cơ sở kinh doanh của chuỗi trà sữa Đô Đô, với phạm vi chức năng cụ thể như sau:

**Đối với nhóm Quản lý – Nhân viên, hệ thống cho phép:**
- Quản lý tài khoản
- Quản lý nhân viên
- Quản lý sản phẩm
- Quản lý khách hàng
- Quản lý đơn hàng
- Quản lý truyền thông
- Quản lý nhà cung cấp
- Báo cáo, thống kê

**Đối với Khách hàng, hệ thống cho phép:**
- Xem sản phẩm
- Quản lý giỏ hàng
- Đặt hàng
- Thanh toán
- Tương tác (bình luận, đánh giá, khiếu nại)

Về môi trường triển khai, hệ thống hoạt động trên hệ điều hành Windows, sử dụng trình duyệt Chrome, cơ sở dữ liệu MySQL, và giới hạn trong phạm vi một cửa hàng — chưa xử lý bài toán quản lý đa chi nhánh hay tích hợp các cổng thanh toán trực tuyến của bên thứ ba.

### 1.4. Kết quả dự kiến đạt được

Sau khi hoàn thành đề tài, nhóm dự kiến đạt được các kết quả sau:
- Bộ tài liệu khảo sát và phân tích yêu cầu hệ thống (yêu cầu chức năng, phi chức năng) dựa trên khảo sát thực tế tại cửa hàng.
- Bộ biểu đồ UML mô tả thiết kế hệ thống: biểu đồ use case, biểu đồ hoạt động, biểu đồ trình tự, biểu đồ lớp.
- Thiết kế cơ sở dữ liệu MySQL lưu trữ thông tin tài khoản, nhân viên, khách hàng, sản phẩm, đơn hàng, hóa đơn, bài viết truyền thông và voucher.
- Chương trình demo với giao diện web cho các nhóm chức năng: tài khoản, sản phẩm, giỏ hàng – đặt hàng – thanh toán, quản lý nhân viên/khách hàng/đơn hàng, truyền thông và thống kê.

---

## CHƯƠNG 2. KIẾN THỨC NỀN TẢNG

### 2.1. Cơ sở lý thuyết

#### 2.1.1. Kiến trúc website hiện đại
Hệ thống quản lý quán trà sữa được thiết kế theo mô hình Client – Server, một kiến trúc phổ biến của website hiện đại:
- **Phía Client (trình duyệt):** là phần giao diện mà người dùng nhìn thấy và tương tác trực tiếp, được xây dựng bằng HTML, CSS và JavaScript (thông qua thư viện React.js). Client có nhiệm vụ hiển thị dữ liệu và gửi yêu cầu (request) tới server.
- **Phía Server:** xử lý các nghiệp vụ như đăng nhập, phân quyền, truy vấn cơ sở dữ liệu và trả kết quả (response) về cho client, được xây dựng trên nền tảng framework Laravel.
- **Cơ sở dữ liệu:** lưu trữ toàn bộ dữ liệu của hệ thống (tài khoản, sản phẩm, đơn hàng...), sử dụng hệ quản trị MySQL.

Mô hình này thường được mô tả theo kiến trúc 3 lớp (3-tier): tầng trình diễn (Presentation) phụ trách giao diện, tầng nghiệp vụ (Business Logic) xử lý các quy tắc nghiệp vụ, và tầng dữ liệu (Data) lưu trữ, truy xuất dữ liệu. Việc tách riêng ba tầng giúp hệ thống dễ bảo trì, dễ mở rộng và cho phép nhiều lập trình viên cùng phát triển song song phần giao diện và phần xử lý phía server, hai phần này giao tiếp với nhau chủ yếu qua các API dạng RESTful, trả dữ liệu theo định dạng JSON.

#### 2.1.2. CSS (Cascading Style Sheets)
CSS là ngôn ngữ định kiểu dùng để mô tả cách trình bày của một tài liệu HTML: màu sắc, bố cục (layout), phông chữ, khoảng cách, kích thước... CSS hoạt động dựa trên các bộ chọn (selector) áp dụng thuộc tính định dạng cho từng phần tử HTML, và tuân theo mô hình hộp (box model) gồm nội dung (content), khoảng đệm (padding), viền (border) và lề (margin).

Trong hệ thống, CSS (kết hợp với các tiện ích như Flexbox, Grid) được dùng để xây dựng giao diện web đáp ứng (responsive), đảm bảo trang bán hàng và các trang quản trị hiển thị hợp lý trên nhiều kích thước màn hình khác nhau.

#### 2.1.3. HTML (HyperText Markup Language)
HTML là ngôn ngữ đánh dấu siêu văn bản dùng để xây dựng cấu trúc, nội dung của trang web thông qua hệ thống các thẻ (tag) như tiêu đề, đoạn văn, bảng, biểu mẫu, hình ảnh... HTML kết hợp với CSS để định dạng và với JavaScript để xử lý tương tác, tạo thành bộ ba công nghệ nền tảng của một trang web.

Trong hệ thống, các thẻ HTML ngữ nghĩa (semantic tags) và các biểu mẫu (form) được sử dụng để xây dựng các giao diện đăng nhập, đăng ký, đặt hàng, thanh toán và các trang quản trị sản phẩm, đơn hàng, khách hàng.

### 2.2. Công cụ sử dụng

#### 2.2.1. React.js
React.js là thư viện JavaScript mã nguồn mở do Meta phát triển, dùng để xây dựng giao diện người dùng (UI) theo hướng thành phần (component-based). Mỗi phần giao diện (thanh menu, danh sách sản phẩm, giỏ hàng...) được tách thành các component độc lập, có thể tái sử dụng, giúp mã nguồn dễ quản lý và dễ mở rộng.

React sử dụng cơ chế Virtual DOM để cập nhật giao diện một cách nhanh chóng khi dữ liệu thay đổi, cùng với các Hook (`useState`, `useEffect`...) để quản lý trạng thái và vòng đời của component. Trong hệ thống, React.js được sử dụng để xây dựng phần giao diện phía khách hàng (xem sản phẩm, giỏ hàng, đặt hàng, thanh toán) và giao diện quản trị (quản lý sản phẩm, nhân viên, khách hàng, đơn hàng, truyền thông).

#### 2.2.2. Framework Laravel
Laravel là framework PHP mã nguồn mở, được xây dựng theo mô hình MVC (Model – View – Controller), giúp tách biệt rõ ràng giữa dữ liệu (Model), giao diện (View) và logic xử lý (Controller). Laravel cung cấp sẵn các công cụ mạnh mẽ như Eloquent ORM để thao tác cơ sở dữ liệu, hệ thống định tuyến (routing) linh hoạt, cơ chế xác thực và phân quyền người dùng (authentication/authorization), cùng khả năng xây dựng API RESTful nhanh chóng.

Trong hệ thống, Laravel đóng vai trò phía server (backend): xử lý đăng nhập, phân quyền theo vai trò (quản lý, nhân viên, kế toán, khách hàng), xử lý nghiệp vụ tạo/cập nhật đơn hàng, hóa đơn, sản phẩm, bài viết truyền thông, và cung cấp dữ liệu cho phần giao diện React.js thông qua API.

#### 2.2.3. MySQL
MySQL là hệ quản trị cơ sở dữ liệu quan hệ (RDBMS) mã nguồn mở, sử dụng ngôn ngữ truy vấn SQL để lưu trữ, truy xuất và quản lý dữ liệu theo các bảng có quan hệ với nhau.

Cơ sở dữ liệu của hệ thống được thiết kế trên MySQL với các thực thể chính: `TAI_KHOAN`, `NHAN_VIEN`, `KHACH_HANG`, `SAN_PHAM`, `NHA_CUNG_CAP`, `DON_HANG`, `CHI_TIET_DON_HANG`, `THANH_TOAN`, `BAI_VIET`, `REVIEWS` và `VOUCHERS`, được trình bày chi tiết ở mục 3.2.6 của báo cáo.

---

## CHƯƠNG 3. PHÂN TÍCH VÀ THIẾT KẾ HỆ THỐNG

### 3.1. Khảo sát hệ thống

#### 3.1.1. Tổng quan về hệ thống
- **Đơn vị khảo sát:** Cửa hàng trà sữa Đô Đô.
- **Đơn vị chủ quản:** Công ty TNHH Black Pearl Việt Nam.
- **Trụ sở chính:** Lô A21, ngõ 91 Trần Duy Hưng, Hà Nội.
- **Cơ sở khảo sát:** Số 17 Lương Thế Vinh, phường Đại Mỗ, Hà Nội.
- **Hotline:** 097.696.9086.
- **Website bán hàng:** https://trasuadodo.vn/
- **Mô hình kinh doanh:** Kinh doanh thức uống – trà sữa và các loại đồ uống giải khát. Trà sữa Đô Đô nổi bật trên thị trường nhờ mô hình kinh doanh trà sữa đồng giá và take away (mang đi).
- **Tinh thần thương hiệu:** mong muốn mang lại sự vui vẻ, lạc quan cho khách hàng qua hương vị trà sữa.
- **Hình thức kinh doanh:** bán tại chỗ, kết hợp mang đi và giao hàng trực tuyến qua các ứng dụng như ShopeeFood, GrabFood, beFood...
- **Thời gian hình thành:** ra mắt tại thị trường miền Bắc khoảng năm 2021 với mô hình trà sữa đồng giá take away, nhanh chóng tạo tiếng vang.
- **Quy mô:** đã phát triển hơn 70 cửa hàng trên toàn quốc, ban đầu tập trung ở khu vực miền Bắc (Hà Nội, Hải Phòng, Vĩnh Phúc, Bắc Ninh, Nam Định...), sau đó mở rộng ra nhiều tỉnh thành khác.
- **Cơ cấu tổ chức của một cửa hàng:** 1 quản lý và khoảng 7–8 nhân viên bán hàng, chia 3 ca Sáng – Chiều – Tối, mỗi ca 2 nhân viên (nếu đông có thể 3 nhân viên).

![Hình 3.1. Cửa hàng trà sữa Đô Đô](images/hinh_3_1_cua_hang_dodo.png)  
*Hình 3.1. Cửa hàng trà sữa Đô Đô*

![Hình 3.2. Menu của cửa hàng](images/hinh_3_2_menu.png)  
*Hình 3.2. Menu của cửa hàng*

![Hình 3.3. Một cơ sở khác của Đô Đô](images/hinh_3_3_co_so_khac.png)  
*Hình 3.3. Một cơ sở khác của Đô Đô*

**Quy trình nghiệp vụ hiện tại của cửa hàng gồm ba nhóm chính:**

**a) Quy trình bán hàng**
- Nhân viên thu ngân tiếp nhận order của khách hàng.
- Nếu khách lần đầu mua hoặc chưa biết chọn món, nhân viên giới thiệu sản phẩm best seller hoặc sản phẩm mới. Nếu món khách muốn tạm hết, nhân viên giới thiệu món tương tự hoặc hẹn khách quay lại.
- Nhập món khách order vào máy, xác nhận lại món, áp dụng mã khuyến mãi (nếu có).
- Xin thông tin khách hàng (tên, số điện thoại) để tích điểm, hỏi phương thức thanh toán.
- Sau khi thanh toán, tem được in và dán trên cốc, chuyển vào khu vực pha chế; nhân viên pha chế làm theo tem và đưa ra quầy; nhân viên thu ngân đóng gói và giao cho khách.

**b) Quy trình quản lý nguyên liệu**
- Đầu ca, nhân viên kiểm kê hàng hóa cho khớp với sổ kiểm đồ; nếu lệch số lượng sẽ đối chiếu với ca trước.
- Trong ca, nếu có hàng nhập về, nhân viên kiểm và ghi số lượng vào sổ kiểm đồ.
- Cuối ca, nhân viên kiểm kê, ghi nhận nguyên liệu đã dùng và tính lại số lượng tồn.

**c) Quy trình xử lý khiếu nại**
- Khách hàng phản hồi về chất lượng sản phẩm/dịch vụ, nhân viên tiếp nhận và xử lý.
- Nếu khách chưa thỏa đáng, nhân viên báo lại quản lý để giải quyết nhanh chóng, hợp lý.

#### 3.1.2. Đánh giá hiện trạng

**Hình thức khảo sát:** phỏng vấn trực tiếp tại cơ sở số 17 Lương Thế Vinh, phường Đại Mỗ, Hà Nội, ngày 24/8/2026. Kết quả phỏng vấn quản lý, nhân viên bán hàng được tổng hợp như sau:

**Phỏng vấn quản lý cửa hàng**
- **Người phỏng vấn:** Vũ Bình An
- **Người được phỏng vấn:** Nguyễn Phương Linh
- **Nội dung phỏng vấn:** Nghiệp vụ và công việc của quản lý cửa hàng.

| STT | Câu hỏi | Câu trả lời |
| :---: | :--- | :--- |
| 1 | Công việc thường làm là gì? | Phụ trách quản lý cửa hàng, bàn giao và lên kế hoạch công việc cho nhân viên, thống kê và kiểm tra báo cáo tài chính. |
| 2 | Phân công công việc cho nhân viên theo hình thức nào? | Phân công qua nhóm tin nhắn của cửa hàng trên Messenger. |
| 3 | Quản lý đơn hàng theo hình thức nào? | Qua quầy thu ngân, chỉ có thông tin cơ bản của khách hàng như tên, số điện thoại. |
| 4 | Thống kê, kiểm tra báo cáo tài chính bao lâu một lần? | Khoảng 1 tuần/lần, dựa trên báo cáo Excel do kế toán lập. |
| 5 | Nhân viên gồm bao nhiêu người một ca, quản lý ra sao? | Mỗi ca 2–3 người, chấm công bằng máy quét vân tay, tổng hợp cuối tháng. |
| 6 | Mong muốn gì với hệ thống sắp tới? | Dễ dàng quản lý thông tin khách hàng và quản lý nhân viên. |

**Phỏng vấn nhân viên bán hàng**
- **Người phỏng vấn:** Phan Viết Thế
- **Người được phỏng vấn:** Ngô Ngọc Ánh
- **Nội dung phỏng vấn:** Nghiệp vụ và công việc của nhân viên bán hàng.

| STT | Câu hỏi | Câu trả lời |
| :---: | :--- | :--- |
| 1 | Các sản phẩm tại cửa hàng là gì? | Trà sữa các vị, trà hoa quả...; topping thêm: kem sữa, thạch dừa, trân châu, mochi nếp lạnh... |
| 2 | Khách hàng thuộc đối tượng nào, hay gọi đồ gì? | Học sinh, sinh viên, nhân viên văn phòng; hay gọi series trà sữa Tiramisu và trà sữa cookies. |
| 3 | Cửa hàng bán qua các kênh nào? | Bán tại cửa hàng, Facebook, ShopeeFood, Now, website Trà sữa Đô Đô. |
| 4 | Hiểu biết gì về quản lý nguyên liệu, kiểm soát tồn kho? | Ghi chép lượng nguyên liệu còn lại mỗi ca vào sổ, báo trước khi hết để chuẩn bị kịp; chú ý pha đúng định lượng để tránh lãng phí. |
| 5 | Khách hàng thường thanh toán bằng hình thức gì? | Tiền mặt và chuyển khoản. |
| 6 | Nếu phát hiện chênh lệch giữa thực tế và số liệu, xử lý ra sao? | Kiểm tra lại khu vực lưu trữ, đối chiếu phiếu nhập – xuất; nếu vẫn chênh lệch thì báo quản lý hoặc kế toán kho. |
| 7 | Các quy trình làm việc có khó khăn gì? | Khó theo dõi đơn hàng nhập nếu không được quản lý thông báo; mong hệ thống mới có tính năng kiểm đồ trên phần mềm. |

**Phỏng vấn khách hàng: khảo sát bằng Google Form**

![Biểu mẫu khảo sát Google Form](images/khao_sat_google_form.png)

Qua đánh giá khảo sát thì nhóm nhận về được 35 phản hồi với tỉ lệ nam nữ khá ngang nhau cùng với đó là độ tuổi thường nằm trong 18-22 tuổi, khách hàng hầu như là học sinh sinh viên, đánh giá về đồ uống trải nghiệm về quán cũng rất tích cực chắc hẳn đồ uống khá là ngon. Và kết quả cuối cùng mọi người đều chấp nhận sử dụng 1 web riêng để cập nhật về quán trà sữa.

![Kết quả thống kê khảo sát khách hàng](images/ket_qua_khao_sat.png)

**Từ kết quả khảo sát, nhóm rút ra đánh giá ưu, nhược điểm của hệ thống hiện tại như sau:**

- **Ưu điểm:**
  - Phân chia công việc rõ ràng giữa các bộ phận: mỗi vị trí (quản lý, nhân viên, kế toán) đều có mô tả công việc và nhiệm vụ cụ thể, giảm chồng chéo, dễ kiểm soát quy trình vận hành.
  - Hệ thống theo dõi – báo cáo tài chính khá chặt chẽ: có thống kê, kiểm tra báo cáo theo tháng bằng file Excel, giúp cửa hàng nắm được tình hình thu chi thường xuyên.
  - Có kênh bán hàng đa dạng: ngoài bán trực tiếp còn bán qua Facebook, ShopeeFood, GrabFood, giúp tăng doanh thu và độ nhận diện thương hiệu.
- **Nhược điểm:**
  - Chưa có hệ thống quản lý nhân viên: giao việc qua Messenger nên khó điều phối, không kiểm soát được tiến độ công việc.
  - Quản lý đơn hàng và thông tin khách hàng còn sơ sài.
  - Chưa có hệ thống kiểm soát tồn kho, nguyên liệu: nhân viên tự chép tay lượng nguyên liệu còn lại, không có phần mềm cảnh báo thiếu hàng hay tồn kho cao, dễ sai sót, mất thời gian.
  - Chưa có quy trình tự động hóa xử lý phản hồi khách hàng: quản lý và nhân viên phải lọc, xử lý thủ công từng phản ánh trên Facebook, TikTok.

#### 3.1.3. Xác định yêu cầu hệ thống

Trên cơ sở khảo sát và đánh giá hiện trạng, hệ thống mới cần đáp ứng các yêu cầu chức năng (FR) và phi chức năng sau.

**a) Yêu cầu chức năng**

| Nhóm chức năng | Mã | Mô tả |
| :--- | :--- | :--- |
| Quản lý tài khoản | FR-01 $\rightarrow$ FR-03 | Đăng nhập/Đăng ký; Cập nhật thông tin; Bảo mật tài khoản (tạo/sửa mật khẩu). |
| Quản lý nhân viên | FR-04 $\rightarrow$ FR-06 | Tạo, quản lý tài khoản nhân viên; xem, cập nhật tài khoản; phân quyền nhiệm vụ nhân viên. |
| Quản lý sản phẩm | FR-07 $\rightarrow$ FR-09 | Thêm, sửa, xóa thông tin sản phẩm; quản lý số lượng hàng; quản lý hàng hóa. |
| Quản lý khách hàng | FR-10 $\rightarrow$ FR-13 | Xem thông tin khách hàng; cập nhật tích điểm; khiếu nại khách hàng; cập nhật voucher cho khách. |
| Quản lý đơn hàng | FR-14 | Tạo, cập nhật, hủy đơn hàng. |
| Quản lý truyền thông | FR-15 | Đăng, xóa, sửa bài viết. |
| Quản lý nhà cung cấp | FR-16 | Thêm, sửa, xóa nhà cung cấp. |
| Báo cáo – Thống kê | FR-17 | Báo cáo doanh thu ngày. |
| Quản lý đặt hàng (khách hàng) | FR-18 $\rightarrow$ FR-21 | Tìm kiếm, xem chi tiết sản phẩm; thêm/xóa sản phẩm trong giỏ; chỉnh sửa thông tin giao hàng; theo dõi tình trạng đơn hàng. |
| Quản lý thanh toán | FR-22 | Lựa chọn phương thức thanh toán, xác nhận đặt hàng. |
| Quản lý tương tác | FR-23, FR-24 | Tương tác với sản phẩm/bài đăng bằng bình luận; khiếu nại, phản ánh chất lượng dịch vụ. |

**b) Yêu cầu phi chức năng**
- **Hiệu năng:** thời gian phản hồi $\le 5$ giây; hỗ trợ tối thiểu 100 người dùng đồng thời.
- **Bảo mật:** đăng nhập bằng tài khoản/mật khẩu; mật khẩu được mã hóa; phân quyền truy cập; sao lưu dữ liệu định kỳ.
- **Độ tin cậy:** hoạt động theo giờ làm việc của cửa hàng; không mất dữ liệu khi mất điện.
- **Khả năng sử dụng:** giao diện thân thiện dễ sử dụng.
- **Khả năng mở rộng:** hỗ trợ nhiều chi nhánh; dễ tích hợp thanh toán online.
- **Khả năng bảo trì:** mã nguồn có chú thích rõ ràng, thiết kế theo chuẩn hướng đối tượng (OOP), dễ nâng cấp.

#### 3.1.4. Kế hoạch thực hiện
Nhóm xây dựng kế hoạch thực hiện đề tài theo các bước sau:
- **Bước 1 – Khảo sát:** khảo sát thực tế và phỏng vấn trực tiếp quản lý, nhân viên tại cơ sở số 17 Lương Thế Vinh, phường Đại Mỗ, Hà Nội (ngày 24/8/2026); khảo sát ý kiến khách hàng qua bảng hỏi trực tuyến.
- **Bước 2 – Phân tích yêu cầu:** tổng hợp kết quả khảo sát, xác định yêu cầu chức năng, phi chức năng, xác định tác nhân và danh sách use case.
- **Bước 3 – Thiết kế hệ thống:** xây dựng biểu đồ use case, biểu đồ hoạt động, biểu đồ trình tự, biểu đồ lớp và thiết kế cơ sở dữ liệu.
- **Bước 4 – Xây dựng chương trình:** lập trình giao diện, xử lý nghiệp vụ phía server và cơ sở dữ liệu.
- **Bước 5 – Kiểm thử và hoàn thiện báo cáo:** kiểm thử các chức năng chính, tổng hợp và hoàn thiện tài liệu báo cáo.

---

### 3.2. Phân tích hệ thống

#### 3.2.1. Xác định các tác nhân (Actor) và chức năng (Usecase)
Hệ thống có 3 nhóm tác nhân chính: **Quản lý**, **Nhân viên** và **Khách hàng**. Quản lý có toàn quyền trên hệ thống; Nhân viên được phân quyền một phần nghiệp vụ của Quản lý; Khách hàng sử dụng các chức năng đặt hàng, thanh toán và tương tác.

**Dành cho Quản lý / Nhân viên (nếu được phân quyền):**
- **Chức năng 1 – Quản lý tài khoản:** đăng nhập; cập nhật thông tin; bảo mật tài khoản (tạo/sửa mật khẩu).
- **Chức năng 2 – Quản lý sản phẩm:** thêm, sửa, xóa thông tin sản phẩm; quản lý số lượng hàng, quản lý hàng hóa.
- **Chức năng 3 – Quản lý khách hàng:** xem thông tin khách hàng; cập nhật tích điểm; xử lý khiếu nại; cập nhật voucher cho khách.
- **Chức năng 4 – Quản lý nhân viên:** tạo, quản lý tài khoản nhân viên; xem, cập nhật tài khoản; quản lý ca làm, phân quyền nhiệm vụ.
- **Chức năng 5 – Quản lý truyền thông:** đăng, xóa, sửa bài; quản lý bình luận, phản hồi.
- **Chức năng 6 – Quản lý đơn hàng:** tạo, cập nhật, hủy đơn hàng.
- **Chức năng 7 – Báo cáo - Thống kê:** thống kê doanh thu, đơn hàng, sản phẩm, nhiệm vụ.
- **Chức năng 8 – Quản lý nhà cung cấp:** Thêm, sửa, xoá các nhà cung cấp cho cửa hàng.

**Dành cho Khách hàng:**
- **Chức năng 1 – Xem sản phẩm:** Tìm kiếm sản phẩm theo tên/danh mục; xem thông tin chi tiết, hình ảnh và giá sản phẩm; xem danh sách đánh giá/bình luận của khách hàng về sản phẩm.
- **Chức năng 2 – Quản lý giỏ hàng:** Thêm sản phẩm vào giỏ hàng (kèm tùy chọn số lượng, ghi chú topping/đường/đá); xem danh sách món trong giỏ; cập nhật số lượng hoặc xóa sản phẩm khỏi giỏ hàng.
- **Chức năng 3 – Đặt hàng:** Tiến hành tạo đơn hàng từ giỏ; chỉnh sửa thông tin người nhận và địa chỉ giao hàng; nhắn tin/ghi chú với cửa hàng; theo dõi trạng thái đơn hàng (đang chuẩn bị, đang giao...); hủy đơn hàng khi chưa xử lý.
- **Chức năng 4 – Thanh toán:** Áp dụng mã giảm giá/voucher ưu đãi; lựa chọn các hình thức thanh toán (tiền mặt khi nhận hàng, chuyển khoản ngân hàng, quét thẻ, ví điện tử) và hoàn tất giao dịch.
- **Chức năng 5 – Tương tác:** Gửi đánh giá và bình luận về sản phẩm đã mua; chỉnh sửa hoặc xóa đánh giá cá nhân; gửi phản hồi, khiếu nại về chất lượng dịch vụ của quán.

#### 3.2.2. Biểu đồ UseCase

##### 3.2.2.1. Biểu đồ UseCase tổng quát
![Biểu đồ UseCase tổng quát](images/uc_tong_quat.png)

##### 3.2.2.2. Biểu đồ UseCase chi tiết và kịch bản

###### 3.2.2.2.1. Nhân viên
![Biểu đồ UseCase chi tiết Nhân viên](images/uc_nhan_vien.png)

**a) Usecase Tài khoản**
![Usecase Tài khoản](images/uc_nv_tai_khoan.png)

*Bảng đặc tả chức năng Đăng nhập:*

| Mục | Nội dung |
| :--- | :--- |
| **Tên UC** | Đăng nhập |
| **Actor** | Nhân viên, quản lý |
| **Mô tả UC** | Cho phép nhân viên đăng nhập hệ thống bằng cách đăng nhập tài khoản và mật khẩu mà quản lý cấp. |
| **Tiền điều kiện** | Nhân viên chọn chức năng "Đăng nhập" từ giao diện hệ thống. Nhân viên đã được cấp tài khoản trong hệ thống. |
| **Luồng sự kiện chính** | 1. Hệ thống hiển thị form đăng nhập và yêu cầu người dùng nhập tài khoản, password.<br>2. Hệ thống kiểm tra tính xác thực của thông tin người dùng có hợp lệ hay không.<br>3. Hệ thống thông báo đăng nhập thành công và chuyển hướng đến trang chức năng. |
| **Luồng sự kiện phụ** | Hệ thống thông báo nhập username, password không đúng. Yêu cầu người dùng nhập lại. |

**b) Usecase Quản lý sản phẩm**
![Usecase Quản lý sản phẩm](images/uc_nv_san_pham.png)

*Bảng đặc tả chức năng Thêm sản phẩm:*

| Mục | Nội dung |
| :--- | :--- |
| **Tên UC** | Thêm sản phẩm |
| **Actor** | Nhân viên, quản lý |
| **Mô tả UC** | Quản lý, Nhân viên có thể đăng nhập vào hệ thống và thêm mới một sản phẩm. |
| **Tiền điều kiện** | Quản lý, Nhân viên phải đăng nhập vào hệ thống và có yêu cầu được thêm một sản phẩm mới. |
| **Luồng sự kiện chính** | 1. Hệ thống hiển thị trang chủ.<br>2. Chọn “Quản lý sản phẩm”.<br>3. Sau khi chọn “Thêm sản phẩm”, hệ thống sẽ chuyển hướng nhân viên đến mục thêm sản phẩm.<br>4. Trong mục thêm sản phẩm này nhân viên phải điền đầy đủ thông tin hệ thống yêu cầu như (mã sản phẩm, tên sản phẩm, danh mục, giá nhập, giá bán, số lượng, nhà cung cấp, mô tả và trạng thái...).<br>5. Nếu thành công: Sản phẩm mới sẽ được thêm vào cơ sở dữ liệu và cập nhật lại hệ thống, hệ thống sẽ hiển thị ”Thêm thành công”. |
| **Luồng sự kiện phụ** | Không thành công: Hệ thống sẽ báo lỗi hiển thị “Thêm không thành công”, và yêu cầu nhập lại. Nếu nhập sai hay thiếu trường nào cũng hiển thị lỗi ngay ở trường đó và yêu cầu Nhân viên nhập lại. |

*Bảng đặc tả chức năng Sửa sản phẩm:*

| Mục | Nội dung |
| :--- | :--- |
| **Tên UC** | Sửa sản phẩm |
| **Actor** | Nhân viên, quản lý |
| **Mô tả UC** | Nhân viên có thể đăng nhập vào hệ thống và sửa sản phẩm của cửa hàng. |
| **Tiền điều kiện** | Nhân viên phải đăng nhập vào hệ thống và có yêu cầu sửa lại sản phẩm của cửa hàng. |
| **Luồng sự kiện chính** | 1. Hệ thống hiển thị trang chủ.<br>2. Nhân viên chọn “Quản lý sản phẩm”.<br>3. Chọn một sản phẩm cần sửa, hệ thống sẽ điều hướng nhân viên đến mục sửa sản phẩm.<br>4. Trong mục sửa sản phẩm sẽ có thông tin của sản phẩm muốn sửa (mã sản phẩm, tên sản phẩm, danh mục, giá nhập, giá bán, số lượng, nhà cung cấp, mô tả và trạng thái...).<br>5. Nhân viên sửa thông tin mình muốn.<br>6. Sau khi sửa lại thông tin, Nhân viên ấn “Cập nhật”, hệ thống sẽ kiểm tra tất cả các thông tin.<br>7. Nếu thành công: Sản phẩm sẽ được cập nhật lại trong cơ sở dữ liệu và hiển thị lên hệ thống, hệ thống hiển thị “Sửa thành công”. |
| **Luồng sự kiện phụ** | Không thành công: Hệ thống sẽ báo lỗi hiển thị “Sửa không thành công”, và yêu cầu nhập lại. Nếu nhập sai hay thiếu trường nào cũng hiển thị lỗi ngay ở trường đó và yêu cầu Nhân viên nhập lại. |

*Bảng đặc tả chức năng Xóa sản phẩm:*

| Mục | Nội dung |
| :--- | :--- |
| **Tên UC** | Xóa sản phẩm |
| **Actor** | Nhân viên, quản lý |
| **Mô tả UC** | Nhân viên có thể xóa một sản phẩm không còn sử dụng nữa. |
| **Tiền điều kiện** | Nhân viên phải đăng nhập vào hệ thống và kiểm tra sản phẩm không dùng nữa thì có thể xóa đi. |
| **Luồng sự kiện chính** | 1. Nhân viên vào hệ thống chọn mục “Quản lý sản phẩm”.<br>2. Chọn sản phẩm muốn xóa.<br>3. Nhân viên thực hiện xóa sản phẩm, hệ thống sẽ hiển thị xác nhận rằng nhân viên có chắc chắn muốn xóa sản phẩm này không.<br>4. Nếu “Đồng ý” thì hệ thống sẽ xóa bỏ sản phẩm ra khỏi cơ sở dữ liệu và cập nhật lại hệ thống, hệ thống hiển thị “Xóa thành công”.<br>5. Nếu “Không đồng ý” thì hộp thoại sẽ được tắt và hệ thống giữ nguyên không thay đổi. |
| **Luồng sự kiện phụ** | Nếu xóa thất bại thì hệ thống sẽ báo lỗi. |

*Bảng đặc tả chức năng Quản lý hàng hóa:*

| Mục | Nội dung |
| :--- | :--- |
| **Tên UC** | Quản lý hàng hóa |
| **Actor** | Nhân viên, quản lý |
| **Mô tả UC** | Nhân viên có thể quản lý được hàng hóa của cửa hàng của mình. |
| **Tiền điều kiện** | Nhân viên phải đăng nhập vào hệ thống và yêu cầu quản lý hàng hóa cửa hàng. |
| **Luồng sự kiện chính** | 1. Hệ thống hiển thị trang chủ.<br>2. Nhân viên chọn “Quản lý sản phẩm”.<br>3. Chọn mục quản lý hàng hóa, hệ thống sẽ điều hướng nhân viên đến mục quản lý hàng hóa.<br>4. Trong mục quản lý hàng hóa bao gồm các chức năng: “thêm, sửa, xóa sản phẩm, xem danh sách và chi tiết sản phẩm; quản lý tồn kho và danh mục.”<br>5. Khi chỉnh sửa thông tin, nhân viên cập nhật lại các thông tin và nhấn “Cập nhật”. Hệ thống sẽ kiểm tra toàn bộ dữ liệu.<br>6. Nếu thành công: Sản phẩm sẽ được cập nhật lại trong cơ sở dữ liệu và hiển thị lên hệ thống, hệ thống hiển thị “Cập nhật thành công”. |
| **Luồng sự kiện phụ** | Không thành công: Hệ thống sẽ báo lỗi hiển thị “Cập nhật không thành công”, và yêu cầu nhập lại. |

**c) Usecase Quản lý hóa đơn**
![Usecase Quản lý hóa đơn](images/uc_nv_hoa_don.png)

*Bảng đặc tả chức năng Tạo hóa đơn:*

| Mục | Nội dung |
| :--- | :--- |
| **Tên UC** | Tạo hóa đơn |
| **Actor** | Nhân viên, quản lý |
| **Mô tả UC** | Nhân viên đăng nhập vào hệ thống và tạo mới hóa đơn bán hàng bằng cách chọn khách hàng, thêm sản phẩm, xác nhận số lượng và lưu hóa đơn vào hệ thống. |
| **Tiền điều kiện** | Nhân viên phải đăng nhập vào hệ thống và yêu cầu tạo hóa đơn cho khách hàng. |
| **Luồng sự kiện chính** | 1. Hệ thống hiển thị trang chủ.<br>2. Nhân viên chọn “Quản lý hóa đơn”.<br>3. Sau khi chọn “Tạo hóa đơn”, hệ thống sẽ chuyển hướng nhân viên đến mục tạo hóa đơn.<br>4. Tại giao diện tạo hóa đơn, nhân viên thực hiện: Chọn khách hàng; Tìm và thêm sản phẩm vào hóa đơn; Nhập số lượng cho từng sản phẩm; Kiểm tra lại thông tin hóa đơn.<br>5. Nhân viên nhấn “Lưu” để hoàn tất. Nếu thành công: Hóa đơn sẽ được ghi vào cơ sở dữ liệu và hệ thống hiển thị thông báo “Tạo hóa đơn thành công”. |
| **Luồng sự kiện phụ** | Không thành công: Hệ thống sẽ báo lỗi hiển thị “Tạo hóa đơn không thành công”, và yêu cầu nhập lại. Nếu nhập sai hay thiếu trường nào cũng hiển thị lỗi ngay ở trường đó và yêu cầu Nhân viên nhập lại. |

*Bảng đặc tả chức năng Cập nhật hóa đơn:*

| Mục | Nội dung |
| :--- | :--- |
| **Tên UC** | Cập nhật hóa đơn |
| **Actor** | Nhân viên, quản lý |
| **Mô tả UC** | Cho phép nhân viên chỉnh sửa thông tin hóa đơn. |
| **Tiền điều kiện** | Nhân viên đăng nhập vào hệ thống và chọn chức năng "Chỉnh sửa hóa đơn" từ giao diện tài khoản. |
| **Luồng sự kiện chính** | 1. Hệ thống hiển thị trang chủ.<br>2. Nhân viên chọn “Quản lý hóa đơn”.<br>3. Sau khi chọn “Cập nhật hóa đơn”, hệ thống sẽ chuyển hướng nhân viên đến mục cập nhật hóa đơn.<br>4. Hệ thống hiển thị form quản lý hóa đơn bao gồm các trường (mã hóa đơn, ngày lập, tên khách hàng, địa chỉ, số điện thoại, danh sách sản phẩm, tổng tiền...).<br>5. Nhân viên chọn một trường để sửa và sửa lại thông tin trường đó.<br>6. Sau khi chọn “Lưu”, hệ thống sẽ lưu thông tin hóa đơn mới vào cơ sở dữ liệu và hiển thị thông báo lưu thành công. |
| **Luồng sự kiện phụ** | Hệ thống hiển thị lưu thất bại nếu thông tin sai với quy định. |

*Bảng đặc tả chức năng Hủy đơn hàng:*

| Mục | Nội dung |
| :--- | :--- |
| **Tên UC** | Hủy đơn hàng |
| **Actor** | Nhân viên, quản lý |
| **Mô tả UC** | Cho phép nhân viên hủy đơn hàng. |
| **Tiền điều kiện** | Nhân viên đăng nhập vào hệ thống và chọn chức năng "Hủy đơn hàng" từ giao diện tài khoản. |
| **Luồng sự kiện chính** | 1. Hệ thống hiển thị trang chủ.<br>2. Nhân viên chọn “Quản lý hóa đơn”.<br>3. Sau khi chọn “Hủy đơn hàng”, hệ thống sẽ chuyển hướng nhân viên đến mục hủy đơn hàng.<br>4. Hệ thống hiển thị form quản lý hóa đơn bao gồm các trường (mã hóa đơn, ngày lập, tên khách hàng, địa chỉ, số điện thoại, danh sách sản phẩm, tổng tiền...).<br>5. Nhân viên chọn hóa đơn cần hủy và nhấn “Hủy đơn”.<br>6. Hệ thống xác nhận hành động và, nếu đồng ý, cập nhật trạng thái hóa đơn là đã hủy. |
| **Luồng sự kiện phụ** | Không thành công: Hệ thống sẽ báo lỗi hiển thị “Hủy không thành công”, và yêu cầu nhập lại. |

**d) Usecase Quản lý truyền thông**
![Usecase Quản lý truyền thông](images/uc_nv_truyen_thong.png)

*Bảng đặc tả chức năng Đăng bài viết:*

| Mục | Nội dung |
| :--- | :--- |
| **Tên UC** | Đăng bài viết |
| **Actor** | Nhân viên, quản lý |
| **Mô tả UC** | Nhân viên bán hàng có thể đăng nhập vào hệ thống và đăng một bài viết mới. |
| **Tiền điều kiện** | Nhân viên bán hàng phải đăng nhập vào hệ thống và có yêu cầu được thêm bài viết. |
| **Luồng sự kiện chính** | 1. Hệ thống hiển thị trang chủ.<br>2. Nhân viên bán hàng chọn “Quản lý truyền thông”.<br>3. Sau khi ấn “Đăng bài viết”, hệ thống sẽ chuyển nhân viên đến mục đăng bài viết.<br>4. Tại giao diện này, nhân viên nhập đầy đủ các trường thông tin mà hệ thống yêu cầu (tiêu đề, nội dung, hình ảnh, mô tả...).<br>5. Sau khi hoàn tất thông tin, nhân viên nhấn “Đăng”. Hệ thống sẽ thực hiện kiểm tra tính hợp lệ của tất cả các trường dữ liệu.<br>6. Nếu thành công: Bài viết được lưu vào cơ sở dữ liệu và hiển thị trong danh sách bài viết truyền thông. |
| **Luồng sự kiện phụ** | Nếu không thành công: Hệ thống thông báo lỗi và yêu cầu nhân viên kiểm tra và bổ sung thông tin. |

*Bảng đặc tả chức năng Chỉnh sửa bài viết:*

| Mục | Nội dung |
| :--- | :--- |
| **Tên UC** | Chỉnh sửa bài viết |
| **Actor** | Quản lý |
| **Mô tả UC** | Nhân viên bán hàng có thể đăng nhập vào hệ thống và sửa một bài viết của nhân viên khác. |
| **Tiền điều kiện** | Nhân viên bán hàng phải đăng nhập vào hệ thống và có yêu cầu sửa lại thông tin cho bài viết. |
| **Luồng sự kiện chính** | 1. Hệ thống hiển thị trang chủ.<br>2. Nhân viên chọn “Quản lý truyền thông”.<br>3. Chọn một bài viết cần sửa, hệ thống sẽ điều hướng nhân viên bán hàng đến mục sửa bài viết. |
| **Luồng sự kiện phụ** | Không thành công: website sẽ báo lỗi và hiển thị “Sửa không thành công”, yêu cầu nhân viên bán hàng nhập lại. Nếu nhập sai hay thiếu trường nào cũng phải hiển thị lỗi ngay ở trường đó và yêu cầu nhân viên bán hàng nhập lại. |

*Bảng đặc tả chức năng Xóa bài viết:*

| Mục | Nội dung |
| :--- | :--- |
| **Tên UC** | Xóa bài viết |
| **Actor** | Nhân viên, quản lý |
| **Mô tả UC** | Nhân viên bán hàng có thể xóa một bài viết không còn sử dụng nữa. |
| **Tiền điều kiện** | Nhân viên bán hàng phải đăng nhập vào hệ thống và kiểm tra bài viết nào của nhân viên không dùng nữa thì có thể xóa đi. |
| **Luồng sự kiện chính** | 1. Nhân viên bán hàng vào hệ thống chọn mục “Quản lý truyền thông”.<br>2. Chọn bài viết xóa.<br>3. Nhân viên bán hàng thực hiện xóa bài viết, hệ thống sẽ hiển thị xác nhận rằng nhân viên bán hàng có chắc chắn muốn xóa bài viết này không.<br>4. Nếu “Đồng ý” thì hệ thống sẽ xóa bài viết ra khỏi cơ sở dữ liệu và cập nhật lại hệ thống, hệ thống sẽ hiển thị “Xóa thành công”.<br>5. Nếu “Không đồng ý” thì hộp thoại sẽ được tắt và hệ thống sẽ giữ nguyên không thay đổi. |
| **Luồng sự kiện phụ** | Nếu xóa thất bại hệ thống sẽ báo lỗi. |

**e) Usecase Quản lý khách hàng**
![Usecase Quản lý khách hàng](images/uc_nv_khach_hang.png)

*Bảng đặc tả chức năng Thêm khách hàng:*

| Mục | Nội dung |
| :--- | :--- |
| **Tên UC** | Thêm khách hàng |
| **Actor** | Nhân viên, Quản lý |
| **Mô tả UC** | Nhân viên thêm thông tin khách hàng mới gồm: Họ tên, SĐT, email, năm sinh, sở thích v.v. vào tập dữ liệu khách hàng. |
| **Tiền điều kiện** | Nhân viên phải đăng nhập vào hệ thống. |
| **Luồng sự kiện chính** | - Tác nhân đăng nhập vào hệ thống, chọn chức năng quản lý khách hàng. Hệ thống hiển thị danh sách khách hàng.<br>- Tác nhân chọn chức năng Thêm khách hàng. Hệ thống hiển thị giao diện Thêm khách hàng.<br>- Tác nhân nhập các thông tin của khách hàng mới. Hệ thống kiểm tra định dạng của các thông tin khách hàng.<br>- Nếu các thông tin này đúng thì hệ thống lưu thông tin khách hàng vào CSDL và thông báo Thêm khách hàng thành công. |
| **Luồng sự kiện phụ** | Khi tác nhân nhập thiếu thông tin, sai định dạng hoặc khách đã được lưu trước đó thì hệ thống sẽ yêu cầu nhập lại. |

*Bảng đặc tả chức năng Cập nhật thông tin khách hàng:*

| Mục | Nội dung |
| :--- | :--- |
| **Tên UC** | Cập nhật thông tin khách hàng |
| **Actor** | Nhân viên |
| **Mô tả UC** | Nhân viên có thể vào hệ thống và cập nhật thông tin của khách hàng. |
| **Tiền điều kiện** | Nhân viên phải đăng nhập vào hệ thống và yêu cầu cập nhật thông tin khách hàng. |
| **Luồng sự kiện chính** | - Hệ thống hiển thị trang chủ quản lý khách hàng.<br>- Nhân viên chọn Cập nhật thông tin khách hàng.<br>- Hệ thống hiển thị giao diện thông tin của khách hàng. Yêu cầu chọn thông tin cần sửa.<br>- Nhân viên chọn thông tin cần sửa và nhập thông tin mới.<br>- Nếu nhập thông tin mới đúng định dạng hệ thống sẽ cập nhật lại thông tin khách hàng trong tập dữ liệu khách hàng và thông báo “Cập nhật thành công”. |
| **Luồng sự kiện phụ** | Nếu sai định dạng, hệ thống sẽ hiển thị “Cập nhật không thành công” và thông tin sẽ được giữ nguyên. |

*Bảng đặc tả chức năng Tìm kiếm khách hàng:*

| Mục | Nội dung |
| :--- | :--- |
| **Tên UC** | Tìm kiếm khách hàng |
| **Actor** | Nhân viên |
| **Mô tả UC** | Nhân viên có thể tìm kiếm bất kì khách hàng nào trên hệ thống nếu đã Thêm thông tin khách hàng trước đó. |
| **Tiền điều kiện** | Nhân viên phải đăng nhập vào hệ thống. |
| **Luồng sự kiện chính** | Nhân viên đăng nhập vào hệ thống, chọn chức năng tìm kiếm khách hàng. Hệ thống hiển thị giao diện tìm kiếm. Nhân viên nhập thông tin khách hàng để tìm kiếm (có thể tìm kiếm dựa trên: Họ tên, SĐT, email). Hệ thống kiểm tra thông tin. Nếu thông tin khách hàng tìm kiếm trùng khớp với thông tin trong tập CSDL khách hàng thì hệ thống sẽ hiện đầy đủ thông tin của khách hàng. |
| **Luồng sự kiện phụ** | Thông tin tìm kiếm không có trong CSDL khách hàng thì hệ thống sẽ thông báo “Không tìm thấy khách hàng”. |

*Bảng đặc tả chức năng Xóa khách hàng:*

| Mục | Nội dung |
| :--- | :--- |
| **Tên UC** | Xóa khách hàng |
| **Actor** | Nhân viên |
| **Mô tả UC** | Nhân viên có thể xóa thông tin khách hàng. |
| **Tiền điều kiện** | Nhân viên phải đăng nhập vào hệ thống và chọn quản lý khách hàng. |
| **Luồng sự kiện chính** | - Tại giao diện quản lý khách hàng, nhân viên chọn Xóa khách hàng.<br>- Hệ thống yêu cầu chọn khách hàng cần xóa.<br>- Nhân viên chọn khách hàng muốn xóa.<br>- Hệ thống sẽ thông báo “Có chắc chắn muốn xóa khách hàng không” và hiển thị 2 lựa chọn “Có” hoặc “Không”.<br>- Nhân viên xác nhận lại, nếu chọn Có thông tin khách hàng sẽ được xóa.<br>- Hệ thống sẽ hiển thị thông báo “Xóa thành công”. |
| **Luồng sự kiện phụ** | Nếu nhân viên chọn Không hệ thống sẽ quay lại giao diện ban đầu và giữ lại dữ liệu khách hàng. |

###### 3.2.2.2.2. Quản lý
![Biểu đồ UseCase chi tiết Quản lý](images/uc_quan_ly.png)

**a) Usecase Tài khoản**
![Usecase Tài khoản Quản lý](images/uc_ql_tai_khoan.png)

*Bảng đặc tả chức năng Đăng nhập:*

| Mục | Nội dung |
| :--- | :--- |
| **Tên UC** | Đăng nhập |
| **Actor** | Quản lý |
| **Mô tả UC** | Cho phép quản lý đăng nhập hệ thống bằng cách đăng nhập tài khoản và mật khẩu. |
| **Tiền điều kiện** | Chọn chức năng "Đăng nhập" từ giao diện hệ thống. Quản lý đã có tài khoản riêng trong hệ thống. |
| **Luồng sự kiện chính** | 1. Hệ thống hiển thị form đăng nhập và yêu cầu người dùng nhập tài khoản, password.<br>2. Hệ thống kiểm tra tính xác thực của thông tin người dùng có hợp lệ hay không.<br>3. Hệ thống thông báo đăng nhập thành công và chuyển hướng đến trang chức năng. |
| **Luồng sự kiện phụ** | Hệ thống thông báo nhập username, password không đúng. Yêu cầu người dùng nhập lại. |

**b) Usecase Quản lý nhân viên**
![Usecase Quản lý nhân viên](images/uc_ql_nhan_vien.png)

*Bảng đặc tả chức năng Thêm nhân viên:*

| Mục | Nội dung |
| :--- | :--- |
| **Tên UC** | Thêm nhân viên |
| **Actor** | Quản lý |
| **Mô tả UC** | Quản lý có thể đăng nhập vào hệ thống và thêm mới một nhân viên và tạo tài khoản cho nhân viên đó. |
| **Tiền điều kiện** | Quản lý phải đăng nhập vào hệ thống và có yêu cầu được thêm tài khoản cho nhân viên mới. |
| **Luồng sự kiện chính** | 1. Hệ thống hiển thị trang chủ.<br>2. Quản lý chọn “Quản lý nhân viên”.<br>3. Sau khi chọn “Thêm nhân viên”, hệ thống sẽ chuyển hướng quản lý đến mục thêm nhân viên.<br>4. Trong mục thêm tài khoản này quản lý phải điền đầy đủ thông tin hệ thống yêu cầu (SĐT, tên, tuổi, ngày sinh, quê quán, ảnh...).<br>5. Sau khi thêm đủ tất cả các trường dữ liệu, quản lý ấn “Thêm” để hệ thống kiểm tra tất cả các trường.<br>6. Nếu thành công: Nhân viên mới sẽ được thêm vào cơ sở dữ liệu và cập nhật lại hệ thống, hệ thống hiển thị thông báo “Thêm thành công”. Hệ thống sẽ gửi email xác nhận đến gmail của nhân viên được thêm. |
| **Luồng sự kiện phụ** | Không thành công: Hệ thống sẽ báo lỗi hiển thị “Thêm không thành công”, và yêu cầu nhập lại. Nếu nhập sai hay thiếu trường nào cũng hiển thị lỗi ngay ở trường đó và yêu cầu Quản lý nhập lại. |

*Bảng đặc tả chức năng Cập nhật thông tin:*

| Mục | Nội dung |
| :--- | :--- |
| **Tên UC** | Cập nhật thông tin |
| **Actor** | Quản lý |
| **Mô tả UC** | Quản lý có thể đăng nhập vào hệ thống và sửa một tài khoản của nhân viên. |
| **Tiền điều kiện** | Quản lý phải đăng nhập vào hệ thống và có yêu cầu sửa lại thông tin cho nhân viên. |
| **Luồng sự kiện chính** | 1. Hệ thống hiển thị trang chủ.<br>2. Quản lý chọn “Quản lý tài khoản”.<br>3. Chọn một tài khoản cần sửa, hệ thống sẽ điều hướng Quản lý đến mục sửa tài khoản.<br>4. Trong mục sửa tài khoản sẽ có thông tin của tài khoản muốn sửa (SĐT, tên, tuổi, ngày sinh, quê quán, ảnh...).<br>5. Quản lý sửa thông tin mình muốn.<br>6. Sau khi sửa lại thông tin, Quản lý ấn “Cập nhật”, hệ thống sẽ kiểm tra tất cả các thông tin.<br>7. Nếu thành công: Tài khoản sẽ được cập nhật lại trong cơ sở dữ liệu và hiển thị lại hệ thống, hệ thống hiển thị “Sửa thành công”. |
| **Luồng sự kiện phụ** | Không thành công: website sẽ báo lỗi và hiển thị “Sửa không thành công”, yêu cầu Quản lý nhập lại. Nếu nhập sai hay thiếu trường nào cũng phải hiển thị lỗi ngay ở trường đó và yêu cầu Quản lý nhập lại. |

*Bảng đặc tả chức năng Xóa nhân viên:*

| Mục | Nội dung |
| :--- | :--- |
| **Tên UC** | Xóa nhân viên |
| **Actor** | Quản lý |
| **Mô tả UC** | Quản lý có thể xóa một tài khoản không còn sử dụng nữa. |
| **Tiền điều kiện** | Quản lý phải đăng nhập vào hệ thống và kiểm tra tài khoản nào của nhân viên không dùng nữa thì có thể xóa đi. |
| **Luồng sự kiện chính** | 1. Quản lý vào hệ thống chọn mục Quản lý tài khoản.<br>2. Chọn tài khoản muốn xóa.<br>3. Quản lý thực hiện xóa tài khoản, hệ thống sẽ hiển thị xác nhận rằng quản lý có chắc chắn muốn xóa tài khoản này không.<br>4. Nếu “Đồng ý” thì hệ thống sẽ xóa bỏ tài khoản ra khỏi cơ sở dữ liệu và cập nhật lại hệ thống, hệ thống hiển thị “Xóa thành công”.<br>5. Nếu “Không đồng ý” thì hệ thống giữ nguyên không thay đổi. |
| **Luồng sự kiện phụ** | Nếu xóa thất bại hệ thống sẽ báo lỗi. |

*Bảng đặc tả chức năng Thêm nhiệm vụ:*

| Mục | Nội dung |
| :--- | :--- |
| **Tên UC** | Thêm nhiệm vụ |
| **Actor** | Quản lý |
| **Mô tả UC** | Quản lý có thể đăng nhập vào hệ thống và thêm mới một nhiệm vụ cho nhân viên. |
| **Tiền điều kiện** | Quản lý phải đăng nhập vào hệ thống và có yêu cầu được thêm nhiệm vụ cho nhân viên. |
| **Luồng sự kiện chính** | 1. Quản lý chọn “Phân nhiệm vụ”.<br>2. Sau khi ấn “Thêm nhiệm vụ”, hệ thống sẽ chuyển hướng quản lý đến mục thêm nhiệm vụ.<br>3. Trong mục thêm nhiệm vụ này quản lý phải điền đầy đủ thông tin hệ thống yêu cầu như (tên nhiệm vụ, nhân viên nhận nhiệm vụ...).<br>4. Sau khi thêm đủ tất cả các trường dữ liệu, quản lý ấn “Thêm” để hệ thống kiểm tra tất cả thông tin.<br>5. Nếu thành công: Nhiệm vụ mới sẽ được thêm vào cơ sở dữ liệu và cập nhật lại hệ thống, hệ thống hiển thị “Thêm thành công”. |
| **Luồng sự kiện phụ** | Không thành công: Hệ thống sẽ báo lỗi hiển thị “Thêm không thành công” và yêu cầu nhập lại. Nếu nhập sai hay thiếu trường nào cũng hiển thị lỗi ngay ở trường đó và yêu cầu Quản lý nhập lại. |

*Bảng đặc tả chức năng Sửa nhiệm vụ:*

| Mục | Nội dung |
| :--- | :--- |
| **Tên UC** | Sửa nhiệm vụ |
| **Actor** | Quản lý |
| **Mô tả UC** | Quản lý có thể đăng nhập vào hệ thống và sửa thông tin một nhiệm vụ. |
| **Tiền điều kiện** | Quản lý phải đăng nhập vào hệ thống và có yêu cầu sửa lại thông tin cho nhân viên. |
| **Luồng sự kiện chính** | 1. Quản lý chọn “Phân nhiệm vụ”.<br>2. Chọn một nhiệm vụ cần sửa, hệ thống sẽ điều hướng Quản lý đến mục sửa nhiệm vụ.<br>3. Trong mục sửa nhiệm vụ sẽ có thông tin của nhiệm vụ muốn sửa.<br>4. Quản lý sửa thông tin mình muốn.<br>5. Sau khi sửa lại thông tin, Quản lý ấn “Sửa”, hệ thống sẽ kiểm tra tất cả các thông tin.<br>6. Nếu thành công: Nhiệm vụ sẽ được cập nhật lại trong cơ sở dữ liệu và hiển thị lại hệ thống, hệ thống hiển thị “Cập nhật thành công”. |
| **Luồng sự kiện phụ** | Không thành công: website sẽ báo lỗi và hiển thị “Cập nhật không thành công”, yêu cầu Quản lý nhập lại. Nếu nhập sai hay thiếu trường nào cũng phải hiển thị lỗi ngay ở trường đó và yêu cầu Quản lý nhập lại. |

*Bảng đặc tả chức năng Xóa nhiệm vụ:*

| Mục | Nội dung |
| :--- | :--- |
| **Tên UC** | Xóa nhiệm vụ |
| **Actor** | Quản lý |
| **Mô tả UC** | Quản lý có thể xóa một nhiệm vụ đã hoàn thành. |
| **Tiền điều kiện** | Quản lý phải đăng nhập vào hệ thống và kiểm tra nhiệm vụ nào của nhân viên đã hoàn thành thì có thể xóa đi. |
| **Luồng sự kiện chính** | 1. Quản lý vào hệ thống chọn mục phân nhiệm vụ.<br>2. Chọn nhiệm vụ muốn xóa.<br>3. Quản lý thực hiện xóa nhiệm vụ, hệ thống sẽ hiển thị xác nhận rằng quản lý có chắc chắn muốn xóa nhiệm vụ này không.<br>4. Nếu “Đồng ý” thì hệ thống sẽ xóa bỏ nhiệm vụ ra khỏi cơ sở dữ liệu và cập nhật lại hệ thống, hệ thống hiển thị “Xóa thành công”.<br>5. Nếu “Không đồng ý” thì hệ thống giữ nguyên không thay đổi. |
| **Luồng sự kiện phụ** | Nếu xóa thất bại hệ thống sẽ báo lỗi. |

**c) Usecase Quản lý nhà cung cấp**
![Usecase Quản lý nhà cung cấp](images/uc_ql_ncc.png)

*Bảng đặc tả chức năng Thêm nhà cung cấp:*

| Mục | Nội dung |
| :--- | :--- |
| **Tên UC** | Thêm nhà cung cấp |
| **Actor** | Quản lý |
| **Mô tả UC** | Quản lý có thể đăng nhập vào hệ thống và thêm mới một nhà cung cấp. |
| **Tiền điều kiện** | Quản lý phải đăng nhập vào hệ thống và có yêu cầu được thêm nhà cung cấp mới. |
| **Luồng sự kiện chính** | 1. Hệ thống hiển thị trang chủ.<br>2. Quản lý chọn “Quản lý nhà cung cấp”.<br>3. Sau khi ấn “Thêm nhà cung cấp”, hệ thống sẽ chuyển hướng quản lý đến mục thêm nhà cung cấp.<br>4. Trong mục thêm nhà cung cấp này quản lý phải điền đầy đủ thông tin hệ thống yêu cầu như (SĐT, tên, địa chỉ...).<br>5. Sau khi thêm đủ tất cả các trường dữ liệu, quản lý ấn “Thêm” để hệ thống kiểm tra tất cả các thông tin.<br>6. Nếu thành công: Nhà cung cấp mới sẽ được thêm vào cơ sở dữ liệu và cập nhật lại hệ thống, hệ thống hiển thị “Thêm thành công”. |
| **Luồng sự kiện phụ** | Không thành công: Hệ thống sẽ báo lỗi hiển thị “Thêm không thành công” và yêu cầu nhập lại. Nếu nhập sai hay thiếu trường nào cũng hiển thị lỗi ngay ở trường đó và yêu cầu Quản lý nhập lại. |

*Bảng đặc tả chức năng Cập nhật thông tin nhà cung cấp:*

| Mục | Nội dung |
| :--- | :--- |
| **Tên UC** | Cập nhật thông tin nhà cung cấp |
| **Actor** | Quản lý |
| **Mô tả UC** | Quản lý có thể đăng nhập vào hệ thống và sửa thông tin một nhà cung cấp. |
| **Tiền điều kiện** | Quản lý phải đăng nhập vào hệ thống và có yêu cầu sửa lại thông tin cho nhà cung cấp. |
| **Luồng sự kiện chính** | 1. Hệ thống hiển thị trang chủ.<br>2. Quản lý chọn “Quản lý nhà cung cấp”.<br>3. Chọn một nhà cung cấp cần sửa, hệ thống sẽ điều hướng Quản lý đến mục sửa nhà cung cấp.<br>4. Trong mục sửa nhà cung cấp sẽ có thông tin của nhà cung cấp muốn sửa (SĐT, tên, địa chỉ...).<br>5. Quản lý sửa thông tin mình muốn.<br>6. Sau khi sửa lại thông tin, Quản lý ấn “Cập nhật”, hệ thống sẽ kiểm tra tất cả các thông tin.<br>7. Nếu thành công: Nhà cung cấp sẽ được cập nhật lại trong cơ sở dữ liệu và hiển thị lại hệ thống, hệ thống hiển thị “Sửa thành công”. |
| **Luồng sự kiện phụ** | Không thành công: website sẽ báo lỗi và hiển thị “Sửa không thành công”, yêu cầu Quản lý nhập lại. Nếu nhập sai hay thiếu trường nào cũng phải hiển thị lỗi ngay ở trường đó và yêu cầu Quản lý nhập lại. |

*Bảng đặc tả chức năng Xóa nhà cung cấp:*

| Mục | Nội dung |
| :--- | :--- |
| **Tên UC** | Xóa nhà cung cấp |
| **Actor** | Quản lý |
| **Mô tả UC** | Quản lý có thể xóa một nhà cung cấp không còn sử dụng nữa. |
| **Tiền điều kiện** | Quản lý phải đăng nhập vào hệ thống và kiểm tra nhà cung cấp nào không dùng nữa thì có thể xóa đi. |
| **Luồng sự kiện chính** | 1. Quản lý vào hệ thống chọn mục Quản lý nhà cung cấp.<br>2. Chọn nhà cung cấp muốn xóa.<br>3. Quản lý thực hiện xóa nhà cung cấp, hệ thống sẽ hiển thị xác nhận rằng quản lý có chắc chắn muốn xóa nhà cung cấp này không.<br>4. Nếu “Đồng ý” thì hệ thống sẽ xóa bỏ nhà cung cấp ra khỏi cơ sở dữ liệu và cập nhật lại hệ thống, hệ thống hiển thị “Xóa thành công”.<br>5. Nếu “Không đồng ý” thì hệ thống giữ nguyên không thay đổi. |
| **Luồng sự kiện phụ** | Nếu xóa thất bại hệ thống sẽ báo lỗi. |

**d) Usecase Thống kê**
![Usecase Thống kê](images/uc_ql_thong_ke.png)

*Bảng đặc tả chức năng Thống kê:*

| Mục | Nội dung |
| :--- | :--- |
| **Tên UC** | Thống kê |
| **Actor** | Quản lý |
| **Mô tả UC** | Bảng thống kê báo cáo tổng quan hệ thống quán. |
| **Tiền điều kiện** | Người dùng đã đăng nhập vào hệ thống. |
| **Luồng sự kiện chính** | 1. Hệ thống hiển thị trang chủ.<br>2. Thống kê như số lượng khách, số lượng doanh thu, tổng số hóa đơn, món trong thực đơn.<br>3. Hệ thống tự động cập nhật từ cơ sở dữ liệu và hiển thị dưới dạng biểu đồ, bảng. |
| **Luồng sự kiện phụ** | Không có. |

###### 3.2.2.2.3. Khách hàng
![Biểu đồ UseCase chi tiết Khách hàng](images/uc_khach_hang.png)

**a) Usecase Quản lý tài khoản**
![Usecase Quản lý tài khoản Khách hàng](images/uc_kh_tai_khoan.png)

*Đặc tả chức năng “Đăng ký tài khoản”:*

| Mục | Nội dung |
| :--- | :--- |
| **Tên UC** | Đăng ký tài khoản |
| **Actor** | Khách hàng |
| **Mô tả UC** | Khách hàng có thể đăng ký tài khoản trên hệ thống. |
| **Tiền điều kiện** | Không có. |
| **Luồng sự kiện chính** | - Khách hàng chọn chức năng đăng ký ở trang chủ.<br>- Hệ thống sẽ hiển thị ra giao diện của chức năng đăng ký.<br>- Khách hàng sẽ điền các thông tin như: Tên, số điện thoại, địa chỉ...<br>- Hệ thống sẽ kiểm tra các thông tin khách hàng nhập, nếu hợp lệ sẽ gửi mã OTP về số điện thoại của khách hàng.<br>- Khách hàng sẽ nhập mã OTP xác nhận.<br>- Nếu mã OTP đúng hệ thống sẽ lưu thông tin tài khoản vào CSDL và hiển thị ”Đăng ký thành công”. |
| **Luồng sự kiện phụ** | - Nếu thông tin tài khoản sai, hệ thống yêu cầu nhập lại.<br>- Nhập mã OTP sai hệ thống sẽ yêu cầu nhập lại mã OTP. |

*Đặc tả chức năng “Đăng nhập”:*

| Mục | Nội dung |
| :--- | :--- |
| **Tên UC** | Đăng nhập |
| **Actor** | Khách hàng |
| **Mô tả UC** | Khách hàng đăng nhập tài khoản để sử dụng các chức năng của hệ thống. |
| **Tiền điều kiện** | Khách hàng phải đăng ký tài khoản. |
| **Luồng sự kiện chính** | - Khách hàng chọn chức năng đăng nhập ở trang chủ hệ thống.<br>- Hệ thống sẽ hiển thị giao diện đăng nhập.<br>- Khách hàng nhập tên đăng nhập và mật khẩu của khách hàng.<br>- Hệ thống sẽ đối chiếu với CSDL, nếu hợp lệ sẽ hiển thị “Đăng nhập thành công” và hiển thị giao diện sau khi đăng nhập. |
| **Luồng sự kiện phụ** | Nếu khách hàng nhập sai tên đăng nhập hoặc mật khẩu sẽ hiển thị ”Tên đăng nhập hoặc mật khẩu không đúng” và yêu cầu khách hàng nhập lại. |

*Đặc tả chức năng “Cập nhật thông tin”:*

| Mục | Nội dung |
| :--- | :--- |
| **Tên UC** | Cập nhật thông tin |
| **Actor** | Khách hàng |
| **Mô tả UC** | Khách hàng có thể cập nhật thông tin tài khoản. |
| **Tiền điều kiện** | Đăng nhập vào hệ thống. |
| **Luồng sự kiện chính** | - Khách hàng chọn chức năng ”Tài khoản”.<br>- Sau đó chọn chức năng ”Cập nhật thông tin”, hệ thống hiển thị giao diện cập nhật thông tin khách hàng.<br>- Khách hàng nhập những thông tin muốn cập nhật như: Tên, số điện thoại, địa chỉ... và ấn nút ”Cập nhật”.<br>- Hệ thống sẽ kiểm tra thông tin, nếu đúng định dạng thì lưu thông tin mới vào CSDL và hiển thị màn hình ”Cập nhật thành công”. |
| **Luồng sự kiện phụ** | Nếu nhập sai định dạng hệ thống yêu cầu nhập lại và hiển thị ”Cập nhật không thành công”. |

*Đặc tả chức năng “Đổi mật khẩu”:*

| Mục | Nội dung |
| :--- | :--- |
| **Tên UC** | Đổi mật khẩu |
| **Actor** | Khách hàng |
| **Mô tả UC** | Khách hàng có thể đổi mật khẩu mới. |
| **Tiền điều kiện** | Đăng nhập vào hệ thống. |
| **Luồng sự kiện chính** | - Khách hàng chọn chức năng ”Tài khoản”.<br>- Sau đó chọn chức năng ”Đổi mật khẩu”, hệ thống sẽ hiển thị giao diện chức năng “Đổi mật khẩu”.<br>- Khách hàng nhập mật khẩu cũ và mật khẩu mới sau đó ấn ”Đổi mật khẩu”.<br>- Hệ thống lưu mật khẩu mới vào CSDL và hiển thị ”Đổi mật khẩu thành công”. |
| **Luồng sự kiện phụ** | Không có. |

**b) Usecase Xem sản phẩm**
![Usecase Xem sản phẩm](images/uc_kh_xem_sp.png)

*Đặc tả chức năng “Xem sản phẩm”:*

| Mục | Nội dung |
| :--- | :--- |
| **Tên UC** | Xem sản phẩm |
| **Actor** | Khách hàng |
| **Mô tả UC** | Khách hàng xem thông tin sản phẩm. |
| **Tiền điều kiện** | Không có. |
| **Luồng sự kiện chính** | - Khách hàng chọn thanh tìm kiếm ở trang chủ hệ thống và nhập tên sản phẩm muốn tìm hoặc chọn các sản phẩm được đề xuất ở trang chủ.<br>- Hệ thống sẽ hiển thị sản phẩm mà khách hàng cần tìm kiếm.<br>- Khách hàng chọn sản phẩm sau đó xem các thông tin chi tiết và hình ảnh của sản phẩm.<br>- Khách hàng chọn chức năng ”Xem đánh giá sản phẩm”.<br>- Hệ thống sẽ hiển thị các đánh giá mà những khách hàng trước đã mua hàng và đánh giá. |
| **Luồng sự kiện phụ** | Nếu khách hàng nhập tên sản phẩm không tồn tại, hệ thống hiển thị ”Sản phẩm không tồn tại”. |

**c) Usecase Quản lý giỏ hàng**
![Usecase Quản lý giỏ hàng](images/uc_kh_gio_hang.png)

*Đặc tả chức năng “Thêm sản phẩm vào giỏ hàng”:*

| Mục | Nội dung |
| :--- | :--- |
| **Tên UC** | Thêm sản phẩm vào giỏ hàng |
| **Actor** | Khách hàng |
| **Mô tả UC** | Khách hàng thêm sản phẩm muốn mua vào giỏ hàng. |
| **Tiền điều kiện** | Đăng nhập vào hệ thống. |
| **Luồng sự kiện chính** | - Khách hàng chọn sản phẩm muốn mua hàng và số lượng sau đó chọn ”Thêm vào giỏ hàng”.<br>- Hệ thống hiển thị ”Thêm giỏ hàng thành công” và đẩy những sản phẩm được chọn vào giỏ hàng.<br>- Khách hàng chọn chức năng ”Quản lý giỏ hàng”.<br>- Hệ thống hiển thị ra giỏ hàng.<br>- Khách hàng có thể kiểm tra lại sản phẩm được thêm vào giỏ hàng và note ghi chú cho nhân viên khi đặt hàng (ví dụ: giảm đường hoặc đá). |
| **Luồng sự kiện phụ** | Không có. |

*Đặc tả chức năng “Cập nhật giỏ hàng”:*

| Mục | Nội dung |
| :--- | :--- |
| **Tên UC** | Cập nhật giỏ hàng |
| **Actor** | Khách hàng |
| **Mô tả UC** | Khách hàng cập nhật giỏ hàng. |
| **Tiền điều kiện** | Đăng nhập vào hệ thống. |
| **Luồng sự kiện chính** | - Khách hàng chọn chức năng ”Quản lý giỏ hàng”.<br>- Hệ thống hiển thị giỏ hàng.<br>- Khách hàng thay đổi và thêm những sản phẩm trong giỏ hàng hoặc chỉnh sửa số lượng và ấn ”Cập nhật”.<br>- Hệ thống sẽ lưu lại thay đổi và hiển thị ”Cập nhật giỏ hàng thành công”. |
| **Luồng sự kiện phụ** | Không có. |

*Đặc tả chức năng “Xóa giỏ hàng”:*

| Mục | Nội dung |
| :--- | :--- |
| **Tên UC** | Xóa giỏ hàng |
| **Actor** | Khách hàng |
| **Mô tả UC** | Khách hàng xóa giỏ hàng. |
| **Tiền điều kiện** | Đăng nhập vào hệ thống. |
| **Luồng sự kiện chính** | - Khách hàng chọn chức năng ”Quản lý giỏ hàng”.<br>- Hệ thống hiển thị giỏ hàng.<br>- Khách hàng chọn “Xóa sản phẩm giỏ hàng”.<br>- Hệ thống sẽ hiển thị ”Bạn có muốn xóa giỏ hàng”.<br>- Khách hàng chọn “Có”.<br>- Hệ thống sẽ xóa giỏ hàng và hiển thị ”Xóa giỏ hàng thành công”. |
| **Luồng sự kiện phụ** | Không có. |

**d) Usecase Đặt hàng**
![Usecase Đặt hàng](images/uc_kh_dat_hang.png)

*Đặc tả chức năng “Sửa thông tin giao hàng”:*

| Mục | Nội dung |
| :--- | :--- |
| **Tên UC** | Sửa thông tin giao hàng |
| **Actor** | Khách hàng |
| **Mô tả UC** | Khách hàng sửa thông tin giao hàng. |
| **Tiền điều kiện** | Đăng nhập vào hệ thống. |
| **Luồng sự kiện chính** | - Khách hàng chọn Giỏ hàng.<br>- Hệ thống hiển thị ra giỏ hàng đã có sẵn những sản phẩm mà khách hàng đã thêm.<br>- Khách hàng chọn chức năng ”Đặt hàng”.<br>- Hệ thống sẽ hiển thị giao diện của chức năng đặt hàng.<br>- Khách hàng chọn chức năng "Sửa thông tin giao hàng”.<br>- Hệ thống hiển thị giao diện ”Sửa thông tin giao hàng”.<br>- Khách hàng sửa thông tin như: Tên, Số điện thoại, Địa chỉ giao hàng và ấn “Thay đổi”.<br>- Nếu đúng định dạng các dữ liệu thì hệ thống sẽ lưu vào CSDL và hiển thị “Thay đổi thành công”. |
| **Luồng sự kiện phụ** | Nếu sai định dạng, hệ thống sẽ hiển thị “Thay đổi không thành công” và thông tin sẽ được giữ nguyên. |

*Đặc tả chức năng “Theo dõi tình trạng đơn hàng”:*

| Mục | Nội dung |
| :--- | :--- |
| **Tên UC** | Theo dõi tình trạng đơn hàng |
| **Actor** | Khách hàng |
| **Mô tả UC** | Khách hàng có thể theo dõi tình trạng đơn hàng. |
| **Tiền điều kiện** | - Đăng nhập vào hệ thống.<br>- Đặt đơn hàng. |
| **Luồng sự kiện chính** | - Sau khi khách hàng đặt đơn hàng.<br>- Hệ thống sẽ hiển thị giao diện “Đơn hàng”.<br>- Khách hàng chọn xem "Theo dõi đơn hàng”.<br>- Hệ thống hiển thị trạng thái đơn hàng như: Đang chuẩn bị, Đang giao hàng...<br>- Khách hàng có thể xem đơn hàng đang trong trạng thái nào. |
| **Luồng sự kiện phụ** | Không có. |

*Đặc tả chức năng “Hủy đơn hàng”:*

| Mục | Nội dung |
| :--- | :--- |
| **Tên UC** | Hủy đơn hàng |
| **Actor** | Khách hàng |
| **Mô tả UC** | Khách hàng hủy đơn hàng khi không còn nhu cầu. |
| **Tiền điều kiện** | - Đăng nhập vào hệ thống.<br>- Đặt đơn hàng. |
| **Luồng sự kiện chính** | - Khách hàng chọn “Đơn hàng”.<br>- Hệ thống sẽ hiển thị giao diện “Đơn hàng”.<br>- Khách hàng chọn chức năng ”Hủy đơn hàng”.<br>- Hệ thống yêu cầu người dùng chọn lý do hủy.<br>- Khách hàng chọn lý do và ấn “Xác nhận”.<br>- Hệ thống sẽ kiểm tra tình trạng đơn hàng, nếu đơn hàng ở trạng thái ”Đang chuẩn bị” thì đơn hàng sẽ được hủy và hiển thị ”Hủy đơn hàng thành công”. |
| **Luồng sự kiện phụ** | Nếu đơn hàng ở trạng thái ”Đang giao hàng” thì đơn hàng sẽ không được hủy. |

**e) Usecase Thanh toán**
![Usecase Thanh toán](images/uc_kh_thanh_toan.png)

*Đặc tả chức năng “Sử dụng voucher”:*

| Mục | Nội dung |
| :--- | :--- |
| **Tên UC** | Sử dụng voucher |
| **Actor** | Khách hàng |
| **Mô tả UC** | Khách hàng sử dụng voucher để giảm giá cho hóa đơn của mình. |
| **Tiền điều kiện** | Đăng nhập vào hệ thống. |
| **Luồng sự kiện chính** | - Khách hàng chọn chức năng ”Thanh toán”.<br>- Hệ thống hiển thị ra giao diện ”Thanh toán”.<br>- Khách hàng chọn “Sử dụng voucher” sau đó chọn voucher muốn sử dụng và ấn ”Áp dụng”.<br>- Hệ thống kiểm tra voucher hợp lệ thì sẽ hiển thị ”Sử dụng voucher thành công”. |
| **Luồng sự kiện phụ** | Nếu voucher không hợp lệ hệ thống yêu cầu chọn voucher khác. |

*Đặc tả chức năng “Chọn phương thức thanh toán”:*

| Mục | Nội dung |
| :--- | :--- |
| **Tên UC** | Chọn phương thức thanh toán |
| **Actor** | Khách hàng |
| **Mô tả UC** | Khách hàng chọn phương thức thanh toán. |
| **Tiền điều kiện** | Đăng nhập hệ thống. |
| **Luồng sự kiện chính** | - Khách hàng chọn chức năng ”Thanh toán”.<br>- Hệ thống hiển thị ra giao diện ”Thanh toán”.<br>- Khách hàng chọn “Chọn phương thức thanh toán” sau đó chọn phương thức muốn sử dụng như: Tiền mặt, Chuyển khoản...<br>- Nếu khách hàng chọn các phương thức thanh toán online hệ thống sẽ hiển thị mã QR thanh toán và yêu cầu khách hàng thanh toán.<br>- Khách hàng chuyển khoản thành công và ấn “Đã chuyển tiền”.<br>- Hệ thống sẽ kiểm tra giao dịch nếu hợp lệ sẽ hiển thị ”Thanh toán thành công”. |
| **Luồng sự kiện phụ** | Không có. |

**f) Usecase Xem lịch sử đơn hàng**
![Usecase Xem lịch sử đơn hàng](images/uc_kh_lich_su.png)

*Đặc tả chức năng “Xem đơn đã mua”:*

| Mục | Nội dung |
| :--- | :--- |
| **Tên UC** | Xem đơn đã mua |
| **Actor** | Khách hàng |
| **Mô tả UC** | Khách hàng có thể xem lại những đơn mình đã mua. |
| **Tiền điều kiện** | Khách hàng phải đăng nhập vào hệ thống. |
| **Luồng sự kiện chính** | - Khi đã đăng nhập vào hệ thống, khách hàng chọn lịch sử mua hàng.<br>- Hệ thống hiển thị giao diện LSMH.<br>- Khách hàng chọn Xem đơn đã mua.<br>- Hệ thống hiển thị danh sách các đơn đã mua kèm ngày cụ thể.<br>- Khách hàng có thể ấn vào đơn hàng để xem chi tiết.<br>- Hệ thống sẽ hiện ra chi tiết đơn hàng “giờ mua hàng, số lượng, yêu cầu riêng v.v.”. |
| **Luồng sự kiện phụ** | Không có. |

*Đặc tả chức năng “Mua lại đơn hàng”:*

| Mục | Nội dung |
| :--- | :--- |
| **Tên UC** | Mua lại đơn hàng |
| **Actor** | Khách hàng |
| **Mô tả UC** | Khách hàng có thể mua lại đơn mình đã mua trước đó. |
| **Tiền điều kiện** | Khách hàng phải đăng nhập vào hệ thống. |
| **Luồng sự kiện chính** | - Khách hàng đăng nhập vào và chọn mua lại đơn hàng. Hệ thống hiển thị giao diện mua lại đơn hàng.<br>- Khách hàng có thể tìm kiếm theo ngày hoặc tên sản phẩm trong đơn để tối ưu. Hệ thống hiển thị chi tiết đơn hàng đó.<br>- Khi đã chọn được đơn hàng muốn mua lại, hệ thống sẽ hiển thị giá hiện tại khách cần thanh toán và thông báo “Xác nhận mua lại” và “Hủy bỏ”.<br>- Nếu khách hàng xác nhận mua hàng, hệ thống sẽ thông báo “Mua hàng thành công”. |
| **Luồng sự kiện phụ** | Nếu “Hủy bỏ” hệ thống sẽ báo “Mua hàng không thành công”, và về lại giao diện trước đó. |

**g) Usecase Tương tác**
![Usecase Tương tác](images/uc_kh_tuong_tac.png)

*Đặc tả chức năng “Thêm đánh giá”:*

| Mục | Nội dung |
| :--- | :--- |
| **Tên UC** | Thêm đánh giá |
| **Actor** | Khách hàng |
| **Mô tả UC** | Khách hàng có thể thêm đánh giá đối với mỗi sản phẩm. |
| **Tiền điều kiện** | Khách hàng phải đăng nhập hệ thống. |
| **Luồng sự kiện chính** | - Sau khi đăng nhập vào hệ thống, khách hàng chọn tương tác.<br>- Tại giao diện tương tác, khách hàng chọn thêm đánh giá.<br>- Hệ thống hiển thị những sản phẩm khách hàng đã mua mà chưa đánh giá.<br>- Khách hàng chọn sản phẩm và đánh giá. Hệ thống sẽ kiểm tra và lưu lại đánh giá của khách hàng vào CSDL. |
| **Luồng sự kiện phụ** | Không có. |

*Đặc tả chức năng “Sửa đánh giá”:*

| Mục | Nội dung |
| :--- | :--- |
| **Tên UC** | Sửa đánh giá |
| **Actor** | Khách hàng |
| **Mô tả UC** | Khách hàng có thể sửa lại đánh giá của mình về sản phẩm. |
| **Tiền điều kiện** | Khách hàng phải đăng nhập vào hệ thống và chọn tương tác. |
| **Luồng sự kiện chính** | Hệ thống hiển thị giao diện tương tác. Khách hàng chọn sửa đánh giá. Hệ thống sẽ hiển thị các đánh giá của khách hàng. Khách hàng chọn đánh giá cần sửa và sửa lại. Hệ thống sẽ thông báo “Xác nhận sửa đánh giá”. Nếu xác nhận, đánh giá của khách hàng sẽ được cập nhật vào CSDL, hệ thống sẽ thông báo “Sửa đánh giá thành công” và hiển thị lại đánh giá sau khi cập nhật. |
| **Luồng sự kiện phụ** | Nếu khách hàng “Không xác nhận” thì hệ thống thông báo “Thất bại” và giữ lại đánh giá ban đầu của khách hàng. |

*Đặc tả chức năng “Xóa đánh giá”:*

| Mục | Nội dung |
| :--- | :--- |
| **Tên UC** | Xoá đánh giá |
| **Actor** | Khách hàng |
| **Mô tả UC** | Khách hàng có thể xoá đánh giá của mình đối với sản phẩm. |
| **Tiền điều kiện** | Khách hàng phải đăng nhập vào hệ thống. |
| **Luồng sự kiện chính** | - Khi đã đăng nhập vào hệ thống, khách hàng chọn tương tác và chọn xoá đánh giá.<br>- Hệ thống hiển thị giao diện các đánh giá của khách hàng.<br>- Khách hàng chọn đánh giá muốn xoá.<br>- Hệ thống yêu cầu xác nhận “Chắc chắn xoá đánh giá”.<br>- Nếu khách hàng chọn “Có” thì đánh giá về sản phẩm sẽ được xoá.<br>- Hệ thống thông báo “Xoá đánh giá thành công”. |
| **Luồng sự kiện phụ** | Nếu khách hàng chọn “Không” thì hệ thống sẽ quay lại giao diện ban đầu, và giữ nguyên đánh giá. |

---

#### 3.2.3. Biểu đồ hoạt động

##### 3.2.3.1. Nhân viên
- **a) Usecase Quản lý tài khoản:**
  - ![Biểu đồ hoạt động Đăng nhập](images/ad_nv_dang_nhap.png)
- **b) Usecase Quản lý sản phẩm:**
  - ![Biểu đồ hoạt động Thêm sản phẩm](images/ad_nv_them_sp.png)
  - ![Biểu đồ hoạt động Sửa sản phẩm](images/ad_nv_sua_sp.png)
  - ![Biểu đồ hoạt động Xóa sản phẩm](images/ad_nv_xoa_sp.png)
  - ![Biểu đồ hoạt động Quản lý hàng hóa](images/ad_nv_ql_hang_hoa.png)
- **c) Usecase Quản lý hóa đơn:**
  - ![Biểu đồ hoạt động Tạo hóa đơn](images/ad_nv_tao_hd.png)
  - ![Biểu đồ hoạt động Cập nhật hóa đơn](images/ad_nv_cap_nhat_hd.png)
  - ![Biểu đồ hoạt động Hủy đơn hàng](images/ad_nv_huy_hd.png)
- **d) Usecase Quản lý truyền thông:**
  - ![Biểu đồ hoạt động Đăng bài viết](images/ad_nv_dang_bai.png)
  - ![Biểu đồ hoạt động Chỉnh sửa bài viết](images/ad_nv_sua_bai.png)
  - ![Biểu đồ hoạt động Xóa bài viết](images/ad_nv_xoa_bai.png)
- **e) Usecase Quản lý khách hàng:**
  - ![Biểu đồ hoạt động Thêm khách hàng](images/ad_nv_them_kh.png)
  - ![Biểu đồ hoạt động Cập nhật thông tin khách hàng](images/ad_nv_cap_nhat_kh.png)
  - ![Biểu đồ hoạt động Tìm kiếm khách hàng](images/ad_nv_tim_kiem_kh.png)
  - ![Biểu đồ hoạt động Xóa khách hàng](images/ad_nv_xoa_kh.png)

##### 3.2.3.2. Quản lý
- **Usecase Quản lý nhân viên:**
  - ![Biểu đồ hoạt động Thêm nhân viên](images/ad_ql_them_nv.png)
  - ![Biểu đồ hoạt động Cập nhật thông tin nhân viên](images/ad_ql_cap_nhat_nv.png)
  - ![Biểu đồ hoạt động Xóa nhân viên](images/ad_ql_xoa_nv.png)
- **Usecase Phân nhiệm vụ:**
  - ![Biểu đồ hoạt động Thêm nhiệm vụ](images/ad_ql_them_nvu.png)
  - ![Biểu đồ hoạt động Sửa nhiệm vụ](images/ad_ql_sua_nvu.png)
  - ![Biểu đồ hoạt động Xóa nhiệm vụ](images/ad_ql_xoa_nvu.png)
- **Usecase Quản lý nhà cung cấp:**
  - ![Biểu đồ hoạt động Thêm nhà cung cấp](images/ad_ql_them_ncc.png)
  - ![Biểu đồ hoạt động Cập nhật thông tin nhà cung cấp](images/ad_ql_cap_nhat_ncc.png)
  - ![Biểu đồ hoạt động Xóa nhà cung cấp](images/ad_ql_xoa_ncc.png)
- **Usecase Thống kê:**
  - ![Biểu đồ hoạt động Thống kê](images/ad_ql_thong_ke.png)

##### 3.2.3.3. Khách hàng
- **a) Usecase Quản lý tài khoản:**
  - ![Biểu đồ hoạt động Đăng ký tài khoản](images/ad_kh_dang_ky.png)
  - ![Biểu đồ hoạt động Đăng nhập tài khoản](images/ad_kh_dang_nhap.png)
  - ![Biểu đồ hoạt động Cập nhật thông tin tài khoản](images/ad_kh_cap_nhat_tk.png)
  - ![Biểu đồ hoạt động Đổi mật khẩu tài khoản](images/ad_kh_doi_mk.png)
- **b) Usecase Xem sản phẩm:**
  - ![Biểu đồ hoạt động Xem sản phẩm](images/ad_kh_xem_sp.png)
- **c) Usecase Quản lý giỏ hàng:**
  - ![Biểu đồ hoạt động Thêm sản phẩm vào giỏ hàng](images/ad_kh_them_gio.png)
  - ![Biểu đồ hoạt động Cập nhật giỏ hàng](images/ad_kh_cap_nhat_gio.png)
  - ![Biểu đồ hoạt động Xóa giỏ hàng](images/ad_kh_xoa_gio.png)
- **d) Usecase Đặt hàng:**
  - ![Biểu đồ hoạt động Sửa thông tin giao hàng](images/ad_kh_sua_gh.png)
  - ![Biểu đồ hoạt động Theo dõi tình trạng đơn hàng](images/ad_kh_theo_doi_dh.png)
  - ![Biểu đồ hoạt động Hủy đơn hàng](images/ad_kh_huy_dh.png)
- **e) Usecase Thanh toán:**
  - ![Biểu đồ hoạt động Sử dụng voucher](images/ad_kh_voucher.png)
  - ![Biểu đồ hoạt động Phương thức thanh toán](images/ad_kh_pttt.png)
- **f) Usecase Lịch sử mua hàng:**
  - ![Biểu đồ hoạt động Xem đơn đã mua](images/ad_kh_xem_don.png)
  - ![Biểu đồ hoạt động Mua lại đơn hàng](images/ad_kh_mua_lai.png)
- **g) Usecase Tương tác:**
  - ![Biểu đồ hoạt động Thêm đánh giá](images/ad_kh_them_dg.png)
  - ![Biểu đồ hoạt động Sửa đánh giá](images/ad_kh_sua_dg.png)
  - ![Biểu đồ hoạt động Xóa đánh giá](images/ad_kh_xoa_dg.png)

---

#### 3.2.4. Biểu đồ trình tự

- **a) Nhân viên:**
  - ![Biểu đồ trình tự Đăng nhập](images/sq_nv_dang_nhap.png)
  - ![Biểu đồ trình tự Thêm sản phẩm](images/sq_nv_them_sp.png)
  - ![Biểu đồ trình tự Sửa sản phẩm](images/sq_nv_sua_sp.png)
  - ![Biểu đồ trình tự Xóa sản phẩm](images/sq_nv_xoa_sp.png)
  - ![Biểu đồ trình tự Quản lý hàng hóa](images/sq_nv_ql_hh.png)
  - ![Biểu đồ trình tự Tạo hóa đơn](images/sq_nv_tao_hd.png)
  - ![Biểu đồ trình tự Cập nhật hóa đơn](images/sq_nv_cap_nhat_hd.png)
  - ![Biểu đồ trình tự Hủy đơn hàng](images/sq_nv_huy_hd.png)
  - ![Biểu đồ trình tự Đăng bài viết](images/sq_nv_dang_bai.png)
  - ![Biểu đồ trình tự Chỉnh sửa bài viết](images/sq_nv_sua_bai.png)
  - ![Biểu đồ trình tự Xóa bài viết](images/sq_nv_xoa_bai.png)
  - ![Biểu đồ trình tự Thêm khách hàng](images/sq_nv_them_kh.png)
  - ![Biểu đồ trình tự Cập nhật thông tin khách hàng](images/sq_nv_cap_nhat_kh.png)
  - ![Biểu đồ trình tự Tìm kiếm khách hàng](images/sq_nv_tim_kiem_kh.png)
  - ![Biểu đồ trình tự Xóa khách hàng](images/sq_nv_xoa_kh.png)

- **b) Quản lý:**
  - ![Biểu đồ trình tự Thêm nhân viên](images/sq_ql_them_nv.png)
  - ![Biểu đồ trình tự Cập nhật thông tin nhân viên](images/sq_ql_cap_nhat_nv.png)
  - ![Biểu đồ trình tự Xóa nhân viên](images/sq_ql_xoa_nv.png)
  - ![Biểu đồ trình tự Thêm nhiệm vụ](images/sq_ql_them_nvu.png)
  - ![Biểu đồ trình tự Sửa nhiệm vụ](images/sq_ql_sua_nvu.png)
  - ![Biểu đồ trình tự Xóa nhiệm vụ](images/sq_ql_xoa_nvu.png)
  - ![Biểu đồ trình tự Thêm nhà cung cấp](images/sq_ql_them_ncc.png)
  - ![Biểu đồ trình tự Cập nhật thông tin nhà cung cấp](images/sq_ql_cap_nhat_ncc.png)
  - ![Biểu đồ trình tự Xóa nhà cung cấp](images/sq_ql_xoa_ncc.png)
  - ![Biểu đồ trình tự Thống kê](images/sq_ql_thong_ke.png)

- **c) Khách hàng:**
  - ![Biểu đồ trình tự Đăng ký tài khoản](images/sq_kh_dang_ky.png)
  - ![Biểu đồ trình tự Đăng nhập tài khoản](images/sq_kh_dang_nhap.png)
  - ![Biểu đồ trình tự Cập nhật thông tin tài khoản](images/sq_kh_cap_nhat_tk.png)
  - ![Biểu đồ trình tự Đổi mật khẩu tài khoản](images/sq_kh_doi_mk.png)
  - ![Biểu đồ trình tự Xem sản phẩm](images/sq_kh_xem_sp.png)
  - ![Biểu đồ trình tự Thêm sản phẩm vào giỏ hàng](images/sq_kh_them_gio.png)
  - ![Biểu đồ trình tự Cập nhật giỏ hàng](images/sq_kh_cap_nhat_gio.png)
  - ![Biểu đồ trình tự Xóa giỏ hàng](images/sq_kh_xoa_gio.png)
  - ![Biểu đồ trình tự Sửa thông tin giao hàng](images/sq_kh_sua_gh.png)
  - ![Biểu đồ trình tự Theo dõi tình trạng đơn hàng](images/sq_kh_theo_doi_dh.png)
  - ![Biểu đồ trình tự Hủy đơn hàng](images/sq_kh_huy_dh.png)
  - ![Biểu đồ trình tự Sử dụng voucher](images/sq_kh_voucher.png)
  - ![Biểu đồ trình tự Phương thức thanh toán](images/sq_kh_pttt.png)
  - ![Biểu đồ trình tự Xem đơn đã mua](images/sq_kh_xem_don.png)
  - ![Biểu đồ trình tự Mua lại đơn hàng](images/sq_kh_mua_lai.png)
  - ![Biểu đồ trình tự Thêm đánh giá](images/sq_kh_them_dg.png)
  - ![Biểu đồ trình tự Sửa đánh giá](images/sq_kh_sua_dg.png)
  - ![Biểu đồ trình tự Xóa đánh giá](images/sq_kh_xoa_dg.png)

---

#### 3.2.5. Biểu đồ lớp và biểu đồ trạng thái

##### 3.2.5.1. Biểu đồ lớp
![Biểu đồ lớp hệ thống](images/class_diagram.png)

##### 3.2.5.2. Biểu đồ trạng thái
- ![Biểu đồ trạng thái của lớp Giỏ hàng](images/state_gio_hang.png)
- ![Biểu đồ trạng thái của lớp Sản phẩm](images/state_san_pham.png)
- ![Biểu đồ trạng thái của lớp Tài khoản](images/state_tai_khoan.png)
- ![Biểu đồ trạng thái của lớp Hóa đơn](images/state_hoa_don.png)
- ![Biểu đồ trạng thái của lớp Nhà cung cấp](images/state_ncc.png)

---

#### 3.2.6. Thiết kế cơ sở dữ liệu

Hệ thống quản lý quán trà sữa được triển khai trên nền tảng hệ quản trị cơ sở dữ liệu quan hệ **MySQL 8.0**, sử dụng bảng mã ký tự `utf8mb4` (`utf8mb4_unicode_ci`) đảm bảo lưu trữ chuẩn xác tiếng Việt có dấu và các ký tự đặc biệt. Cơ sở dữ liệu được thiết kế theo chuẩn hóa bậc 3 (3NF), đảm bảo tính toàn vẹn dữ liệu, triệt tiêu sự dư thừa thông tin, đồng thời tối ưu hóa hiệu năng truy vấn cho các hoạt động bán hàng trực tuyến, thanh toán chuyển khoản VietQR thời gian thực, quản lý kho nguyên liệu và kiểm soát vận hành nội bộ.

##### 3.2.6.1. Danh mục các bảng thực thể trong hệ thống
Cơ sở dữ liệu của hệ thống bao gồm 12 bảng chính, phục vụ toàn diện các nghiệp vụ của quán trà sữa:

| STT | Tên bảng (Table Name) | Ý nghĩa nghiệp vụ & Chức năng |
| :---: | :--- | :--- |
| 1 | `tai_khoan` | Quản lý tài khoản người dùng, mã hóa mật khẩu bcrypt, phân quyền truy cập (Admin, Nhân viên, Khách hàng). |
| 2 | `nhan_vien` | Lưu trữ hồ sơ nhân viên, mã nhân viên, chức vụ (Quản lý, Pha chế, Thu ngân), ca làm việc và mức lương. |
| 3 | `khach_hang` | Thông tin khách hàng, số điện thoại, địa chỉ giao hàng, tích lũy điểm thưởng và phân hạng thành viên. |
| 4 | `nha_cung_cap` | Danh bạ nhà cung cấp nguyên liệu (trà, sữa, topping, ly cốc, bao bì), đầu mối liên hệ và ghi chú hợp đồng. |
| 5 | `san_pham` | Menu đồ uống và bánh ngọt, mã SKU, danh mục, giá bán gốc, giá khuyến mãi, số lượng tồn kho và lượt bán. |
| 6 | `topping` | Danh mục các loại topping thêm cho trà sữa (trân châu, thạch, kem cheese...) kèm đơn giá phụ thu. |
| 7 | `don_hang` | Thông tin tổng thể đơn hàng, mã đơn (TS-xxxx, POS-xxxx), thông tin nhận hàng, phương thức thanh toán, trạng thái đơn và tổng tiền. |
| 8 | `chi_tiet_don_hang` | Chi tiết từng ly đồ uống trong đơn: kích thước (M/L), định lượng đường, đá, danh sách topping đi kèm, đơn giá và thành tiền. |
| 9 | `thanh_toan` | Nhật ký giao dịch thanh toán (VietQR, MoMo, ZaloPay, COD), mã giao dịch cổng, trạng thái thanh toán và thời gian giao dịch. |
| 10 | `vouchers` | Mã khuyến mãi giảm giá, hình thức giảm (% hoặc tiền mặt), giá trị giảm, đơn hàng tối thiểu và thời hạn áp dụng. |
| 11 | `bai_viet` | Quản lý bài viết truyền thông, tin tức ưu đãi sự kiện, banner quảng bá hiển thị trên trang chủ website. |
| 12 | `reviews` | Đánh giá, xếp hạng sao (1-5 sao), bình luận cảm nhận của khách hàng về món và phản hồi chăm sóc từ quản lý. |

##### 3.2.6.2. Cấu trúc chi tiết các trường trong cơ sở dữ liệu hiện tại

**Bảng 3.1. Cấu trúc bảng `tai_khoan` (Quản lý Tài Khoản)**

| STT | Tên trường | Kiểu dữ liệu | Khóa | Null | Mô tả ý nghĩa nghiệp vụ |
| :---: | :--- | :--- | :---: | :---: | :--- |
| 1 | `id` | `bigint unsigned` | PK | NO | Khóa chính tự tăng (ID tài khoản duy nhất) |
| 2 | `ten_dang_nhap` | `varchar(50)` | UNI | NO | Tên đăng nhập hệ thống (duy nhất, không trùng lặp) |
| 3 | `mat_khau_hash` | `varchar(255)` | | NO | Mật khẩu mã hóa một chiều bằng thuật toán BCrypt an toàn |
| 4 | `email` | `varchar(100)` | UNI | YES | Địa chỉ hòm thư điện tử liên hệ |
| 5 | `so_dien_thoai` | `varchar(15)` | UNI | NO | Số điện thoại đăng ký (duy nhất, định danh) |
| 6 | `vai_tro` | `enum('admin','nhan_vien','khach_hang')` | UNI | NO | Vai trò phân quyền: admin, nhan_vien, khach_hang |
| 7 | `trang_thai` | `enum('hoat_dong','tam_khoa','cho_kich_hoat')` | | NO | Trạng thái: hoat_dong, tam_khoa, cho_kich_hoat |
| 8 | `refresh_token` | `text` | | YES | Token JWT cấp quyền phiên làm việc |
| 9 | `lan_dang_nhap_cuoi` | `datetime` | | YES | Thời điểm đăng nhập gần nhất |
| 10 | `ngay_tao` | `datetime` | | NO | Thời gian khởi tạo tài khoản |
| 11 | `ngay_cap_nhat` | `datetime` | | NO | Thời gian cập nhật thông tin gần nhất |

**Bảng 3.2. Cấu trúc bảng `nhan_vien` (Quản lý Nhân Viên & Chức Vụ)**

| STT | Tên trường | Kiểu dữ liệu | Khóa | Null | Mô tả ý nghĩa nghiệp vụ |
| :---: | :--- | :--- | :---: | :---: | :--- |
| 1 | `id` | `bigint unsigned` | PK | NO | Khóa chính tự tăng (ID nhân viên) |
| 2 | `tai_khoan_id` | `bigint unsigned` | FK | NO | Khóa ngoại liên kết bảng `tai_khoan` (ON DELETE CASCADE) |
| 3 | `ma_nhan_vien` | `varchar(20)` | UNI | NO | Mã nhân viên (NV001, NV002... duy nhất) |
| 4 | `ho_ten` | `varchar(100)` | | NO | Họ và tên đầy đủ của nhân sự |
| 5 | `chuc_vu` | `varchar(50)` | | NO | Chức danh nghiệp vụ: Quản Lý, Nhân Viên Pha Chế, Thu Ngân |
| 6 | `cccd` | `varchar(20)` | UNI | YES | Trường thông tin nghiệp vụ |
| 7 | `ngay_sinh` | `date` | | YES | Trường thông tin nghiệp vụ |
| 8 | `gioi_tinh` | `enum('nam','nu','khac')` | | YES | Trường thông tin nghiệp vụ |
| 9 | `dia_chi` | `varchar(255)` | | YES | Trường thông tin nghiệp vụ |
| 10 | `luong_co_ban` | `decimal(12,2)` | | NO | Mức lương cơ bản thỏa thuận (VND) |
| 11 | `ngay_vao_lam` | `date` | | NO | Ngày chính thức nhận việc tại quán |
| 12 | `trang_thai_lam_viec` | `enum('dang_lam','nghi_phep','da_thoi_viec')` | | NO | Trường thông tin nghiệp vụ |
| 13 | `ngay_tao` | `datetime` | | NO | Thời gian ghi nhận nhân viên vào hệ thống |
| 14 | `ngay_cap_nhat` | `datetime` | | NO | Thời gian cập nhật hồ sơ gần nhất |

**Bảng 3.3. Cấu trúc bảng `khach_hang` (Khách Hàng & Điểm Thưởng)**

| STT | Tên trường | Kiểu dữ liệu | Khóa | Null | Mô tả ý nghĩa nghiệp vụ |
| :---: | :--- | :--- | :---: | :---: | :--- |
| 1 | `id` | `bigint unsigned` | PK | NO | Khóa chính tự tăng (ID khách hàng) |
| 2 | `tai_khoan_id` | `bigint unsigned` | FK | NO | Khóa ngoại liên kết bảng `tai_khoan` |
| 3 | `ho_ten` | `varchar(100)` | | NO | Họ và tên khách hàng |
| 4 | `dia_chi_mac_dinh` | `varchar(255)` | | YES | Trường thông tin nghiệp vụ |
| 5 | `diem_tich_luy` | `int unsigned` | | NO | Điểm thưởng loyalty (mỗi 10.000đ tích lũy 1 điểm) |
| 6 | `hang_thanh_vien` | `enum('dong','bac','vang','kim_cuong')` | UNI | NO | Hạng thành viên: dong, bac, vang, kim_cuong |
| 7 | `tong_chi_tieu` | `decimal(15,2)` | | NO | Tổng tích lũy tiền khách hàng đã thanh toán thành công |
| 8 | `so_don_da_mua` | `int unsigned` | | NO | Trường thông tin nghiệp vụ |
| 9 | `ngay_tao` | `datetime` | | NO | Ngày gia nhập làm thành viên |
| 10 | `ngay_cap_nhat` | `datetime` | | NO | Thời gian cập nhật thông tin khách hàng |

**Bảng 3.4. Cấu trúc bảng `nha_cung_cap` (Nhà Cung Cấp Nguyên Liệu)**

| STT | Tên trường | Kiểu dữ liệu | Khóa | Null | Mô tả ý nghĩa nghiệp vụ |
| :---: | :--- | :--- | :---: | :---: | :--- |
| 1 | `id` | `bigint unsigned` | PK | NO | Khóa chính tự tăng (ID nhà cung cấp) |
| 2 | `ma_ncc` | `varchar(20)` | UNI | NO | Mã nhà cung cấp (NCC-TRA, NCC-SUA... duy nhất) |
| 3 | `ten_nha_cung_cap` | `varchar(150)` | | NO | Trường thông tin nghiệp vụ |
| 4 | `nguoi_dai_dien` | `varchar(100)` | | YES | Trường thông tin nghiệp vụ |
| 5 | `so_dien_thoai` | `varchar(15)` | | NO | Số điện thoại hotline đặt hàng nhập |
| 6 | `email` | `varchar(100)` | | YES | Email gửi đơn đặt hàng / hóa đơn VAT |
| 7 | `dia_chi` | `varchar(255)` | | YES | Địa chỉ văn phòng / kho hàng nhà cung cấp |
| 8 | `danh_muc_nguyen_lieu` | `text` | | YES | Trường thông tin nghiệp vụ |
| 9 | `trang_thai` | `enum('dang_hop_tac','tam_dung')` | | NO | Trạng thái đối tác: 1 (Đang hợp tác), 0 (Tạm ngưng) |
| 10 | `ngay_tao` | `datetime` | | NO | Thời gian thêm nhà cung cấp vào hệ thống |
| 11 | `ngay_cap_nhat` | `datetime` | | NO | Trường thông tin nghiệp vụ |

**Bảng 3.5. Cấu trúc bảng `san_pham` (Menu Đồ Uống & Bánh)**

| STT | Tên trường | Kiểu dữ liệu | Khóa | Null | Mô tả ý nghĩa nghiệp vụ |
| :---: | :--- | :--- | :---: | :---: | :--- |
| 1 | `id` | `bigint unsigned` | PK | NO | Khóa chính tự tăng (ID sản phẩm) |
| 2 | `ma_sku` | `varchar(30)` | UNI | NO | Mã quản lý tồn kho SKU (TS-TRUYENTHONG... duy nhất) |
| 3 | `nha_cung_cap_id` | `bigint unsigned` | FK | YES | Khóa ngoại liên kết bảng `nha_cung_cap` |
| 4 | `danh_muc` | `enum('mochi','tiramisu','tra-sua','tra-trai-cay','da-xay','ca-phe','combo')` | UNI | NO | Phân loại món: mochi, tiramisu, tra-sua, tra-trai-cay, da-xay, ca-phe, combo |
| 5 | `ten_san_pham` | `varchar(150)` | | NO | Tên đồ uống / bánh hiển thị cho khách |
| 6 | `mo_ta` | `text` | | YES | Mô tả hương vị, nguyên liệu món |
| 7 | `gia_goc` | `decimal(12,2)` | | NO | Đơn giá niêm yết tiêu chuẩn (Size M) |
| 8 | `gia_khuyen_mai` | `decimal(12,2)` | | YES | Đơn giá ưu đãi (nếu có giảm giá) |
| 9 | `hinh_anh_url` | `varchar(500)` | | NO | Đường dẫn ảnh sản phẩm |
| 10 | `so_luong_ton` | `int` | | NO | Số lượng có thể phục vụ trong ngày |
| 11 | `da_ban` | `int unsigned` | UNI | NO | Tổng số lượng cốc/bánh đã bán ra |
| 12 | `danh_gia_tb` | `decimal(2,1)` | | NO | Điểm đánh giá trung bình của khách hàng (1.0 - 5.0) |
| 13 | `trang_thai` | `tinyint(1)` | | NO | Trạng thái kinh doanh: 1 (Đang mở bán), 0 (Tạm hết) |
| 14 | `ngay_tao` | `datetime` | | NO | Thời gian tạo món |
| 15 | `ngay_cap_nhat` | `datetime` | | NO | Thời gian cập nhật món gần nhất |

**Bảng 3.6. Cấu trúc bảng `topping` (Topping Trà Sữa)**

| STT | Tên trường | Kiểu dữ liệu | Khóa | Null | Mô tả ý nghĩa nghiệp vụ |
| :---: | :--- | :--- | :---: | :---: | :--- |
| 1 | `id` | `bigint unsigned` | PK | NO | Khóa chính tự tăng (ID topping) |
| 2 | `ma_topping` | `varchar(30)` | UNI | NO | Mã topping (TOP-TRANCHAU... duy nhất) |
| 3 | `ten_topping` | `varchar(100)` | | NO | Tên topping thêm (Trân châu hoàng kim, Kem cheese...) |
| 4 | `gia_them` | `decimal(12,2)` | | NO | Đơn giá cộng thêm khi chọn kèm (VND) |
| 5 | `trang_thai` | `tinyint(1)` | | NO | Trạng thái topping: 1 (Còn hàng), 0 (Tạm hết) |
| 6 | `ngay_tao` | `datetime` | | NO | Thời gian khởi tạo topping |

**Bảng 3.7. Cấu trúc bảng `don_hang` (Quản Lý Đơn Hàng)**

| STT | Tên trường | Kiểu dữ liệu | Khóa | Null | Mô tả ý nghĩa nghiệp vụ |
| :---: | :--- | :--- | :---: | :---: | :--- |
| 1 | `id` | `bigint unsigned` | PK | NO | Khóa chính tự tăng (ID đơn hàng nội bộ) |
| 2 | `ma_don_hang` | `varchar(30)` | UNI | NO | Mã đơn hàng hiển thị (TS-3581, POS-478438... duy nhất) |
| 3 | `khach_hang_id` | `bigint unsigned` | FK | YES | Khóa ngoại liên kết bảng `khach_hang` |
| 4 | `ten_nguoi_nhan` | `varchar(100)` | | NO | Họ tên người nhận trà sữa |
| 5 | `sdt_nguoi_nhan` | `varchar(15)` | UNI | NO | Số điện thoại nhận hàng |
| 6 | `dia_chi_giao_hang` | `varchar(255)` | | NO | Địa chỉ giao hàng tận nơi hoặc 'Tại quán' |
| 7 | `ghi_chu` | `text` | | YES | Ghi chú đặc biệt từ khách hàng |
| 8 | `voucher_id` | `bigint unsigned` | FK | YES | Trường thông tin nghiệp vụ |
| 9 | `nhan_vien_id` | `bigint unsigned` | FK | YES | Trường thông tin nghiệp vụ |
| 10 | `tong_tien_mon` | `decimal(12,2)` | | NO | Trường thông tin nghiệp vụ |
| 11 | `phi_van_chuyen` | `decimal(12,2)` | | NO | Phí giao hàng shipper |
| 12 | `so_tien_giam_gia` | `decimal(12,2)` | | NO | Trường thông tin nghiệp vụ |
| 13 | `tong_thanh_toan` | `decimal(12,2)` | | NO | Tổng số tiền thực tế khách phải trả |
| 14 | `trang_thai_don_hang` | `enum('pending','confirmed','preparing','shipping','completed','cancelled')` | UNI | NO | Tiến trình đơn: cho_xac_nhan, dang_pha_che, dang_giao_hang, da_giao, da_huy |
| 15 | `ngay_dat` | `datetime` | UNI | NO | Thời điểm đặt hàng |
| 16 | `ngay_cap_nhat` | `datetime` | | NO | Thời điểm cập nhật trạng thái đơn gần nhất |

**Bảng 3.8. Cấu trúc bảng `chi_tiet_don_hang` (Chi Tiết Món & Tùy Chọn Pha Chế)**

| STT | Tên trường | Kiểu dữ liệu | Khóa | Null | Mô tả ý nghĩa nghiệp vụ |
| :---: | :--- | :--- | :---: | :---: | :--- |
| 1 | `id` | `bigint unsigned` | PK | NO | Khóa chính tự tăng (ID chi tiết dòng sản phẩm) |
| 2 | `don_hang_id` | `bigint unsigned` | FK | NO | Khóa ngoại liên kết bảng `don_hang` (ON DELETE CASCADE) |
| 3 | `san_pham_id` | `bigint unsigned` | FK | NO | Khóa ngoại liên kết bảng `san_pham` |
| 4 | `ten_san_pham` | `varchar(150)` | | NO | Trường thông tin nghiệp vụ |
| 5 | `kich_thuoc` | `enum('M','L','XL')` | | NO | Kích cỡ ly: M (Tiêu chuẩn), L (Lớn +5.000đ) |
| 6 | `muc_duong` | `varchar(10)` | | NO | Tùy chọn độ ngọt: 0%, 30%, 50%, 70%, 100% |
| 7 | `muc_da` | `varchar(10)` | | NO | Tùy chọn lượng đá: 0%, 30%, 50%, 70%, 100% |
| 8 | `danh_sach_topping` | `json` | | YES | Trường thông tin nghiệp vụ |
| 9 | `don_gia` | `decimal(12,2)` | | NO | Đơn giá 1 ly (đã gồm phụ thu size và topping) |
| 10 | `so_luong` | `int unsigned` | | NO | Số lượng ly trà sữa của dòng này |
| 11 | `thanh_tien` | `decimal(12,2)` | | NO | Thành tiền (`so_luong * don_gia`) |

**Bảng 3.9. Cấu trúc bảng `thanh_toan` (Nhật Ký Thanh Toán VietQR / Tiền Mặt)**

| STT | Tên trường | Kiểu dữ liệu | Khóa | Null | Mô tả ý nghĩa nghiệp vụ |
| :---: | :--- | :--- | :---: | :---: | :--- |
| 1 | `id` | `bigint unsigned` | PK | NO | Khóa chính tự tăng (ID bản ghi thanh toán) |
| 2 | `don_hang_id` | `bigint unsigned` | FK | NO | Khóa ngoại duy nhất liên kết bảng `don_hang` (ON DELETE CASCADE) |
| 3 | `phuong_thuc` | `enum('vietqr','momo','zalopay','vnpay','cod')` | | NO | Phương thức thanh toán: vietqr (VietinBank), momo, zalopay, vnpay, cod |
| 4 | `ma_giao_dich_cong` | `varchar(100)` | | YES | Mã tham chiếu chuyển khoản hoặc mã giao dịch |
| 5 | `so_tien` | `decimal(12,2)` | | NO | Số tiền thực tế thanh toán giao dịch |
| 6 | `trang_thai` | `enum('cho_thanh_toan','da_thanh_toan','thanh_cong','that_bai','da_hoan_tien')` | UNI | NO | Trạng thái: cho_thanh_toan, da_thanh_toan, thanh_cong, that_bai, da_hoan_tien |
| 7 | `thoi_gian_thanh_toan` | `datetime` | | YES | Thời điểm hệ thống ghi nhận nhận được tiền |
| 8 | `du_lieu_webhook` | `json` | | YES | Dữ liệu JSON payload nhận từ cổng thanh toán |
| 9 | `ngay_tao` | `datetime` | | NO | Thời gian tạo yêu cầu thanh toán |

**Bảng 3.10. Cấu trúc bảng `vouchers` (Mã Khuyến Mãi & Voucher)**

| STT | Tên trường | Kiểu dữ liệu | Khóa | Null | Mô tả ý nghĩa nghiệp vụ |
| :---: | :--- | :--- | :---: | :---: | :--- |
| 1 | `id` | `bigint unsigned` | PK | NO | Khóa chính tự tăng (ID voucher) |
| 2 | `ma_voucher` | `varchar(30)` | UNI | NO | Mã code voucher (FREESHIP, GIAM20K... duy nhất) |
| 3 | `loai_giam` | `enum('phan_tram','tien_mat')` | | NO | Hình thức giảm: phan_tram (Giảm %), tien_mat (Giảm tiền mặt) |
| 4 | `gia_tri_giam` | `decimal(12,2)` | | NO | Giá trị giảm (10% hoặc 20.000đ) |
| 5 | `giam_toi_da` | `decimal(12,2)` | | YES | Mức tiền giảm tối đa (áp dụng cho %) |
| 6 | `don_hang_toi_thieu` | `decimal(12,2)` | | NO | Giá trị đơn hàng tối thiểu |
| 7 | `so_luong_phat_hanh` | `int unsigned` | | NO | Tổng số lượng voucher phát hành |
| 8 | `so_luong_da_dung` | `int unsigned` | | NO | Số lượng voucher đã dùng |
| 9 | `ngay_bat_dau` | `datetime` | UNI | NO | Thời điểm bắt đầu hiệu lực |
| 10 | `ngay_ket_thuc` | `datetime` | | NO | Thời điểm hết hạn hiệu lực |
| 11 | `mo_ta` | `varchar(255)` | | YES | Mô tả chi tiết thể lệ chương trình khuyến mãi |
| 12 | `trang_thai` | `tinyint(1)` | | NO | Trạng thái voucher: 1 (Kích hoạt), 0 (Hết hạn/Tắt) |
| 13 | `ngay_tao` | `datetime` | | NO | Thời gian tạo mã |

**Bảng 3.11. Cấu trúc bảng `bai_viet` (Tin Tức & Truyền Thông Marketing)**

| STT | Tên trường | Kiểu dữ liệu | Khóa | Null | Mô tả ý nghĩa nghiệp vụ |
| :---: | :--- | :--- | :---: | :---: | :--- |
| 1 | `id` | `bigint unsigned` | PK | NO | Khóa chính tự tăng (ID bài viết) |
| 2 | `tac_gia_id` | `bigint unsigned` | FK | NO | Khóa ngoại liên kết bảng `tai_khoan` người đăng |
| 3 | `tieu_de` | `varchar(255)` | | NO | Tiêu đề bài viết tin tức / khuyến mãi |
| 4 | `slug` | `varchar(255)` | UNI | NO | Đường dẫn thân thiện SEO (duy nhất) |
| 5 | `loai_bai_viet` | `enum('tin_tuc','khuyen_mai','banner_hero','thong_bao')` | UNI | NO | Trường thông tin nghiệp vụ |
| 6 | `anh_dai_dien` | `varchar(500)` | | YES | Trường thông tin nghiệp vụ |
| 7 | `tom_tat` | `text` | | YES | Đoạn mô tả ngắn tóm tắt bài viết |
| 8 | `noi_dung` | `longtext` | | YES | Toàn bộ nội dung chi tiết bài viết (HTML) |
| 9 | `luot_xem` | `int unsigned` | | NO | Trường thông tin nghiệp vụ |
| 10 | `trang_thai` | `enum('nhap','xuat_ban','an')` | | NO | Trạng thái bài đăng: ban_nhap, xuat_ban, an |
| 11 | `ngay_dang` | `datetime` | | NO | Thời gian xuất bản bài viết |
| 12 | `ngay_cap_nhat` | `datetime` | | NO | Thời gian chỉnh sửa gần nhất |

**Bảng 3.12. Cấu trúc bảng `reviews` (Đánh Giá & Nhận Xét Khách Hàng)**

| STT | Tên trường | Kiểu dữ liệu | Khóa | Null | Mô tả ý nghĩa nghiệp vụ |
| :---: | :--- | :--- | :---: | :---: | :--- |
| 1 | `id` | `bigint unsigned` | PK | NO | Khóa chính tự tăng (ID đánh giá) |
| 2 | `khach_hang_id` | `bigint unsigned` | FK | NO | Khóa ngoại liên kết bảng `khach_hang` |
| 3 | `san_pham_id` | `bigint unsigned` | FK | NO | Khóa ngoại liên kết bảng `san_pham` |
| 4 | `don_hang_id` | `bigint unsigned` | FK | YES | Khóa ngoại liên kết bảng `don_hang` |
| 5 | `so_sao` | `tinyint unsigned` | | NO | Số sao đánh giá độ hài lòng (1 đến 5 sao) |
| 6 | `noi_dung` | `text` | | YES | Trường thông tin nghiệp vụ |
| 7 | `hinh_anh_kem_theo` | `json` | | YES | Mảng JSON đường dẫn các hình ảnh thực tế |
| 8 | `phan_hoi_admin` | `text` | | YES | Câu trả lời giải đáp từ quản lý cửa hàng |
| 9 | `trang_thai_hien_thi` | `tinyint(1)` | | NO | Trạng thái hiển thị: 1 (Hiển thị), 0 (Ẩn) |
| 10 | `ngay_tao` | `datetime` | | NO | Thời điểm khách hàng gửi đánh giá |

##### 3.2.6.3. Mối quan hệ và các ràng buộc toàn vẹn (Foreign Key Constraints)
Để đảm bảo dữ liệu luôn nhất quán, không xảy ra mâu thuẫn hoặc thất lạc bản ghi con khi cập nhật hay xóa dữ liệu cha, hệ thống đã thiết lập các ràng buộc khóa ngoại (Foreign Keys) với cơ chế `CASCADE` và `SET NULL` chặt chẽ:

| STT | Bảng con (Khóa ngoại) | Bảng cha tham chiếu | Cơ chế khi XÓA (ON DELETE) | Ý nghĩa nghiệp vụ đảm bảo toàn vẹn |
| :---: | :--- | :--- | :---: | :--- |
| 1 | `chi_tiet_don_hang` (`don_hang_id`) | `don_hang` (`id`) | `CASCADE` | Khi xóa đơn hàng, toàn bộ các món trong chi tiết đơn tự động xóa theo. |
| 2 | `thanh_toan` (`don_hang_id`) | `don_hang` (`id`) | `CASCADE` | Khi xóa đơn hàng, bản ghi giao dịch thanh toán tương ứng tự động xóa sạch. |
| 3 | `reviews` (`don_hang_id`) | `don_hang` (`id`) | `SET NULL` | Khi đơn hàng bị xóa, đánh giá của khách vẫn được lưu lại làm dữ liệu thống kê. |
| 4 | `chi_tiet_don_hang` (`san_pham_id`) | `san_pham` (`id`) | `RESTRICT` | Không thể xóa sản phẩm khi vẫn còn tồn tại đơn hàng đã mua sản phẩm đó. |
| 5 | `san_pham` (`nha_cung_cap_id`) | `nha_cung_cap` (`id`) | `SET NULL` | Khi ngưng hợp tác với nhà cung cấp, sản phẩm không bị xóa mà chỉ xóa mã NCC. |
| 6 | `nhan_vien` (`tai_khoan_id`) | `tai_khoan` (`id`) | `CASCADE` | Khi xóa tài khoản nhân viên, hồ sơ nhân sự liên kết tự động được đồng bộ. |
| 7 | `khach_hang` (`tai_khoan_id`) | `tai_khoan` (`id`) | `CASCADE` | Đảm bảo tính đồng bộ giữa tài khoản đăng nhập và thông tin tích điểm. |
| 8 | `bai_viet` (`tac_gia_id`) | `tai_khoan` (`id`) | `CASCADE` | Liên kết bài viết truyền thông với tài khoản người biên soạn tin tức. |

---

## CHƯƠNG 4. XÂY DỰNG CHƯƠNG TRÌNH

### 4.1. Công nghệ và môi trường xây dựng
Dựa trên kết quả phân tích và thiết kế ở Chương 3, chương trình được xây dựng với các công nghệ đã trình bày ở Chương 2:
- **Giao diện người dùng (frontend):** React.js.
- **Xử lý nghiệp vụ phía server (backend):** Framework Laravel (PHP).
- **Cơ sở dữ liệu:** MySQL.
- **Môi trường triển khai:** hệ điều hành Windows, trình duyệt Chrome.

Chương trình hiện thực hóa các nhóm chức năng: Tài khoản; Sản phẩm; Giỏ hàng – Đặt hàng – Thanh toán; Quản lý nhân viên/khách hàng/nhà cung cấp; Quản lý đơn hàng; Quản lý truyền thông và Thống kê, tương ứng với các use case đã đặc tả ở mục 3.2.

### 4.2. Giao diện chương trình
Dưới đây là một số giao diện chính của chương trình, ở cả phía khách hàng và phía quản trị (quản lý/nhân viên):

- ![Hình 4.12. Giao diện đăng ký](images/ui_dang_ky.png) *Hình 4.12. Giao diện đăng ký*
- ![Hình 4.13. Giao diện đăng nhập](images/ui_dang_nhap.png) *Hình 4.13. Giao diện đăng nhập*
- ![Hình 4.14. Giao diện trang chủ](images/ui_trang_chu.png) *Hình 4.14. Giao diện trang chủ*
- ![Hình 4.15. Giao diện sản phẩm](images/ui_san_pham.png) *Hình 4.15. Giao diện sản phẩm*
- ![Hình 4.16. Giao diện giỏ hàng](images/ui_gio_hang.png) *Hình 4.16. Giao diện giỏ hàng*
- ![Hình 4.17. Giao diện đơn hàng](images/ui_don_hang.png) *Hình 4.17. Giao diện đơn hàng*
- ![Hình 4.18. Giao diện tìm kiếm](images/ui_tim_kiem.png) *Hình 4.18. Giao diện tìm kiếm*
- ![Hình 4.19. Giao diện thanh toán](images/ui_thanh_toan.png) *Hình 4.19. Giao diện thanh toán*
- ![Hình 4.20. Giao diện thống kê quản lý](images/ui_thong_ke.png) *Hình 4.20. Giao diện thống kê quản lý*
- ![Hình 4.21. Giao diện quản lý nhân viên](images/ui_ql_nhan_vien.png) *Hình 4.21. Giao diện quản lý nhân viên*
- ![Hình 4.22. Giao diện quản lý sản phẩm](images/ui_ql_san_pham.png) *Hình 4.22. Giao diện quản lý sản phẩm*
- ![Hình 4.23. Giao diện quản lý khách hàng](images/ui_ql_khach_hang.png) *Hình 4.23. Giao diện quản lý khách hàng*
- ![Hình 4.24. Giao diện quản lý nhà cung cấp](images/ui_ql_ncc.png) *Hình 4.24. Giao diện quản lý nhà cung cấp*
- ![Hình 4.25. Giao diện quản lý voucher](images/ui_ql_voucher.png) *Hình 4.25. Giao diện quản lý voucher*
- ![Hình 4.26. Giao diện quản lý truyền thông](images/ui_ql_truyen_thong.png) *Hình 4.26. Giao diện quản lý truyền thông*
- ![Hình 4.27. Giao diện gọi món](images/ui_goi_mon.png) *Hình 4.27. Giao diện gọi món*
- ![Hình 4.28. Giao diện quản lý đơn hàng](images/ui_ql_don_hang.png) *Hình 4.28. Giao diện quản lý đơn hàng*

### 4.3. Kiểm thử

#### 4.3.1. Thực hiện kiểm thử chức năng đăng nhập

| TC ID | Tên kịch bản | Bước thực hiện | Dữ liệu test | Kết quả mong đợi | Kết quả thực tế |
| :--- | :--- | :--- | :--- | :--- | :---: |
| TC01 | Đăng nhập thành công | 1. Mở trang đăng nhập<br>2. Nhập username đúng<br>3. Nhập password đúng<br>4. Nhấn Login | `admin` / `123456` | Đăng nhập thành công, chuyển vào trang hệ thống | Pass |
| TC02 | Đăng nhập với username đúng, password sai | 1. Mở trang đăng nhập<br>2. Nhập username đúng<br>3. Nhập password sai<br>4. Nhấn Login | `admin` / `a` | Không đăng nhập, hiển thị thông báo sai tài khoản hoặc mật khẩu | Pass |
| TC03 | Đăng nhập với username đúng, password rỗng | 1. Mở trang đăng nhập<br>2. Nhập username đúng<br>3. Để trống password<br>4. Nhấn Login | `admin` / rỗng | Không đăng nhập, hiển thị thông báo yêu cầu nhập password hoặc báo lỗi đăng nhập | Pass |
| TC04 | Đăng nhập với username sai, password đúng | 1. Mở trang đăng nhập<br>2. Nhập username sai<br>3. Nhập password đúng<br>4. Nhấn Login | `ad` / `123456` | Không đăng nhập, hiển thị thông báo sai tài khoản hoặc mật khẩu | Pass |
| TC05 | Đăng nhập với username sai, password sai | 1. Mở trang đăng nhập<br>2. Nhập username sai<br>3. Nhập password sai<br>4. Nhấn Login | `adm` / `adm` | Không đăng nhập, hiển thị thông báo sai tài khoản hoặc mật khẩu | Pass |
| TC06 | Đăng nhập với username sai, password rỗng | 1. Mở trang đăng nhập<br>2. Nhập username sai<br>3. Để trống password<br>4. Nhấn Login | `adm` / rỗng | Không đăng nhập, hiển thị thông báo yêu cầu nhập password hoặc báo lỗi đăng nhập | Pass |
| TC07 | Đăng nhập với username rỗng, password đúng | 1. Mở trang đăng nhập<br>2. Để trống username<br>3. Nhập password đúng<br>4. Nhấn Login | rỗng / `123456` | Không đăng nhập, hiển thị thông báo yêu cầu nhập username hoặc báo lỗi đăng nhập | Pass |
| TC08 | Đăng nhập với username rỗng, password sai | 1. Mở trang đăng nhập<br>2. Để trống username<br>3. Nhập password sai<br>4. Nhấn Login | rỗng / `aaa` | Không đăng nhập, hiển thị thông báo yêu cầu nhập username hoặc báo lỗi đăng nhập | Pass |
| TC09 | Đăng nhập với username rỗng, password rỗng | 1. Mở trang đăng nhập<br>2. Để trống username<br>3. Để trống password<br>4. Nhấn Login | rỗng / rỗng | Không đăng nhập, hiển thị thông báo yêu cầu nhập đầy đủ thông tin | Pass |

#### 4.3.2. Thực hiện kiểm thử chức năng quản lý giỏ hàng

| TC ID | Tên kịch bản | Bước thực hiện | Dữ liệu test | Kết quả mong đợi | Kết quả thực tế |
| :--- | :--- | :--- | :--- | :--- | :---: |
| TC-Cart01 | Thêm món mặc định | 1. Chọn món bất kì<br>2. Thêm vào giỏ hàng | - Trà sữa Đô đô<br>- Size M<br>- Số lượng: 1 | - Món xuất hiện trong giỏ<br>- Số lượng: 1<br>- Giá tạm tính: 21.000 | Pass |
| TC-Cart02 | Thêm món ăn kèm theo topping | 1. Chọn món bất kì<br>2. Chọn topping thêm vào<br>3. Thêm vào giỏ hàng | - Trà sữa Đô đô truyền thống<br>- Size M<br>- Topping: Trân châu hoàng kim<br>- Số lượng: 1 | - Món xuất hiện trong giỏ<br>- Số lượng: 1<br>- Giá tạm tính: 26.000 | Pass |
| TC-Cart03 | Thêm món trùng nhau | 1. Trong giỏ hàng có sẵn món<br>2. Chọn món giống món có sẵn trong giỏ hàng<br>3. Chọn thêm giỏ hàng | - Trà sữa Đô Đô truyền thống<br>- Size M<br>- Số lượng: 1 | - Món xuất hiện trong giỏ<br>- Số lượng: 2<br>- Giá tạm tính: 42.000 | Pass |
| TC-Cart04 | Thêm món trùng nhau nhưng khác topping | 1. Trong giỏ hàng có sẵn món<br>2. Chọn món giống món có sẵn trong giỏ hàng<br>3. Chọn topping khác<br>4. Chọn thêm giỏ hàng | - Trà sữa Đô đô truyền thống<br>- Size M<br>- Topping: Trân châu đen dẻo<br>- Số lượng: 1 | - Món xuất hiện trong giỏ thêm 1 dòng khác nhau<br>- Số lượng: 1<br>- Giá tạm tính: 36.000 | Pass |
| TC-Cart05 | Sửa món trong giỏ hàng | 1. Trong giỏ hàng có sẵn món<br>2. Chọn sửa món từ size M sang size L<br>3. Chọn thêm giỏ hàng | - Trà sữa Đô đô truyền thống<br>- Size L<br>- Số lượng: 1 | - Món đã được thay đổi thành size L<br>- Số lượng: 1<br>- Giá tạm tính: 31.000 | Pass |
| TC-Cart06 | Thêm topping sau khi thêm món vào giỏ hàng | 1. Trong giỏ hàng có sẵn món<br>2. Chọn sửa món và chọn thêm topping<br>3. Chọn thêm giỏ hàng | - Trà sữa Đô đô truyền thống<br>- Size L<br>- Topping: Trân châu đen dẻo, Mochi nếp lạnh<br>- Số lượng: 1 | - Món đã được thêm topping<br>- Số lượng: 1<br>- Giá tạm tính: 42.000 | Pass |
| TC-Cart07 | Chỉnh số lượng món | 1. Trong giỏ hàng có sẵn món<br>2. Chỉnh số lượng món | - Trà sữa Đô đô truyền thống<br>- Size L<br>- Số lượng: 3 | - Số lượng món thay đổi<br>- Giá tạm tính thay đổi theo số lượng | Pass |
| TC-Cart08 | Xóa 1 món trong giỏ hàng | 1. Trong giỏ hàng có sẵn 3 món<br>2. Chọn xóa món bất kỳ | Trà sữa Đô đô truyền thống, Trà mơ xanh muối, Trà sữa matcha | - Món được xóa không còn trong giỏ hàng<br>- 2 món còn lại vẫn ở giỏ hàng | Pass |
| TC-Cart09 | Xóa toàn bộ giỏ hàng | 1. Trong giỏ hàng có sẵn 3 món<br>2. Xóa tất cả món trong giỏ hàng | Trà sữa Đô đô truyền thống, Trà mơ xanh muối, Trà sữa matcha | - Giỏ hàng không còn món<br>- Giá tạm tính: 0đ | Pass |

#### 4.3.3. Thực hiện kiểm thử chức năng tìm kiếm sản phẩm

| TC ID | Tên kịch bản | Bước thực hiện | Dữ liệu test | Kết quả mong đợi | Kết quả thực tế |
| :--- | :--- | :--- | :--- | :--- | :---: |
| TC-Search01 | Tìm kiếm từ khóa chính xác | 1. Chọn ô tìm kiếm<br>2. Nhập từ khóa tìm kiếm | `Hồng trà mochi kéo dài` | Hiển thị kết quả món “Hồng trà mochi kéo dài” | Pass |
| TC-Search02 | Tìm kiếm từ khóa không tồn tại | 1. Chọn ô tìm kiếm<br>2. Nhập từ khóa tìm kiếm | `Trà sữa nướng` | Hiển thị ”Không tìm thấy món phù hợp” | Pass |
| TC-Search03 | Bỏ trống ô tìm kiếm | 1. Chọn ô tìm kiếm<br>2. Bỏ trống không nhập từ khóa | *(rỗng)* | Hiển thị các món đề xuất | Pass |
| TC-Search04 | Tìm kiếm từ khóa 1 phần | 1. Chọn ô tìm kiếm<br>2. Nhập từ khóa tìm kiếm | `Matcha` | Hiển thị các món trong tên có Matcha | Pass |
| TC-Search05 | Tìm kiếm từ khóa bằng số | 1. Chọn ô tìm kiếm<br>2. Nhập từ khóa tìm kiếm | `111` | Hiển thị ”Không tìm thấy món phù hợp” | Pass |
| TC-Search06 | Tìm kiếm từ khóa có ký tự đặc biệt | 1. Chọn ô tìm kiếm<br>2. Nhập từ khóa tìm kiếm | `@#$%^&**(` | Hiển thị ”Không tìm thấy món phù hợp” | Pass |
| TC-Search07 | Tìm kiếm theo bộ lọc sắp xếp theo giá | 1. Chọn ô tìm kiếm<br>2. Chọn sắp xếp theo giá tăng dần | Giá tăng dần | Hiển thị các món được sắp xếp theo giá lớn dần | Pass |
| TC-Search08 | Tìm kiếm từ khóa không phân biệt chữ hoa chữ thường | 1. Chọn ô tìm kiếm<br>2. Nhập từ khóa tìm kiếm | `mAtChA` | Hiển thị các món trong tên có Matcha | Pass |
| TC-Search09 | Tìm kiếm từ khóa có nhiều khoảng trống | 1. Chọn ô tìm kiếm<br>2. Nhập từ khóa tìm kiếm | `Mat     cha` | Hiển thị ”Không tìm thấy món phù hợp” | Pass |
| TC-Search10 | Tìm kiếm theo loại sản phẩm | 1. Chọn ô tìm kiếm<br>2. Chọn loại sản phẩm cần tìm kiếm | `Series Tiramisu Ovaltine` | Hiển thị các món thuộc ”Series Tiramisu Ovaltine” | Pass |

#### 4.3.4. Thực hiện chức năng thêm nhà cung cấp

| TC ID | Tên Kịch Bản | Bước thực hiện | Dữ liệu test | Kết quả mong đợi | Trạng thái |
| :--- | :--- | :--- | :--- | :--- | :---: |
| TC_QLNCC_01 | Thêm thông tin nhà cung cấp Thành Công | 1. Nhập/chỉnh sửa đầy đủ các trường thông tin<br>2. Chọn trạng thái hợp tác<br>3. Nhấn nút "Lưu Thông Tin" | - Tên Doanh Nghiệp / Đối Tác: Công ty trà Cao Cương Lâm Đồng<br>- Người Đại Diện: Anh Cương<br>- Số ĐT: 0908889900<br>- Nguyên Liệu Cung Cấp: Lá trà Ô long, Trà đen Assam, Lục trà nhài<br>- Trạng Thái Hợp Tác: Đang Hợp Tác | Hệ thống cập nhật thông tin mới vào CSDL, đóng popup và hiển thị thông báo "Cập nhật thông tin thành công". | Pass |
| TC_QLNCC_02 | Cập nhật thất bại do bỏ trống trường bắt buộc | 1. Xóa trắng thông tin tại một trong các trường<br>2. Nhấn nút "Lưu Thông Tin" | - Tên Doanh Nghiệp / Đối Tác: (Để trống)<br>- Các trường khác nhập đầy đủ | Hệ thống chặn lưu, hiển thị cảnh báo yêu cầu không được bỏ trống trường bắt buộc tại ô tương ứng. | Pass |
| TC_QLNCC_03 | Cập nhật thất bại do Số Điện Thoại sai định dạng | 1. Nhập Số Điện Thoại chứa chữ cái, ký tự đặc biệt hoặc sai độ dài<br>2. Nhấn nút "Lưu Thông Tin" | Số điện thoại không đủ số hoặc không có số 0 đầu | Hệ thống báo lỗi định dạng Số điện thoại không hợp lệ và giữ nguyên form. | Pass |
| TC_QLNCC_04 | Cập nhật thất bại do không điền nguyên liệu cung cấp | 1. Nhập đủ các trường trên, bỏ trống nguyên liệu<br>2. Nhấn nút Lưu | Để trống nguyên liệu cung cấp | Hệ thống báo lỗi do không nhập đủ dữ liệu | Pass |

#### 4.3.5. Thực hiện chức năng thêm nhân viên

| TC ID | Tên Kịch Bản | Bước thực hiện | Dữ liệu test | Kết quả mong đợi | Trạng Thái |
| :--- | :--- | :--- | :--- | :--- | :---: |
| TC_QLNV_01 | Thêm nhân viên thành công | 1. Nhập đầy đủ thông tin<br>2. Chọn vai trò phân quyền<br>3. Nhấn nút lưu nhân viên | - Họ và tên: Bá Việt<br>- Tên Đăng nhập: phache1<br>- Mật khẩu: 123456<br>- SĐT: 0988521999<br>- Vai trò phân quyền: Nhân viên pha chế | Hệ thống tạo tài khoản mới, lưu vào CSDL, đóng popup và hiển thị thông báo "Thêm nhân viên mới thành công". | Pass |
| TC_QLNV_02 | Thêm thất bại do bỏ trống trường bắt buộc | 1. Bỏ trống một hoặc nhiều trường có dấu (*)<br>2. Nhấn nút "Lưu Nhân Viên" | - Họ và Tên: (Để trống)<br>- Các trường khác nhập đầy đủ | Hệ thống chặn lưu, hiển thị cảnh báo yêu cầu nhập đầy đủ các trường bắt buộc tại ô tương ứng. | Pass |
| TC_QLNV_03 | Thêm thất bại do Tên Đăng Nhập đã tồn tại | 1. Nhập Tên Đăng Nhập đã trùng với tài khoản khác trong hệ thống<br>2. Nhấn nút "Lưu Nhân Viên" | Tên Đăng Nhập: `phache1` (đã có sẵn trong CSDL) | Hệ thống thông báo lỗi "Tên đăng nhập đã tồn tại, vui lòng chọn tên đăng nhập khác". | Pass |
| TC_QLNV_04 | Thêm thất bại do Số Điện Thoại sai định dạng | 1. Nhập Số Điện Thoại chứa chữ cái, ký tự đặc biệt hoặc sai độ dài<br>2. Nhấn nút "Lưu Nhân Viên" | Số điện thoại không đủ số hoặc không có số 0 đầu | Hệ thống báo lỗi "Số điện thoại không hợp lệ" và giữ nguyên thông tin trên form. | Pass |

#### 4.3.6. Thực hiện chức năng quản lý khách hàng

| TC ID | Tên kịch bản | Bước thực hiện | Dữ liệu test | Kết quả mong đợi | Kết quả thực tế |
| :--- | :--- | :--- | :--- | :--- | :---: |
| TC_KH_01 | Kiểm tra giá trị mặc định | 1. Vào Quản lý khách hàng.<br>2. Chọn Thêm khách hàng.<br>3. Quan sát các trường. | Chưa nhập dữ liệu. | Các trường Họ tên, SĐT, Email chưa có dữ liệu nhập. Điểm = 0; Hạng = VIP Đồng (Mặc định); Số đơn = 0; Tổng chi tiêu = 0. | Pass |
| TC_KH_02 | Thêm khách hàng với thông tin hợp lệ | 1. Nhập Họ tên, SĐT và Email hợp lệ.<br>2. Giữ các giá trị mặc định.<br>3. Nhấn Lưu Khách Hàng. | Họ tên: Nguyễn Văn An; SĐT: 0988776655; Email: an@gmail.com; Điểm: 0; Hạng: VIP Đồng; Số đơn: 0; Tổng chi tiêu: 0. SĐT chưa tồn tại. | Lưu khách hàng vào CSDL; thông báo thêm thành công; dữ liệu lưu khớp dữ liệu nhập. | Pass |
| TC_KH_03 | Bỏ trống họ tên | 1. Để trống Họ và tên.<br>2. Nhập SĐT hợp lệ.<br>3. Nhấn Lưu Khách Hàng. | Họ tên: trống; SĐT: 0988776655. Các trường khác giữ mặc định. | Không lưu khách hàng; thông báo Họ và tên là trường bắt buộc. | Pass |
| TC_KH_04 | Bỏ trống SĐT | 1. Nhập Họ và tên.<br>2. Để trống SĐT.<br>3. Nhấn Lưu Khách Hàng. | Họ tên: Nguyễn Văn An; SĐT: trống. Các trường khác giữ mặc định. | Không lưu khách hàng; thông báo Số điện thoại là trường bắt buộc. | Pass |
| TC_KH_05 | Hủy thêm khách hàng | 1. Nhập thông tin khách hàng.<br>2. Nhấn Hủy.<br>3. Kiểm tra danh sách. | Họ tên: Nguyễn Văn An; SĐT: 0988776655. | Cửa sổ đóng; không lưu khách hàng vừa nhập. | Pass |
| TC_KH_06 | Bỏ trống toàn bộ thông tin | 1. Để trống Họ tên, SĐT và Email.<br>2. Giữ các giá trị mặc định.<br>3. Nhấn Lưu Khách Hàng. | Họ tên, SĐT, Email: trống. Điểm, Số đơn, Tổng chi tiêu = 0; Hạng: VIP Đồng. | Không lưu khách hàng; yêu cầu nhập các trường bắt buộc. | Pass |
| TC_KH_07 | SĐT chứa chữ | 1. Nhập Họ tên hợp lệ.<br>2. Nhập SĐT chứa chữ.<br>3. Nhấn Lưu Khách Hàng. | Họ tên: Nguyễn Văn An; SĐT: 09887abc55. | Không lưu; thông báo SĐT sai định dạng. | Pass |
| TC_KH_08 | Email sai định dạng | 1. Nhập Họ tên và SĐT hợp lệ.<br>2. Nhập Email thiếu @.<br>3. Nhấn Lưu Khách Hàng. | Họ tên: Nguyễn Văn An; SĐT: 0988776655; Email: angmail.com. | Không lưu; thông báo Email sai định dạng và yêu cầu nhập lại. | Pass |
| TC_KH_09 | Không nhập Email | 1. Nhập Họ tên và SĐT hợp lệ, chưa tồn tại.<br>2. Để trống Email.<br>3. Nhấn Lưu Khách Hàng. | Họ tên: Nguyễn Văn An; SĐT: 0988776655; Email: trống. Các trường khác giữ mặc định. | Lưu thành công theo quy tắc Email không bắt buộc thể hiện trên giao diện. | Pass |
| TC_KH_10 | Khách hàng đã tồn tại | 1. Nhập thông tin khớp tiêu chí nhận diện khách hàng đã có.<br>2. Nhấn Lưu Khách Hàng. | CSDL đã có Nguyễn Văn An, SĐT 0988776655. Nhập lại thông tin này. | Không tạo bản ghi trùng; thông báo khách hàng đã tồn tại. Cần xác nhận tiêu chí nhận diện trùng trước khi chạy. | Pass |
| TC_KH_11 | Sửa dữ liệu sai và lưu lại | 1. Nhập Họ tên, SĐT hợp lệ, Email sai.<br>2. Nhấn Lưu.<br>3. Sửa Email hợp lệ.<br>4. Nhấn Lưu lần nữa. | Email ban đầu: angmail.com; sau sửa: an@gmail.com. Họ tên: Nguyễn Văn An; SĐT: 0988776655, chưa tồn tại. | Lần đầu báo lỗi và không lưu. Sau sửa, lưu thành công và chỉ tạo một bản ghi. | Pass |
| TC_KH_12 | Đóng cửa sổ bằng dấu X | 1. Nhập thông tin khách hàng.<br>2. Nhấn X ở góc trên bên phải.<br>3. Kiểm tra danh sách. | Họ tên: Nguyễn Văn An; SĐT: 0988776655. | Cửa sổ đóng; không lưu khách hàng vừa nhập. | Pass |
| TC_KH_13 | Kiểm tra dữ liệu sau khi lưu | 1. Thêm khách hàng thành công.<br>2. Tìm khách hàng trong danh sách.<br>3. Mở thông tin để đối chiếu. | Họ tên: Nguyễn Văn An; SĐT: 0988776655; Email: an@gmail.com; Điểm: 0; Hạng: VIP Đồng; Số đơn: 0; Tổng chi tiêu: 0. | Thông tin hiển thị đúng dữ liệu đã lưu; giữ nguyên dấu tiếng Việt và số 0 đầu SĐT. | Pass |

---

## KẾT LUẬN

### 1. Kết quả đạt được của đề tài
Trải qua quá trình khảo sát thực tế tại quán trà sữa Đô Đô, tiến hành phân tích nghiệp vụ, thiết kế hệ thống theo mô hình hướng đối tượng UML và xây dựng chương trình thử nghiệm, nhóm đã hoàn thành toàn diện các mục tiêu đặt ra cho đề tài **"Xây dựng hệ thống quản lý quán trà sữa"**:
- **Phía Khách hàng:** Xây dựng hoàn chỉnh website bán hàng hiện đại, thân thiện, tương thích tối ưu trên mọi kích thước màn hình. Khách hàng dễ dàng tìm kiếm, phân loại thức uống, chọn size, mức đường, đá, topping theo sở thích cá nhân, áp dụng mã voucher giảm giá và đặt hàng nhanh chóng.
- **Giải pháp Thanh toán số thông minh:** Tích hợp công nghệ thanh toán chuyển khoản mã VietQR chuẩn ngân hàng (VietinBank), tự động hiển thị mã QR kèm số tiền và nội dung chuyển khoản chính xác; hỗ trợ khách sao chép nhanh và gửi tín hiệu báo nạp tiền tức thì tới quầy thu ngân.
- **Phía Quản lý & Vận hành quầy:** Xây dựng hệ thống quản trị chuyên sâu với cơ chế phân quyền rõ ràng theo từng vai trò (Quản trị viên, Quản lý cửa hàng, Thu ngân, Nhân viên pha chế). Cung cấp màn hình POS tạo đơn tại quầy, quản lý menu sản phẩm, nguyên liệu nhà cung cấp, hồ sơ nhân viên, mã giảm giá và báo cáo doanh thu theo thời gian thực.
- **Cơ chế Tương tác thời gian thực (Real-time):** Đồng bộ dữ liệu lập tức giữa khách hàng và màn hình tiếp nhận của nhân viên pha chế, kèm hệ thống chuông báo âm thanh trực quan khi có thông báo chuyển khoản mới hoặc đơn hàng cần xử lý.
- **Cơ sở dữ liệu:** Thiết kế chuẩn hóa 12 bảng thực thể trên MySQL 8.0 với các ràng buộc toàn vẹn khóa ngoại, lưu trữ toàn diện mọi thông tin phát sinh trong quá trình vận hành của quán.

### 2. Ưu điểm nổi bật của hệ thống
- Giao diện thiết kế theo phong cách hiện đại, trực quan, thao tác mượt mà, tối ưu hóa trải nghiệm người dùng (UX/UI).
- Kiến trúc phân tầng rõ ràng giữa Giao diện người dùng và Hệ thống máy chủ RESTful API, tạo điều kiện thuận lợi cho việc bảo trì, kiểm thử và mở rộng tính năng.
- Tự động hóa cao trong quy trình xử lý đơn: từ lúc khách chọn món, chuyển tiền, pha chế đến in hóa đơn nhiệt tiêu chuẩn POS 80mm chỉ qua 1 thao tác bấm chuột.
- Hệ thống kiểm soát bảo mật và phân quyền vai trò chặt chẽ, ngăn ngừa gian lận và thất thoát dữ liệu kinh doanh.

### 3. Hạn chế và hướng phát triển tiếp theo
Bên cạnh các kết quả xuất sắc đã đạt được, hệ thống vẫn còn một số điểm cần tiếp tục hoàn thiện trong tương lai:
- **Hạn chế:** Chưa tích hợp trực tiếp Webhook tự động đối soát biến động số dư từ cổng thanh toán mở của Ngân hàng (Open Banking API) mà vẫn cần thu ngân đối chiếu; phạm vi ứng dụng hiện tại tập trung phục vụ tối ưu cho một cơ sở kinh doanh độc lập.
- **Hướng phát triển trong tương lai:**
  - Nâng cấp kiến trúc phần mềm hỗ trợ mô hình Chuỗi nhượng quyền đa chi nhánh (Multi-branch / Multi-store), cho phép quản lý tập trung nhiều cơ sở cùng lúc.
  - Phát triển ứng dụng di động (Mobile App) trên nền tảng React Native / Flutter cho cả hai hệ điều hành iOS và Android dành cho khách hàng thân thiết và đội ngũ nhân viên giao hàng (Shipper).
  - Ứng dụng trí tuệ nhân tạo (AI / Machine Learning) để phân tích thói quen gọi món của khách hàng, từ đó đưa ra gợi ý thức uống cá nhân hóa (Recommendation System) và dự báo số lượng nguyên liệu cần nhập theo tuần, giảm thiểu lãng phí tồn kho.

---

## TÀI LIỆU THAM KHẢO

1. ThS. Lê Thị Chi (2024), *Bài giảng Phân tích và Thiết kế Hệ thống Thông tin*, Khoa Công nghệ Thông tin, Trường Đại học Công nghệ Giao thông Vận tải.
2. GS.TS. Nguyễn Văn Ba (2018), *Phát triển hệ thống thông tin hướng đối tượng với UML*, Nhà xuất bản Đại học Quốc gia Hà Nội.
3. PGS.TS. Trần Đình Quế (2020), *Giáo trình Cơ sở dữ liệu và Hệ quản trị cơ sở dữ liệu quan hệ*, Nhà xuất bản Thông tin và Truyền thông.
4. Robin Nixon (2021), *Learning PHP, MySQL & JavaScript: With jQuery, CSS & HTML5* (6th Edition), O'Reilly Media.
5. David Flanagan (2020), *JavaScript: The Definitive Guide: Master the World's Most-Used Programming Language* (7th Edition), O'Reilly Media.
6. Oracle Corporation (2024), *MySQL 8.0 Reference Manual*, Oracle Documentation: https://dev.mysql.com/doc/refman/8.0/en/
7. Mozilla Developer Network (2024), *MDN Web Docs - Web APIs, DOM and Modern JavaScript*: https://developer.mozilla.org/
8. Công ty Cổ phần Thanh toán Quốc gia Việt Nam (NAPAS) & Ngân hàng Nhà nước Việt Nam (2023), *Tiêu chuẩn kỹ thuật định dạng mã QR thanh toán quốc gia (VietQR)*.