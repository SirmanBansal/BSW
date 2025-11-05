// Below are built-in components that are available in the app, it's recommended to keep them as is
import { BYOCWrapper, NextjsContentSdkComponent, FEaaSWrapper } from '@sitecore-content-sdk/nextjs';
import { Form } from '@sitecore-content-sdk/nextjs';
// end of built-in components

// Components imported from the app itself
import * as VideoPlayer from 'src/components/VideoPlayer';
import * as TrendingArticles from 'src/components/TrendingArticles';
import * as TopicList from 'src/components/TopicList';
import * as ThemeSelector from 'src/components/ThemeSelector';
import * as SubSiteMegaNav from 'src/components/SubSiteMegaNav';
import * as SocialShare from 'src/components/SocialShare';
import * as SocialLinks from 'src/components/SocialLinks';
import * as RelatedArticles from 'src/components/RelatedArticles';
import * as ProviderLocation from 'src/components/ProviderLocation';
import * as ProviderInsurance from 'src/components/ProviderInsurance';
import * as ProviderBiography from 'src/components/ProviderBiography';
import * as ProviderBanner from 'src/components/ProviderBanner';
import * as PlaceholderCard from 'src/components/PlaceholderCard';
import * as PersonaCards from 'src/components/PersonaCards';
import * as PageTitleBanner from 'src/components/PageTitleBanner';
import * as NotificationBanner from 'src/components/NotificationBanner';
import * as NavTabs from 'src/components/NavTabs';
import * as NavTab from 'src/components/NavTab';
import * as NavigatorModal from 'src/components/NavigatorModal';
import * as MoreTopicsToExplore from 'src/components/MoreTopicsToExplore';
import * as Modal from 'src/components/Modal';
import * as MidPageBanner from 'src/components/MidPageBanner';
import * as MegaNavLinkList from 'src/components/MegaNavLinkList';
import * as MegaNavItem from 'src/components/MegaNavItem';
import * as MegaNav from 'src/components/MegaNav';
import * as MedicalReview from 'src/components/MedicalReview';
import * as InteractiveCard from 'src/components/InteractiveCard';
import * as IconizedLinkList from 'src/components/IconizedLinkList';
import * as FeaturedArticles from 'src/components/FeaturedArticles';
import * as CustomHTML from 'src/components/CustomHTML';
import * as CustomFields from 'src/components/CustomFields';
import * as CTAButton from 'src/components/CTAButton';
import * as ContentSection from 'src/components/ContentSection';
import * as ContentCard from 'src/components/ContentCard';
import * as CategoryListing from 'src/components/CategoryListing';
import * as CategoryArticles from 'src/components/CategoryArticles';
import * as CarouselSlide from 'src/components/CarouselSlide';
import * as Carousel from 'src/components/Carousel';
import * as Breadcrumb from 'src/components/Breadcrumb';
import * as AuthorInformation from 'src/components/AuthorInformation';
import * as ArticleHeader from 'src/components/ArticleHeader';
import * as ArticleDate from 'src/components/ArticleDate';
import * as AdditionalRelatedArticles from 'src/components/AdditionalRelatedArticles';
import * as Accordion from 'src/components/Accordion';
import * as Title from 'src/components/sxa/Title';
import * as RowSplitter from 'src/components/sxa/RowSplitter';
import * as RichText from 'src/components/sxa/RichText';
import * as Promo from 'src/components/sxa/Promo';
import * as PartialDesignDynamicPlaceholder from 'src/components/sxa/PartialDesignDynamicPlaceholder';
import * as PageContent from 'src/components/sxa/PageContent';
import * as Navigation from 'src/components/sxa/Navigation';
import * as LinkList from 'src/components/sxa/LinkList';
import * as Image from 'src/components/sxa/Image';
import * as ContentBlock from 'src/components/sxa/ContentBlock';
import * as Container from 'src/components/sxa/Container';
import * as ColumnSplitter from 'src/components/sxa/ColumnSplitter';
import * as ProviderListingResults from 'src/components/ProviderListingResults/ProviderListingResults';
import * as ProviderFiltersPanel from 'src/components/ProviderListingResults/ProviderFiltersPanel';
import * as MoreFiltersModal from 'src/components/ProviderListingResults/MoreFiltersModal';
import * as LocationAutocomplete from 'src/components/ProviderListingResults/LocationAutocomplete';
import * as InsuranceAutocomplete from 'src/components/ProviderListingResults/InsuranceAutocomplete';
import * as queries from 'src/components/ProviderListingResults/graphql/queries';
import * as LocalizedTabSwitcher from 'src/components/LocalizedTabSwitcher/LocalizedTabSwitcher';


