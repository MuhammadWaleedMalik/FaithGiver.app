import React, { useMemo, Suspense, lazy } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';
import { websiteInfo } from '../data/website/info';
import { colors } from '../data/colors/theme';

const LazyImage = lazy(() => import('../components/LazyImage'));
const LazyVideo = lazy(() => import('../components/LazyVideo'));

// Import language files
import enHome from '../data/text/en/home.json';
import zhHome from '../data/text/zh/home.json';
import jaHome from '../data/text/ja/home.json';
import esHome from '../data/text/es/home.json';

const languageMap = {
  en: enHome,
  zh: zhHome,
  ja: jaHome,
  es: esHome,
};

interface HomeContent {
  page1?: {
    title?: string;
    subtitle?: string;
    description?: string;
    cta1?: { text?: string; to?: string };
    cta2?: { text?: string; to?: string };
  };
  page2?: {
    title?: string;
    partners?: Array<{ name?: string; logo?: string }>;
  };
  page3?: {
    title?: string;
    features?: Array<{ icon?: string; title?: string; description?: string }>;
  };
  page4?: {
    title?: string;
    subtitle?: string;
    description?: string;
    points?: Array<{ text?: string }>;
    cta?: { text?: string; to?: string };
  };
  page5?: {
    title?: string;
    plans?: Array<{
      name?: string;
      price?: string;
      features?: Array<{ text?: string; available?: boolean }>;
      cta?: { text?: string; to?: string };
    }>;
  };
  page6?: {
    title?: string;
    subtitle?: string;
    description?: string;
    images?: Array<{ url?: string; alt?: string }>;
  };
  page7?: {
    title?: string;
    features?: Array<{
      icon?: string;
      title?: string;
      description?: string;
    }>;
  };
  page8?: {
    title?: string;
    reviews?: Array<{
      rating?: number;
      name?: string;
      date?: string;
      comment?: string;
    }>;
  };
  page9?: {
    title?: string;
    blogs?: Array<{
      title?: string;
      date?: string;
      excerpt?: string;
      image?: string;
      readTime?: string;
      url?: string;
    }>;
  };
}

