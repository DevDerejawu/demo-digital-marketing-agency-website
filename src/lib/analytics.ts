import ReactGA from 'react-ga4';

// Initialize GA4
export function initGA(measurementId: string) {
  if (!measurementId) {
    console.warn('GA4 Measurement ID not found');
    return;
  }
  ReactGA.initialize(measurementId);
}

// Send page view
export function sendPageView(path: string) {
  ReactGA.send({ hitType: 'pageview', page: path });
}

// Send custom event
export function sendEvent(category: string, action: string, label?: string, value?: number) {
  ReactGA.event({
    category,
    action,
    label,
    value,
  });
}