// Components must be registered within the map to match the string key with component name in Sitecore
export const componentMap = new Map<string, NextjsContentSdkComponent>([
  ['BYOCWrapper', BYOCWrapper],
  ['FEaaSWrapper', FEaaSWrapper],
  ['Form', Form],
  ['VideoPlayer', VideoPlayer],
  ['TrendingArticles', TrendingArticles],
  ['TopicList', TopicList],
  ['ThemeSelector', ThemeSelector],
  ['SubSiteMegaNav', SubSiteMegaNav],
  ['SocialShare', SocialShare],
  ['SocialLinks', SocialLinks],
  ['RelatedArticles', RelatedArticles],
  ['ProviderLocation', ProviderLocation],
  ['ProviderInsurance', ProviderInsurance],
  ['ProviderBiography', ProviderBiography],
  ['ProviderBanner', ProviderBanner],
  ['PlaceholderCard', PlaceholderCard],
  ['PersonaCards', PersonaCards],
  ['PageTitleBanner', PageTitleBanner],
  ['NotificationBanner', NotificationBanner],
  ['NavTabs', NavTabs],
  ['NavTab', NavTab],
  ['NavigatorModal', NavigatorModal],
  ['MoreTopicsToExplore', MoreTopicsToExplore],
  ['Modal', Modal],
  ['MidPageBanner', MidPageBanner],
  ['MegaNavLinkList', MegaNavLinkList],
  ['MegaNavItem', MegaNavItem],
  ['MegaNav', MegaNav],
  ['MedicalReview', MedicalReview],
  ['InteractiveCard', InteractiveCard],
  ['IconizedLinkList', IconizedLinkList],
  ['FeaturedArticles', FeaturedArticles],
  ['CustomHTML', CustomHTML],
  ['CustomFields', CustomFields],
  ['CTAButton', CTAButton],
  ['ContentSection', ContentSection],
  ['ContentCard', ContentCard],
  ['CategoryListing', CategoryListing],
  ['CategoryArticles', CategoryArticles],
  ['CarouselSlide', CarouselSlide],
  ['Carousel', Carousel],
  ['Breadcrumb', Breadcrumb],
  ['AuthorInformation', AuthorInformation],
  ['ArticleHeader', ArticleHeader],
  ['ArticleDate', ArticleDate],
  ['AdditionalRelatedArticles', AdditionalRelatedArticles],
  ['Accordion', Accordion],
  ['Title', Title],
  ['RowSplitter', RowSplitter],
  ['RichText', RichText],
  ['Promo', Promo],
  ['PartialDesignDynamicPlaceholder', PartialDesignDynamicPlaceholder],
  ['PageContent', PageContent],
  ['Navigation', Navigation],
  ['LinkList', LinkList],
  ['Image', Image],
  ['ContentBlock', ContentBlock],
  ['Container', Container],
  ['ColumnSplitter', ColumnSplitter],
  ['ProviderListingResults', ProviderListingResults],
  ['ProviderFiltersPanel', ProviderFiltersPanel],
  ['MoreFiltersModal', MoreFiltersModal],
  ['LocationAutocomplete', LocationAutocomplete],
  ['InsuranceAutocomplete', InsuranceAutocomplete],
  ['queries', queries],
  ['LocalizedTabSwitcher', LocalizedTabSwitcher],
]);

export default componentMap;
