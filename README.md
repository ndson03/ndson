This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Keep Going

Open `/keep-going` for the Fullstack study roadmap. Apply its additive PostgreSQL
schema once to the database configured by `DATABASE_URL`, then generate the client.

```bash
npx prisma db execute --schema prisma/schema.prisma --file prisma/study-plan.sql
npx prisma generate
```

Choose an existing plan from the server list or name a new blank plan. Anyone
who can access Keep Going can open and edit any plan on the list.

Plans and saved check-ins live in PostgreSQL. The browser remembers the selected
plan. The schema update adds public selection IDs to existing plans and preserves
their data. The list shows each plan's last update date and uses a short reference
for plans without a name.
Check-ins can be viewed from the calendar. Past edits are temporarily enabled
through `ALLOW_PAST_EDITS` in `src/lib/study-plan.ts`.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## Keep Going · AI Coach

Mở `/keep-going` và chọn **AI Coach**. Gemini rà soát toàn bộ lộ trình và nhật ký để tìm kiến thức cần bổ sung. AI Coach không tạo bài ôn tập. Phần chưa có đủ bằng chứng được ghi là cần xác minh. Các mục có ngày phù hợp trong 14 ngày tính cả hôm nay có thể thêm vào lịch. Bài mới giữ ngày đề xuất theo chủ đề kể cả khi vượt mục tiêu thời lượng. Nếu Gemini đề xuất lùi một bài khác cùng ngày và nhóm thời gian, đánh dấu chọn để lùi bài đó khi duyệt. Mặc định bài cũ giữ nguyên. Kiểm tra cảnh báo vượt thời lượng trước khi áp dụng. Hoàn tác sẽ khôi phục cả lần điều chỉnh.

### Bật phân tích sâu

Đặt biến môi trường trên máy chủ trong `.env.local` hoặc dịch vụ triển khai, sau đó khởi động lại ứng dụng.

```dotenv
GEMINI_API_KEY=
STUDY_COACH_MODEL=gemini-3.1-flash-lite
```

Tạo khóa tại [Google AI Studio](https://aistudio.google.com/apikey). Biến model là tùy chọn. Chọn model hỗ trợ JSON qua [Gemini generateContent](https://ai.google.dev/api/generate-content). Gói miễn phí có hạn mức và Google có thể dùng nội dung để cải thiện sản phẩm. Xem [bảng giá Gemini](https://ai.google.dev/gemini-api/docs/pricing). Không đưa khóa vào mã nguồn hoặc biến NEXT_PUBLIC. Lời gọi API có thể phát sinh phí.

- AI Coach chỉ gửi dữ liệu tới Gemini khi người dùng bấm **Phân tích với Gemini**.
- Gemini nhận toàn bộ nhật ký của lịch đã chọn, gồm văn bản, code và thông tin check-in, không kèm ảnh. Dữ liệu còn gồm các bài học trong toàn bộ lịch, chủ đề tuần đã nhập, loại công việc và hạn mức. Không gửi kết quả Smart Review. Tránh ghi thông tin nhạy cảm vào nhật ký.
- Trình duyệt lưu kết quả theo lịch, tuần và phiên bản, danh sách bỏ qua trong tuần cùng lần điều chỉnh cuối để hoàn tác. Khi bài liên quan đã được chỉnh sửa hoặc hoàn thành, thao tác hoàn tác sẽ dừng để bảo toàn dữ liệu.
- Máy chủ dùng bộ nhớ đệm một giờ theo lịch, phiên bản và ngày. Giới hạn theo từng tiến trình là một yêu cầu mới mỗi phút cho mỗi lịch và tối đa 10 lịch mỗi phút.
- Ứng dụng hiện liệt kê lịch qua API mà không yêu cầu đăng nhập. Nếu triển khai công khai, cần kiểm soát quyền truy cập cả API lịch và Coach trước khi bật khóa dùng chung. Mã chọn lịch không phải cơ chế xác thực người dùng.
