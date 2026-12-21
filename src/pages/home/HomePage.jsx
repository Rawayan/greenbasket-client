import { useEffect, useState } from "react";

import HeroSection from "../../components/home/HeroSection";
import CategorySection from "../../components/home/CategorySection";
import FeaturedProductsSection from "../../components/home/FeaturedProductsSection";
import SpecialOffersSection from "../../components/home/SpecialOffersSection";
import WhyChooseSection from "../../components/home/WhyChooseSection";
import HomePromoBanner from "../../components/home/HomePromoBanner";
import HomeLoading from "../../components/home/HomeLoading";
import HomeError from "../../components/home/HomeError";

import { homeService } from "../../services/home.service";

const HomePage = () => {
  const [categories, setCategories] = useState([]);
  const [products, setProducts] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    const loadHomepage = async () => {
      setLoading(true);
      setError("");

      const results = await Promise.allSettled([
        homeService.getCategories(controller.signal),
        homeService.getProducts(controller.signal),
      ]);

      if (controller.signal.aborted) {
        return;
      }

      const [categoryResult, productResult] = results;

      if (categoryResult.status === "fulfilled") {
        setCategories(categoryResult.value);
      } else {
        setCategories([]);
      }

      if (productResult.status === "fulfilled") {
        setProducts(productResult.value);
      } else {
        setProducts([]);
      }

      if (
        categoryResult.status === "rejected" &&
        productResult.status === "rejected"
      ) {
        setError(
          productResult.reason?.message ||
            categoryResult.reason?.message ||
            "Unable to connect to GreenBasket."
        );
      }

      setLoading(false);
    };

    loadHomepage();

    return () => {
      controller.abort();
    };
  }, [reloadKey]);

  const retryLoading = () => {
    setReloadKey((current) => current + 1);
  };

  return (
    <main>
      <HeroSection />

      {loading && (
        <HomeLoading />
      )}

      {!loading && error && products.length === 0 && categories.length === 0 && (
        <HomeError
          message={error}
          onRetry={retryLoading}
        />
      )}

      {!loading && !error && (
        <>
          <CategorySection categories={categories} />

          <FeaturedProductsSection products={products} />

          <SpecialOffersSection products={products} />

          <HomePromoBanner />

          <WhyChooseSection />
        </>
      )}

      {!loading && error && (products.length > 0 || categories.length > 0) && (
        <>
          <CategorySection categories={categories} />

          <FeaturedProductsSection products={products} />

          <SpecialOffersSection products={products} />

          <HomePromoBanner />

          <WhyChooseSection />
        </>
      )}
    </main>
  );
};

export default HomePage;
