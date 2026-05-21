import Image from "next/image";
import styles from "./page.module.css";
import Link from "next/link";
import Header from "./components/header/header.js";
import Footer from "./components/footer/footer.js";

export default function Home() {
  // 1. Dữ liệu sản phẩm Thể thao
  const products = [
    { id: 0, img: "/sport_shoes_01.jpg", name: "Giày Chạy Bộ Siêu Nhẹ Jogging Pro", price: "450.000đ", old: "600.000đ", remain: 25, total: 50 },
    { id: 1, img: "/sport_jersey_02.jpg", name: "Bộ Quần Áo Bóng Đá Thấm Hút Cực Tốt", price: "185.000đ", old: "250.000đ", remain: 12, total: 30 },
    { id: 2, img: "/sport_racket_03.jpg", name: "Vợt Cầu Lông Carbon Khung Siêu Bền", price: "590.000đ", old: "800.000đ", remain: 18, total: 40 },
    { id: 3, img: "/sport_bag_04.jpg", name: "Balo Thể Thao Chống Nước Đa Năng", price: "290.000đ", old: "390.000đ", remain: 8, total: 20 },
    { id: 4, img: "/sport_bottle_05.jpg", name: "Bình Nước Thể Thao Giữ Nhiệt 1000ml", price: "150.000đ", old: "220.000đ", remain: 15, total: 35 },
    { id: 5, img: "/sport_yoga_06.jpg", name: "Thảm Tập Yoga Định Tuyến TPE 6mm", price: "240.000đ", old: "350.000đ", remain: 9, total: 15 },
  ];

  // 2. Danh mục sản phẩm ngành Thể thao
  const categories = ["Giày chạy bộ", "Áo quần thể thao", "Vợt cầu lông / Tennis", "Balo & Phụ kiện", "Dụng cụ tập Yoga"];

  // 3. Chính sách ưu đãi cho khách mua đồ thể thao
  const promotions = [
    { icon: "✨", title: "Chính hãng 100%", desc: "Hoàn tiền x10 nếu phát hiện hàng fake" },
    { icon: "🚚", title: "Freeship toàn quốc", desc: "Cho mọi đơn hàng từ 399k" },
    { icon: "🎁", title: "Quà tặng năng động", desc: "Tặng vớ thể thao cho đơn hàng từ 300k" },
    { icon: "💬", title: "Tư vấn chọn size", desc: "Hỗ trợ chọn size chuẩn xác 24/7" },
  ];

  return (
    <div className={styles.container}>
      <Header />

      {/* Banner chuẩn Mood Thể Thao */}
      <div className={styles.banner}>
        <div className={styles.bannerContent}>
          <h1 className={styles.bannerTitle}>Bứt phá giới hạn - <span className={styles.highlight}>Nâng tầm phong cách</span> thể thao</h1>
          <button className={styles.bannerBtn}>Khám phá ngay</button>
        </div>
      </div>

      {/* Phần hiển thị Ưu đãi */}
      <div className={styles.promotionsSection}>
        {promotions.map((promo, index) => (
          <div key={index} className={styles.promoCard}>
            <span className={styles.promoIcon}>{promo.icon}</span>
            <h3>{promo.title}</h3>
            <p>{promo.desc}</p>
          </div>
        ))}
      </div>

      {/* Phần hiển thị Danh mục */}
      <div className={styles.categoriesSection}>
        {categories.map((cat, index) => (
          <button key={index} className={styles.categoryBtn}>{cat}</button>
        ))}
      </div>

      {/* Phần hiển thị Sản phẩm Makeup */}
      <div className={styles.productsSection}>
        <h2>Sản phẩm Bán chạy 🔥</h2>
        <div className={styles.productsGrid}>
          {products.map((product) => (
            <div key={product.id} className={styles.productCard}>
              <Image src={product.img} alt={product.name} className={styles.productImg} width={250} height={250} />
              <h3 className={styles.productName}>{product.name}</h3>
              <p className={styles.productPrice}>
                {product.price} <span className={styles.oldPrice}>{product.old}</span>
              </p>
              <div className={styles.stockInfo}>
                <span>Chỉ còn: {product.remain} sản phẩm</span>
                <div className={styles.progressBar} style={{ width: `${(product.remain / product.total) * 100}%` }}></div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <Footer />
    </div>
  );
}