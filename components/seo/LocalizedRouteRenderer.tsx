import React from 'react';
import { notFound } from 'next/navigation';
import Home from '@/app/page';
import AboutPage from '@/app/about/page';
import BookPage from '@/app/book/page';
import CareersPage from '@/app/careers/page';
import ContactPage from '@/app/contact/page';
import CookiesPage from '@/app/cookies/page';
import FaqPage from '@/app/faq/page';
import IndustriesPage from '@/app/industries/page';
import PricingPage from '@/app/pricing/page';
import PrivacyPolicyPage from '@/app/privacy-policy/page';
import ReturnPolicyPage from '@/app/return-policy/page';
import TermsAndConditionsPage from '@/app/terms-and-conditions/page';
import SitemapPage from '@/app/sitemap/page';
import ProductsPage from '@/app/products/page';
import ProductDetailsPage from '@/app/products/[id]/page';
import ProjectsPage from '@/app/projects/page';
import ProjectDetailsPage from '@/app/projects/[id]/page';
import BlogsListingPage from '@/app/blogs/page';
import BlogPostPage from '@/app/blogs/[slug]/page';
import ServicesOverviewPage from '@/app/services/page';
import LabviewEngineeringPage from '@/app/services/labview-engineering/page';
import SystemsPage from '@/app/services/systems/page';
import PlcAutomationPage from '@/app/services/systems/plc-automation/page';
import EngineeringPage from '@/app/services/engineering/page';
import StructuralEngineeringPage from '@/app/services/structural-engineering/page';
import CivilEngineeringPage from '@/app/services/civil-engineering/page';
import MiscSteelPage from '@/app/services/miscellaneous-steel-detailing/page';
import BomPage from '@/app/services/bom-material-documentation/page';
import TechnologyPage from '@/app/services/technology/page';
import WebsiteDevPage from '@/app/services/technology/website-development/page';
import SoftwareDevPage from '@/app/services/technology/software-development/page';
import MobileAppDevPage from '@/app/services/technology/mobile-app-development/page';
import CloudAiPage from '@/app/services/technology/cloud-ai/page';
import DigitalMarketingPage from '@/app/services/technology/digital-marketing/page';
import DynamicServicePage from '@/app/services/[slug]/page';
import { getServiceData } from '@/data/servicesData';
import { blogContent } from '@/data/blogContent';
import { PRODUCT_IDS, PROJECT_IDS } from '@/lib/i18nSeo';
import { NonDefaultSeoLanguage } from '@/lib/seo';
import { LocalizedClientSync } from '@/components/seo/LocalizedClientSync';

export function LocalizedRouteRenderer({
  lang,
  subPath,
}: {
  lang: NonDefaultSeoLanguage;
  subPath: string;
}) {
  let content: React.ReactNode = null;

  switch (subPath) {
    case '':
      content = <Home />;
      break;
    case 'about':
      content = <AboutPage />;
      break;
    case 'book':
      content = <BookPage />;
      break;
    case 'careers':
      content = <CareersPage />;
      break;
    case 'contact':
      content = <ContactPage />;
      break;
    case 'cookies':
      content = <CookiesPage />;
      break;
    case 'faq':
      content = <FaqPage />;
      break;
    case 'industries':
      content = <IndustriesPage />;
      break;
    case 'pricing':
      content = <PricingPage />;
      break;
    case 'privacy-policy':
      content = <PrivacyPolicyPage />;
      break;
    case 'return-policy':
      content = <ReturnPolicyPage />;
      break;
    case 'terms-and-conditions':
      content = <TermsAndConditionsPage />;
      break;
    case 'sitemap':
      content = <SitemapPage />;
      break;
    case 'products':
      content = <ProductsPage />;
      break;
    case 'projects':
      content = <ProjectsPage />;
      break;
    case 'blogs':
      content = <BlogsListingPage />;
      break;
    case 'services':
      content = <ServicesOverviewPage />;
      break;
    case 'services/labview-engineering':
      content = <LabviewEngineeringPage />;
      break;
    case 'services/systems':
      content = <SystemsPage />;
      break;
    case 'services/systems/plc-automation':
      content = <PlcAutomationPage />;
      break;
    case 'services/engineering':
      content = <EngineeringPage />;
      break;
    case 'services/structural-engineering':
      content = <StructuralEngineeringPage />;
      break;
    case 'services/civil-engineering':
      content = <CivilEngineeringPage />;
      break;
    case 'services/miscellaneous-steel-detailing':
      content = <MiscSteelPage />;
      break;
    case 'services/bom-material-documentation':
      content = <BomPage />;
      break;
    case 'services/technology':
      content = <TechnologyPage />;
      break;
    case 'services/technology/website-development':
      content = <WebsiteDevPage />;
      break;
    case 'services/technology/software-development':
      content = <SoftwareDevPage />;
      break;
    case 'services/technology/mobile-app-development':
      content = <MobileAppDevPage />;
      break;
    case 'services/technology/cloud-ai':
      content = <CloudAiPage />;
      break;
    case 'services/technology/digital-marketing':
      content = <DigitalMarketingPage />;
      break;
    default: {
      if (subPath.startsWith('services/')) {
        const slug = subPath.slice('services/'.length);
        if (getServiceData(slug)) {
          content = <DynamicServicePage params={{ slug }} />;
        }
      } else if (subPath.startsWith('products/')) {
        const id = subPath.slice('products/'.length);
        if ((PRODUCT_IDS as readonly string[]).includes(id)) {
          content = <ProductDetailsPage params={{ id }} />;
        }
      } else if (subPath.startsWith('projects/')) {
        const id = subPath.slice('projects/'.length);
        if ((PROJECT_IDS as readonly string[]).includes(id)) {
          content = <ProjectDetailsPage params={{ id }} />;
        }
      } else if (subPath.startsWith('blogs/')) {
        const slug = subPath.slice('blogs/'.length);
        if (blogContent[slug]) {
          content = <BlogPostPage params={{ slug }} />;
        }
      }
      break;
    }
  }

  if (!content) {
    notFound();
  }

  return (
    <>
      <LocalizedClientSync lang={lang} />
      {content}
    </>
  );
}
