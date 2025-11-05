import { JSX, useRef, useState } from 'react';
import { ComponentRendering, Placeholder, useSitecore } from '@sitecore-content-sdk/nextjs';
import { HeroCarouselProps } from 'src/core/molecules/HeroCarousel/HeroCarousel.type';
import Slider from 'react-slick';
import SlickArrowButton from 'src/core/atom/SlickArrowButton';
import { cn } from 'src/core/lib/utils';
interface InnerSlider {
  state: {
    slidesToShow: number;
  };
}
export const Default = (props: HeroCarouselProps): JSX.Element => {
  const { page } = useSitecore();
  const sliderRef = useRef<Slider>(null);
  const carouselPhKey = `carouselslides-{*}`;
  const [currentSlide, setCurrentSlide] = useState(0);
  const [currentSlidesToShow, setCurrentSlidesToShow] = useState(
    Number(props?.params?.SlidesToShow) || 1
  );
  const slides = props.rendering.placeholders?.[carouselPhKey] || [];
  const numberOfSlides = Number(props?.params?.SlidesToShow) || 1;
  const slidesToScroll = Number(props?.params?.SlidesToScroll) || 1;
  const enableCenterZoom = props?.params?.EnableCenterZoom === '1';
  const arrowPosition = props?.params?.ArrowPosition; // For now, hardcoded
  const hideDots = props?.params?.HideDots === '1';
  const loop = props?.params?.Loop === '1';
  const isFirstSlide = currentSlide === 0;
  const isLastSlide = currentSlide >= slides.length - currentSlidesToShow;

  const settings = {
    dots: !hideDots,
    infinite: enableCenterZoom ? true : loop,
    speed: 500,
    slidesToShow: numberOfSlides,
    slidesToScroll: slidesToScroll,
    fade: false,
    centerMode: enableCenterZoom,
    centerPadding: '0px',
    initialSlide: 0,
    arrows: arrowPosition !== 'Bottom', // ✅ disable built-in arrows
    nextArrow: (
      <SlickArrowButton direction="right" disabled={!enableCenterZoom && !loop && isLastSlide} />
    ),
    prevArrow: (
      <SlickArrowButton direction="left" disabled={!enableCenterZoom && !loop && isFirstSlide} />
    ),

    swipe: true,
    swipeToSlide: true,
    touchMove: true,
    touchThreshold: 10,
    draggable: true,
    edgeFriction: 0.35,
    useCSS: true,
    useTransform: true,
    cssEase: 'cubic-bezier(0.4, 0, 0.2, 1)',
    lazyLoad: 'progressive' as const,
    waitForAnimate: false,

    beforeChange: (_current: number, next: number) => setCurrentSlide(next),
    afterChange: () => {
      const slider = sliderRef.current;
      if (slider && (slider as Slider).innerSlider) {
        const inner: InnerSlider = (slider as unknown as InnerSlider & Slider)
          .innerSlider as InnerSlider;
        const actualSlidesToShow = inner.state.slidesToShow || numberOfSlides;
        setCurrentSlidesToShow(actualSlidesToShow);
      }
    },
    responsive: [
      {
        breakpoint: 640,
        settings: { slidesToShow: 1 },
      },
    ],
  };

  return (
    <div className="bsw-container py-10">
      <div
        className={`${props?.params?.Styles} carouselComponent relative 
        [&_.slick-dots]:bottom-[15px] [&_.slick-dots]:left-0 [&_.slick-dots]:flex [&_.slick-dots]:justify-center [&_.slick-dots]:gap-2 
        [&_.slick-dots_li_button]:w-4 [&_.slick-dots_li_button]:h-4 [&_.slick-dots_li_button]:rounded-full 
        [&_.slick-dots_li_button]:bg-gray-300 [&_.slick-dots_li_button]:border-0 
        [&_.slick-dots_li_button]:transition-colors [&_.slick-dots_li_button]:duration-200 
        [&_.slick-dots_li_button:before]:hidden 
        [&_.slick-dots_li.slick-active_button]:bg-yellow-400 
        ${enableCenterZoom ? 'zoom-effect' : ''}`}
      >
        <Slider className={cn('pb-[48px] sm:p-[48px]')} ref={sliderRef} {...settings}>
          {slides?.map((slide: ComponentRendering, idx: number) => (
            <div className={'p-2'} key={slide.uid || idx}>
              <Placeholder
                name={`carouselcontent-${props.params.DynamicPlaceholderId}`}
                rendering={{
                  ...props.rendering,
                  placeholders: {
                    [`carouselcontent-${props.params.DynamicPlaceholderId}`]: [slide],
                  },
                }}
              />
            </div>
          ))}
        </Slider>

        {arrowPosition === 'Bottom' && (
          <div className="hidden sm:flex justify-center items-center gap-4 ">
            <SlickArrowButton
              direction="left"
              onClick={() => sliderRef.current?.slickPrev()}
              disabled={!enableCenterZoom && !loop && isFirstSlide}
              isAbsolute={false} // inline positioning for bottom
            />
            <SlickArrowButton
              direction="right"
              onClick={() => sliderRef.current?.slickNext()}
              disabled={!enableCenterZoom && !loop && isLastSlide}
              isAbsolute={false} // inline positioning for bottom
            />
          </div>
        )}

        {page.mode.isEditing && <Placeholder name={carouselPhKey} rendering={props.rendering} />}
      </div>
    </div>
  );
};
