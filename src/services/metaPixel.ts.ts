import ReactPixel from 'react-facebook-pixel';

const pixelId = '1319198623350865';

export const initMetaPixel = () => {
  ReactPixel.init(pixelId);
  ReactPixel.pageView();
};

export const trackEvent = (event: string, data?: object) => {
  ReactPixel.track(event, data);
};