const Home: React.FC = () => {
  const { currentLanguage } = useLanguage();
  const defaultContent = languageMap.en as HomeContent;

  const pageContent = useMemo<HomeContent>(() => {
    return languageMap[currentLanguage?.code as keyof typeof languageMap] || defaultContent;
  }, [currentLanguage?.code]);

  // Main images array
  const mainImages = {
    heroVideo: 'https://example.com/videos/hero-video.mp4',
    partnerLogos: [
      "https://cdn.prod.website-files.com/5f6a31379c9e2712518b8d6c/66ff9b8f75cfe61efb29d765_army.webp",
      "https://cdn.prod.website-files.com/5f6a31379c9e2712518b8d6c/66ff9b8fd1c83d64ec34eab0_rock.webp",
      "https://cdn.prod.website-files.com/5f6a31379c9e2712518b8d6c/66ff9b8f3e1ce13089bfdac2_ag.webp",
      "https://cdn.prod.website-files.com/5f6a31379c9e2712518b8d6c/66ff9b8fa2a1dbe739ef7561_planet.webp",
      "https://cdn.prod.website-files.com/5f6a31379c9e2712518b8d6c/6751f145671d3e6d811318c7_saddleback.png",
      "https://cdn.prod.website-files.com/5f6a31379c9e2712518b8d6c/66ff9b8c75cfe61efb29d5c7_north-coast.webp",
      "https://cdn.prod.website-files.com/5f6a31379c9e2712518b8d6c/6751f007d3785212b4eb9ff1_mercy.png",
    ],
    featureIcons: [
      'https://cdn.prod.website-files.com/5f6a31379c9e2712518b8d6c/67e589c16c0d490887aa48c4_All%20Access.svg',
      'https://cdn.prod.website-files.com/5f6a31379c9e2712518b8d6c/5f6bd71531d03495bd90adb5_giving.svg',
      'https://cdn.prod.website-files.com/5f6a31379c9e2712518b8d6c/5f6bdb4e31d0342aba90ba01_chms.svg',
      'https://cdn.prod.website-files.com/5f6a31379c9e2712518b8d6c/60215b612492dc8b4c098e48_Apps.svg',
    ],
    productImage: 'https://cdn.prod.website-files.com/5f6a31379c9e2712518b8d6c/67eb15b50ca972125b20a6f2_All%20Access.png',
    pricingImages: [
      'https://img.freepik.com/free-vector/gradient-church-building-illustration_23-2149440559.jpg?semt=ais_hybrid&w=740&q=80',
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQTEig4hPzOlvg3pQ-CfC5K-B-ZmRZTopu0PQ&s',
      'https://thumbs.dreamstime.com/b/little-county-christian-church-12330840.jpg',
    ],
    testimonialAvatars: [
      'https://cdn.prod.website-files.com/5f6b9a421d5a61e1d0cd9e3d/67500b1476a0cedc9dbd15fc_olive-branch.jpg',
      'https://example.com/images/avatars/person2.jpg',
      'https://example.com/images/avatars/person3.jpg'
    ],
    blogImages: [
          'https://cdn.prod.website-files.com/5f6b9a421d5a61e1d0cd9e3d/689a36e3e8fcb506a95032a2_digital-devices-in-a-cyber-space-table-2025-02-10-04-18-42-utc.jpg',
          'https://cdn.prod.website-files.com/5f6b9a421d5a61e1d0cd9e3d/689a347445b44fc270e7064d_online-church-advertising.jpg',
          'https://cdn.prod.website-files.com/5f6b9a421d5a61e1d0cd9e3d/689a39562dd390500adf4891_portrait-of-a-beautiful-young-pretty-african-ameri-2025-03-18-21-21-08-utc.jpg',
          'https://cdn.prod.website-files.com/5f6b9a421d5a61e1d0cd9e3d/67500ad88952b35dafb6e916_park-hills.jpg',
          'https://cdn.prod.website-files.com/5f6b9a421d5a61e1d0cd9e3d/67500a9cf550f162e7427552_stello.jpg',
    ]
  };

  // Primary color variable
  const primaryColor = '#F94E4F';

  return (
    <div className="min-h-screen overflow-x-hidden bg-white">
      {/* Page 1 - Hero Section with Video */}
      <section className="min-h-screen flex items-center py-20 px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Side - Text Content */}
          <div className="order-2 lg:order-1">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-black">
              {pageContent.page1?.title}
            </h1>
            <h2 className="text-2xl md:text-3xl text-gray-700 mb-6">
              {pageContent.page1?.subtitle}
            </h2>
            <p className="text-lg text-gray-600 mb-8">
              {pageContent.page1?.description}
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                to={pageContent.page1?.cta1?.to || '#'}
                className="px-8 py-3 rounded-lg font-medium text-white transition-colors"
                style={{ backgroundColor: primaryColor }}
              >
                {pageContent.page1?.cta1?.text}
              </Link>
              <Link
                to={pageContent.page1?.cta2?.to || '#'}
                className="px-8 py-3 rounded-lg font-medium border-2 border-black hover:bg-gray-100 text-black transition-colors"
              >
                {pageContent.page1?.cta2?.text}
              </Link>
            </div>
          </div>

          {/* Right Side - Video */}
          <div className="order-1 lg:order-2 rounded-xl overflow-hidden shadow-2xl">
            <div className="aspect-video w-full h-auto">
              <iframe
                src="https://fast.wistia.net/embed/iframe/h54qzcoxxa"
                allow="autoplay; fullscreen"
                allowTransparency={true}
                frameBorder="0"
                scrolling="no"
                className="w-full h-full"
                title="Tithely Visual Explainer"
              ></iframe>
            </div>
          </div>
        </div>
      </section>

      {/* Page 2 - Trusted Partners */}
      <section className="py-20 px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center text-black">
            {pageContent.page2?.title}
          </h2>
          <div className="flex flex-wrap justify-center gap-8 md:gap-16">
            {pageContent.page2?.partners?.map((partner, index) => (
              <div key={index} className="w-32 h-32 flex items-center justify-center">
                <Suspense fallback={<div className="w-full h-full bg-gray-200 animate-pulse" />}>
                  <LazyImage 
                    src={mainImages.partnerLogos[index] || partner.logo || ''}
                    alt={partner.name || ''}
                    className="max-h-20 object-contain"
                  />
                </Suspense>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Page 3 - Features with Icons */}
      <section className="py-20 px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center text-black">
            {pageContent.page3?.title}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {pageContent.page3?.features?.map((feature, index) => (
              <div key={index} className="text-center p-6">
                <div className="w-20 h-20 mx-auto mb-6 flex items-center justify-center">
                  <Suspense fallback={<div className="w-full h-full bg-gray-200 animate-pulse rounded-full" />}>
                    <LazyImage 
                      src={mainImages.featureIcons[index] || feature.icon || ''}
                      alt={feature.title || ''}
                      className="w-full h-full object-contain"
                    />
                  </Suspense>
                </div>
                <h3 className="text-xl font-bold mb-3 text-black">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Page 4 - Image Left, Content Right */}
      <section className="py-20 px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Side - Image */}
          <div className="order-1">
            <div className="rounded-xl overflow-hidden shadow-xl">
              <Suspense fallback={<div className="aspect-video bg-gray-200 animate-pulse" />}>
                <LazyImage 
                  src={mainImages.productImage}
                  alt="Product showcase"
                  className="w-full h-auto"
                />
              </Suspense>
            </div>
          </div>

          {/* Right Side - Content */}
          <div className="order-2">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-black">
              {pageContent.page4?.title}
            </h2>
            <h3 className="text-xl text-gray-700 mb-6">
              {pageContent.page4?.subtitle}
            </h3>
       
            <ul className="space-y-3 mb-8">
              {pageContent.page4?.points?.map((point, index) => (
                <li key={index} className="flex items-start">
                  <svg className="w-5 h-5 mr-2 mt-1" fill="none" stroke={primaryColor} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="text-gray-800">{point.text}</span>
                </li>
              ))}
            </ul>
            <Link
              to={pageContent.page4?.cta?.to || '#'}
              className="inline-block px-8 py-3 rounded-lg font-medium text-white transition-colors"
              style={{ backgroundColor: primaryColor }}
            >
              {pageContent.page4?.cta?.text}
            </Link>
          </div>
        </div>
      </section>

      {/* Page 5 - Pricing Plans */}
      
      
      {/* Page 7 - Features with Checkmarks */}
      <section className="py-20 px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className='justify-center items-center flex'>
            <h2 className="text-3xl md:text-4xl font-bold mb-12 w-[50%] text-black">
                {pageContent.page7?.title}
            </h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {pageContent.page7?.features?.map((feature, index) => (
              <div key={index} className="bg-white p-8 rounded-xl shadow-sm border border-gray-100">
                <div className="flex items-center mb-4">
                  <div className="w-10 h-10 rounded-full flex items-center justify-center mr-4" 
                       style={{ backgroundColor: `${primaryColor}20` }}>
                    <svg className="w-6 h-6" fill="none" stroke={primaryColor} viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-bold text-black">{feature.title}</h3>
                </div>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Page 6 - Centered Content with Images */}
      <section className="py-20 px-6 lg:px-8 bg-gray-50">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6 text-black">
            {pageContent.page10?.title}
          </h2>
          <p className="text-xl text-gray-700 mb-8">
            {pageContent.page10?.subtitle}
          </p>
          <Link 
            to={"/signup"} 
            className='inline-block px-8 py-3 rounded-lg font-medium text-white transition-colors'
            style={{ backgroundColor: primaryColor }}
          >
            Help Our Cause
          </Link>  
        </div>
      </section>

      {/* Page 8 - Reviews */}
      <section className="py-20 px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center text-black">
            {pageContent.page8?.title}
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {pageContent.page8?.reviews?.map((review, index) => (
              <div key={index} className="bg-white p-8 rounded-xl shadow-sm border border-gray-100">
                <div className="flex mb-4">
                  {[...Array(5)].map((_, i) => (
                    <svg
                      key={i}
                      className={`w-5 h-5 ${i < (review.rating || 0) ? 'text-yellow-400' : 'text-gray-300'}`}
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                
                <p className="text-gray-600 mb-6 italic">"{review.comment}"</p>
                
                <div className="flex items-center">
                  <div className="w-12 h-12 rounded-full bg-gray-200 mr-4 flex items-center justify-center text-gray-500 font-bold">
                    {review.name?.charAt(0)}
                  </div>
                  <div>
                    <h4 className="font-bold text-black">{review.name}</h4>
                    <p className="text-sm text-gray-500">{review.date}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Page 9 - Blogs */}
      <section className="py-20 px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center text-black">
            {pageContent.page9?.title}
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {pageContent.page9?.blogs?.map((blog, index) => (
              <div key={index} className="rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300 bg-white">
                <div className="aspect-video overflow-hidden">
                  <Suspense fallback={<div className="w-full h-full bg-gray-200 animate-pulse" />}>
                    <LazyImage 
                      src={mainImages.blogImages[index] || blog.image || ''}
                      alt={blog.title || ''}
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                    />
                  </Suspense>
                </div>
                
                <div className="p-6">
                  <div className="flex justify-between text-sm text-gray-500 mb-2">
                    <span>{blog.date}</span>
                    <span>{blog.readTime}</span>
                  </div>
                  
                  <h3 className="text-xl font-bold mb-3 hover:text-red-500 transition-colors text-black">
                    <Link to={blog.url || '#'}>{blog.title}</Link>
                  </h3>
                  
                  <p className="text-gray-600 mb-4">{blog.excerpt}</p>
                </div>
              </div>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <Link
              to="/blogs"
              className="inline-block px-8 py-3 rounded-lg font-medium text-white transition-colors"
              style={{ backgroundColor: primaryColor }}
            >
              View All Articles
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;