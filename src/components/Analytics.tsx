'use client';

import { useEffect } from 'react';
import posthog from 'posthog-js';

const key = process.env.NEXT_PUBLIC_POSTHOG_KEY;

// The PostHog cookie is shared with app.vanyshr.com, so app URLs (with IDs) can show up here.
function scrub(props: Record<string, unknown>) {
  for (const [name, value] of Object.entries(props)) {
    if (typeof value === 'string' && /url|pathname|referrer/i.test(name)) {
      props[name] = value
        .split(/[?#]/)[0]
        .replace(/\/(welcome|pre-profile|finding-your-data|invite\/loading)\/[^/]+/, '/$1/:id')
        .replace(/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/gi, ':id');
    } else if (value && typeof value === 'object') {
      scrub(value as Record<string, unknown>);
    }
  }
}

// Error messages and stack frames are free text, so mask anything that looks personal.
function scrubError(node: object) {
  for (const [name, value] of Object.entries(node)) {
    if (typeof value === 'string') {
      (node as Record<string, unknown>)[name] = value
        .replace(/[?#][\w%.\[\]-]+=[^\s'"]*/g, '')
        .replace(/[\w.+-]+(@|%40)[\w-]+(\.[\w-]+)+/gi, ':email')
        .replace(/eyJ[\w-]+\.[\w-]+\.[\w-]+/g, ':token')
        .replace(/\/(welcome|pre-profile|finding-your-data|invite\/loading)\/[^/\s'"]+/g, '/$1/:id')
        .replace(/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/gi, ':id')
        .replace(/(\+1[ .-]?)?\(?\b\d{3}\)?[ .-]?\d{3}[ .-]?\d{4}\b/g, ':phone');
    } else if (value && typeof value === 'object') {
      scrubError(value);
    }
  }
}

export default function Analytics() {
  useEffect(() => {
    if (!key) return;
    posthog.init(key, {
      api_host: 'https://us.i.posthog.com',
      disable_session_recording: true,
      capture_exceptions: true,
      advanced_disable_flags: true,
      disable_capture_url_hashes: true,
      mask_personal_data_properties: true,
      custom_personal_data_properties: ['email', 'profile_id', 'token', 'code', 'next'],
      before_send: (event) => {
        if (event) {
          scrub(event.properties);
          const errors = event.properties.$exception_list;
          if (errors) scrubError(errors);
          if (event.$set) scrub(event.$set);
          if (event.$set_once) scrub(event.$set_once);
        }
        return event;
      },
    });

    const onClick = (e: MouseEvent) => {
      const link = (e.target as Element).closest('a[href="https://app.vanyshr.com/self-scan"]');
      if (!link) return;
      posthog.capture('quickscan_cta_clicked', { label: link.textContent?.trim() });
    };
    document.addEventListener('click', onClick, true);
    return () => document.removeEventListener('click', onClick, true);
  }, []);

  return null;
}
