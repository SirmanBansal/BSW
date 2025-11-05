import React from 'react';
import PathHalfWidthBanner from './PathHalfWidthBanner';

/**
 * Example usage of PathHalfWidthBanner component
 * This file demonstrates various configurations and use cases
 */

// Example 1: Full configuration with image
export const FullConfigurationExample = () => {
  const fields = {
    Image: {
      value: {
        src: '/images/medical-center-exterior.jpg',
        alt: 'Baylor Scott & White Medical Center exterior view',
        id: 'medical-center-image',
      },
    },
    Category: { value: 'Medical Center' },
    Title: { value: 'Baylor Scott & White Center for Cardiovascular Excellence' },
    IntroText: {
      value:
        'Leading cardiovascular care with state-of-the-art facilities, expert physicians, and comprehensive treatment options for heart and vascular conditions.',
    },
    LinkText: { value: 'View Location Details' },
    LinkUrl: {
      value: {
        href: '/locations/cardiovascular-center',
        text: '1234 Medical Plaza Drive, Dallas, TX 75201',
      },
    },
    CalltoActionLinkMain: {
      value: {
        href: '/appointments/cardiovascular',
        text: 'Schedule Consultation',
      },
    },
    CalltoActionLinkSecondary: {
      value: {
        href: '/services/cardiovascular',
        text: 'View Services',
      },
    },
  };

  const params = {
    GradientColor: 'BSW Blue' as const,
    PathWidth: 'Mid' as const,
  };

  return (
    <PathHalfWidthBanner
      fields={fields}
      params={params}
      rendering={{ componentName: 'PathHalfWidthBanner', params: {} }}
      headerTag="h1"
    />
  );
};

// Example 2: Without image (text-only layout)
export const TextOnlyExample = () => {
  const fields = {
    // No Image field - content will shift left to occupy full space
    Category: { value: 'Emergency Services' },
    Title: { value: '24/7 Emergency Care Available' },
    IntroText: {
      value:
        'Our emergency department is staffed around the clock with board-certified emergency physicians and trauma specialists ready to provide immediate care.',
    },
    CalltoActionLinkMain: {
      value: {
        href: '/emergency-services',
        text: 'Learn More',
      },
    },
    CalltoActionLinkSecondary: {
      value: {
        href: '/emergency-contact',
        text: 'Contact Us',
      },
    },
  };

  const params = {
    GradientColor: 'BSW Red' as const,
    PathWidth: 'High' as const,
  };

  return (
    <PathHalfWidthBanner
      fields={fields}
      params={params}
      rendering={{ componentName: 'PathHalfWidthBanner', params: {} }}
      headerTag="h1"
    />
  );
};

// Example 3: Minimal configuration
export const MinimalExample = () => {
  const fields = {
    Title: { value: "Women's Health Services" },
    IntroText: {
      value:
        "Comprehensive women's healthcare services from adolescence through menopause and beyond.",
    },
    CalltoActionLinkMain: {
      value: {
        href: '/womens-health-appointments',
        text: 'Schedule Appointment',
      },
    },
    CalltoActionLinkSecondary: {
      value: {
        href: '/womens-health-services',
        text: 'View Services',
      },
    },
  };

  const params = {
    GradientColor: 'BSW Purple' as const,
    PathWidth: 'Low' as const,
  };

  return (
    <PathHalfWidthBanner
      fields={fields}
      params={params}
      rendering={{ componentName: 'PathHalfWidthBanner', params: {} }}
      headerTag="h1"
    />
  );
};

// Example 4: With location link but no CTAs
export const LocationFocusedExample = () => {
  const fields = {
    Image: {
      value: {
        src: '/images/clinic-entrance.jpg',
        alt: 'BSW Clinic entrance with parking area',
        id: 'clinic-entrance-image',
      },
    },
    Category: { value: 'Primary Care Clinic' },
    Title: { value: 'BSW Family Medicine - Downtown Location' },
    IntroText: {
      value:
        'Convenient downtown location offering comprehensive family medicine services with easy parking and public transportation access.',
    },
    LinkText: { value: 'Get Directions' },
    LinkUrl: {
      value: {
        href: 'https://maps.google.com/?q=BSW+Family+Medicine+Downtown',
        text: '456 Main Street, Dallas, TX 75202',
      },
    },
    CalltoActionLinkMain: {
      value: {
        href: '/appointments/family-medicine',
        text: 'Book Appointment',
      },
    },
    CalltoActionLinkSecondary: {
      value: {
        href: '/services/family-medicine',
        text: 'Our Services',
      },
    },
  };

  const params = {
    GradientColor: 'BSW Green' as const,
    PathWidth: 'Mid' as const,
  };

  return (
    <PathHalfWidthBanner
      fields={fields}
      params={params}
      rendering={{ componentName: 'PathHalfWidthBanner', params: {} }}
      headerTag="h1"
    />
  );
};

// Example 5: Random color configuration
export const RandomColorExample = () => {
  const fields = {
    Image: {
      value: {
        src: '/images/pediatric-ward.jpg',
        alt: 'Colorful pediatric ward with child-friendly decorations',
        id: 'pediatric-ward-image',
      },
    },
    Category: { value: 'Pediatric Care' },
    Title: { value: "Children's Health Center" },
    IntroText: {
      value:
        'Specialized pediatric care in a child-friendly environment designed to make healthcare visits comfortable and stress-free for young patients and their families.',
    },
    CalltoActionLinkMain: {
      value: {
        href: '/pediatric-appointments',
        text: 'Schedule Visit',
      },
    },
    CalltoActionLinkSecondary: {
      value: {
        href: '/pediatric-services',
        text: 'View Services',
      },
    },
  };

  const params = {
    GradientColor: 'random' as const, // Will randomly select a BSW brand color
    PathWidth: 'High' as const,
  };

  return (
    <PathHalfWidthBanner
      fields={fields}
      params={params}
      rendering={{ componentName: 'PathHalfWidthBanner', params: {} }}
      headerTag="h1"
    />
  );
};

// Example usage in a page component
export const ExamplePageUsage = () => {
  return (
    <div>
      <h2>PathHalfWidth Banner Examples</h2>

      <section style={{ marginBottom: '2rem' }}>
        <h3>Full Configuration with Image</h3>
        <FullConfigurationExample />
      </section>

      <section style={{ marginBottom: '2rem' }}>
        <h3>Text-Only Layout (No Image)</h3>
        <TextOnlyExample />
      </section>

      <section style={{ marginBottom: '2rem' }}>
        <h3>Minimal Configuration</h3>
        <MinimalExample />
      </section>

      <section style={{ marginBottom: '2rem' }}>
        <h3>Location-Focused Example</h3>
        <LocationFocusedExample />
      </section>

      <section style={{ marginBottom: '2rem' }}>
        <h3>Random Color Configuration</h3>
        <RandomColorExample />
      </section>
    </div>
  );
};

export default ExamplePageUsage;
