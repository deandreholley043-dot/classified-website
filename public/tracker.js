// Postithere Analytics Tracker - Lightweight (~2KB minified)
// Tracks: page views, clicks, scroll depth, time on page, referrer, device info
(function() {
  'use strict';
  
  var PT = window.PT = window.PT || {};
  var config = {
    endpoint: '/api/track',
    sessionKey: 'pt_sid',
    visitorKey: 'pt_vid',
    sessionTimeout: 30 * 60 * 1000, // 30 minutes
    scrollThresholds: [25, 50, 75, 100],
    debounceMs: 100
  };
  
  // Generate unique ID
  function uid() {
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function(c) {
      var r = Math.random() * 16 | 0;
      return (c === 'x' ? r : (r & 0x3 | 0x8)).toString(16);
    });
  }
  
  // Get or create visitor ID
  function getVisitorId() {
    var vid = localStorage.getItem(config.visitorKey);
    if (!vid) {
      vid = uid();
      localStorage.setItem(config.visitorKey, vid);
    }
    return vid;
  }
  
  // Get or create session ID
  function getSessionId() {
    var data = sessionStorage.getItem(config.sessionKey);
    var now = Date.now();
    if (data) {
      var parsed = JSON.parse(data);
      if (now - parsed.ts < config.sessionTimeout) {
        parsed.ts = now;
        sessionStorage.setItem(config.sessionKey, JSON.stringify(parsed));
        return parsed.sid;
      }
    }
    var sid = uid();
    sessionStorage.setItem(config.sessionKey, JSON.stringify({ sid: sid, ts: now }));
    return sid;
  }
  
  // Get device info
  function getDeviceInfo() {
    var ua = navigator.userAgent;
    var mobile = /Mobile|Android|iPhone|iPad/.test(ua);
    var browser = 'Unknown';
    if (ua.indexOf('Chrome') > -1) browser = 'Chrome';
    else if (ua.indexOf('Safari') > -1) browser = 'Safari';
    else if (ua.indexOf('Firefox') > -1) browser = 'Firefox';
    else if (ua.indexOf('Edge') > -1) browser = 'Edge';
    
    var os = 'Unknown';
    if (ua.indexOf('Windows') > -1) os = 'Windows';
    else if (ua.indexOf('Mac') > -1) os = 'macOS';
    else if (ua.indexOf('Linux') > -1) os = 'Linux';
    else if (ua.indexOf('Android') > -1) os = 'Android';
    else if (ua.indexOf('iPhone') > -1 || ua.indexOf('iPad') > -1) os = 'iOS';
    
    return {
      type: mobile ? 'mobile' : 'desktop',
      browser: browser,
      os: os,
      screen: window.screen.width + 'x' + window.screen.height,
      language: navigator.language || 'en'
    };
  }
  
  // Send event to server
  function track(eventType, data) {
    var payload = {
      event: eventType,
      vid: getVisitorId(),
      sid: getSessionId(),
      url: window.location.href,
      path: window.location.pathname,
      title: document.title,
      referrer: document.referrer || null,
      ts: Date.now(),
      device: getDeviceInfo(),
      data: data || {}
    };
    
    // Use sendBeacon for reliability, fallback to fetch
    var body = JSON.stringify(payload);
    if (navigator.sendBeacon) {
      navigator.sendBeacon(config.endpoint, body);
    } else {
      fetch(config.endpoint, {
        method: 'POST',
        body: body,
        headers: { 'Content-Type': 'application/json' },
        keepalive: true
      }).catch(function() {});
    }
  }
  
  // Track page view
  function trackPageView() {
    track('page_view', {
      entry: !sessionStorage.getItem('pt_entry'),
    });
    if (!sessionStorage.getItem('pt_entry')) {
      sessionStorage.setItem('pt_entry', window.location.pathname);
    }
  }
  
  // Track scroll depth
  var scrolledThresholds = {};
  function trackScroll() {
    var scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    var docHeight = Math.max(
      document.body.scrollHeight,
      document.documentElement.scrollHeight
    ) - window.innerHeight;
    var scrollPercent = docHeight > 0 ? Math.round((scrollTop / docHeight) * 100) : 0;
    
    config.scrollThresholds.forEach(function(threshold) {
      if (scrollPercent >= threshold && !scrolledThresholds[threshold]) {
        scrolledThresholds[threshold] = true;
        track('scroll_depth', { depth: threshold });
      }
    });
  }
  
  // Track time on page
  var pageStartTime = Date.now();
  function trackTimeOnPage() {
    var timeSpent = Math.round((Date.now() - pageStartTime) / 1000);
    track('time_on_page', { seconds: timeSpent });
  }
  
  // Track clicks with data attributes
  function trackClicks(e) {
    var target = e.target.closest('[data-track]');
    if (target) {
      var trackData = target.getAttribute('data-track');
      var trackValue = target.getAttribute('data-track-value') || '';
      track('click', { 
        action: trackData, 
        value: trackValue,
        text: target.innerText?.substring(0, 50) || ''
      });
    }
    
    // Track contact/phone/website clicks
    var link = e.target.closest('a');
    if (link) {
      var href = link.getAttribute('href') || '';
      if (href.startsWith('tel:')) {
        track('phone_click', { phone: href.replace('tel:', '') });
      } else if (href.startsWith('mailto:')) {
        track('contact_click', { email: href.replace('mailto:', '') });
      } else if (href.startsWith('http') && !href.includes(window.location.hostname)) {
        track('website_click', { url: href });
      }
    }
  }
  
  // Debounce helper
  function debounce(fn, ms) {
    var timer;
    return function() {
      clearTimeout(timer);
      timer = setTimeout(fn, ms);
    };
  }
  
  // Initialize tracking
  function init() {
    trackPageView();
    
    // Scroll tracking (debounced)
    window.addEventListener('scroll', debounce(trackScroll, config.debounceMs), { passive: true });
    
    // Click tracking
    document.addEventListener('click', trackClicks, true);
    
    // Track time on page when leaving
    window.addEventListener('beforeunload', trackTimeOnPage);
    window.addEventListener('pagehide', trackTimeOnPage);
    
    // Track visibility changes
    document.addEventListener('visibilitychange', function() {
      if (document.visibilityState === 'hidden') {
        trackTimeOnPage();
      }
    });
  }
  
  // Public API
  PT.track = track;
  PT.init = init;
  
  // Auto-init when DOM ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
