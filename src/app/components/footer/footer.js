// components/footer/footer.js

import styles from "./footer.module.css";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.top}>
        <div className={styles.brand}>
          <h2 className={styles.logo}>Thiên Ân Sport</h2>
          <p className={styles.desc}>
            Đồ thể thao & phụ kiện chính hãng ✨
            <br />
            Đồng hành cùng đam mê - bứt phá giới hạn ⚡
          </p>
        </div>

        <div className={styles.column}>
          <h3>Danh mục</h3>
          <Link href="/">Giày thể thao</Link>
          <Link href="/">Quần áo bóng đá</Link>
          <Link href="/">Phụ kiện thể thao</Link>
          <Link href="/">Dụng cụ tập luyện</Link>
        </div>

        <div className={styles.column}>
          <h3>Hỗ trợ</h3>
          <Link href="/">Chính sách đổi trả</Link>
          <Link href="/">Hướng dẫn chọn size</Link>
          <Link href="/">Chính sách vận chuyển</Link>
          <Link href="/">FAQ</Link>
        </div>

        <div className={styles.column}>
          <h3>Kết nối</h3>
          <p>📍 Hồ Chí Minh</p>
          <p>📞 0987 654 321</p>
          <p>📧 thienansport@gmail.com</p>
        </div>
      </div>

      <div className={styles.bottom}>
        © 2026 Thiên Ân Sport. All rights reserved.
      </div>
    </footer>
  );
}