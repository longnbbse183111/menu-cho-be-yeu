# Project memory

## Product intent & audience

- Trang web menu dạng một trang duy nhất: danh sách các món nước yêu thích của người yêu người dùng, lấy từ ảnh (món đã biết: Starbucks matcha đá xay, trà ổi; Starbucks được đánh dấu là "bonus").
- Cuối trang có vòng quay may mắn (lucky spin) chọn ngẫu nhiên một món.
- Nội dung giao diện bằng tiếng Việt; người dùng cuối là cá nhân (người yêu của người dùng), tính chất cá nhân hóa, dễ thương.

## Brand personality & voice

- Phong cách nhẹ nhàng, dễ thương, cá nhân — như một món quà nhỏ dành cho người thương.
- Tiêu đề trang: "Hôm nay em uống gì?".
- Giọng văn tiếng Việt gần gũi, đáng yêu, không trang trọng.

## Visual design & UX direction

- Bảng màu: kem – xanh sage – nâu cà phê (tông ấm, dịu, hợp chủ đề đồ uống).
- Menu được nhóm/tách rõ theo từng quán; mục Starbucks có nhãn/đánh dấu "bonus".
- Vòng quay: nút bấm thật, có hiệu ứng quay và chọn món ngẫu nhiên, đặt cuối trang.
- Có hiệu ứng hover, nút điều hướng; ưu tiên trải nghiệm responsive tốt trên cả mobile và desktop.
- Stack: vite-react, JSX + Tailwind, lucide-react cho icon; alias `@/` cho import (theo `.bolt/prompt`).

## Decisions, constraints & rationale

- Giao diện ban đầu trống → dựng trang hoàn chỉnh từ đầu.
- Không cài thêm thư viện UI/icon ngoài lucide-react trừ khi thật sự cần (ràng buộc từ `.bolt/prompt`).
- Vòng quay được xây tự implement (state + hiệu ứng CSS) thay vì dùng thư viện spin-wheel ngoài.

## Open questions & assumptions

- Danh sách món đầy đủ lấy từ ảnh người dùng gửi; các món ngoài matcha đá xay và trà ổi là suy luận từ ảnh — nên xác nhận lại danh sách chính xác với người dùng.
- Chưa rõ vòng quay có cần lưu lịch sử kết quả, chặn quay liên tục, hay tùy chỉnh trọng số món hay không.
- Chưa có yêu cầu backend/lưu trữ; hiện là ứng dụng tĩnh phía client.
- Chưa xác nhận nhu cầu thêm/sửa món trực tiếp trên trang hay chỉ sửa qua code.