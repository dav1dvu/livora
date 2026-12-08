// Dùng cho build bằng webpack (next build --webpack), ví dụ trên Hostinger.
// Turbopack (npm run dev) vẫn xử lý CSS qua @tailwindcss/turbopack trong next.config.ts.
const config = {
  plugins: {
    "@tailwindcss/postcss": {},
  },
};

export default config;
