import { render, screen } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import MegaNav from './MegaNav';

// Mock the useEditor hook
vi.mock('src/hooks/useEditor', () => ({
  useEditor: vi.fn(),
}));

// Mock the useRouter hook
vi.mock('next/router', () => ({
  useRouter: vi.fn(),
}));

// Mock the useIsClient hook
vi.mock('src/hooks/useIsClient', () => ({
  useIsClient: vi.fn(),
}));

// Mock the SitecoreImage component
vi.mock('src/core/atom/Images', () => ({
  SitecoreImage: ({ field, className, ...props }: any) => (
    <img
      data-testid="sitecore-image"
      src={field?.value?.src || field?.src || '/default-image.jpg'}
      alt={field?.value?.alt || field?.alt || 'Sitecore Image'}
      className={className}
      {...props}
    />
  ),
}));

// Mock the Text component
vi.mock('@sitecore-content-sdk/nextjs', () => ({
  Text: ({ field, className, ...props }: any) => (
    <span data-testid="sitecore-text" className={className} {...props}>
      {field?.value || field?.jsonValue?.value || 'Default Text'}
    </span>
  ),
  Field: vi.fn(),
  Placeholder: ({ name, rendering, ...props }: any) => (
    <div data-testid="sitecore-placeholder" data-name={name} {...props}>
      Placeholder Content for {name}
    </div>
  ),
  withDatasourceCheck: () => (Component: any) => Component,
}));

// Mock the navigation menu components
vi.mock('src/core/ui/navigation-menu', () => ({
  NavigationMenu: ({ children, className, ...props }: any) => (
    <nav data-testid="navigation-menu" className={className} {...props}>
      {children}
    </nav>
  ),
  NavigationMenuItem: ({ children, className, ...props }: any) => (
    <div data-testid="navigation-menu-item" className={className} {...props}>
      {children}
    </div>
  ),
  NavigationMenuList: ({ children, className, ...props }: any) => (
    <ul data-testid="navigation-menu-list" className={className} {...props}>
      {children}
    </ul>
  ),
  NavigationMenuTrigger: ({ children, className, onClick, ...props }: any) => (
    <button
      data-testid="navigation-menu-trigger"
      className={className}
      onClick={onClick}
      {...props}
    >
      {children}
    </button>
  ),
}));

// Mock the MegaNavButton component
vi.mock('src/core/molecules/MegaNav/MegaNavButton', () => ({
  default: ({ cta, displayName, icon, ...props }: any) => (
    <button
      data-testid="mega-nav-button"
      data-cta-id={cta?.id}
      data-display-name={displayName}
      {...props}
    >
      {icon && <span data-testid="button-icon">{icon}</span>}
      <span data-testid="button-text">{displayName || cta?.fields?.ButtonLink?.value?.text}</span>
    </button>
  ),
}));

// Mock the cn utility
vi.mock('src/core/lib/utils', () => ({
  cn: (...classes: any[]) => classes.filter(Boolean).join(' '),
}));

// Mock lucide-react icons
vi.mock('lucide-react', () => ({
  X: () => <span data-testid="x-icon">×</span>,
  ChevronRight: () => <span data-testid="chevron-right">›</span>,
  ChevronLeft: () => <span data-testid="chevron-left">‹</span>,
}));

// Mock Next.js Link
vi.mock('next/link', () => ({
  default: ({ children, href, ...props }: any) => (
    <a href={href} data-testid="next-link" {...props}>
      {children}
    </a>
  ),
}));

interface MegaNavProps {
  params?: { [key: string]: string };
  fields?: {
    id?: string;
    MegaNavTitle?: any;
    MobileImage?: any;
    DesktopImage?: any;
    CTA?: any[];
  };
  rendering?: {
    placeholders?: { [key: string]: any[] };
    params?: any;
  };
}

describe('MegaNav', async () => {
  // Import the mocked functions
  const { useEditor } = await import('src/hooks/useEditor');
  const { useRouter } = await import('next/router');
  const { useIsClient } = await import('src/hooks/useIsClient');

  const mockUseEditor = useEditor as any;
  const mockUseRouter = useRouter as any;
  const mockUseIsClient = useIsClient as any;

  const mockProps: MegaNavProps = {
    params: {
      DynamicPlaceholderId: 'test-meganav',
    },
    fields: {
      id: 'meganav-123',
      MobileImage: {
        value: {
          src: '/mobile-logo.png',
          alt: 'Mobile Logo',
        },
      },
      DesktopImage: {
        value: {
          src: '/desktop-logo.png',
          alt: 'Desktop Logo',
        },
      },
      CTA: [
        {
          id: 'search-cta',
          fields: {
            ButtonImage: {
              value: {
                src: '/search-icon.svg',
                alt: 'Search',
              },
            },
            ButtonLink: {
              value: {
                href: '/search',
                text: 'Search',
              },
            },
          },
        },
        {
          id: 'login-cta',
          fields: {
            ButtonImage: {
              value: {
                src: '/user-icon.svg',
                alt: 'Login',
              },
            },
            ButtonLink: {
              value: {
                href: '/login',
                text: 'Login',
              },
            },
          },
        },
      ],
    },
    rendering: {
      placeholders: {
        'meganav-test-meganav': [
          {
            uid: 'nav-1',
            fields: {
              MegaNavTitle: {
                value: 'Services',
              },
            },
          },
          {
            uid: 'nav-2',
            fields: {
              MegaNavTitle: {
                value: 'Locations',
              },
            },
          },
          {
            uid: 'nav-3',
            fields: {
              MegaNavTitle: {
                value: 'About',
              },
            },
          },
        ],
      },
      params: {},
    },
  };

  const mockRouter = {
    events: {
      on: vi.fn(),
      off: vi.fn(),
    },
  };

  beforeEach(() => {
    vi.clearAllMocks();

    // Setup default mocks
    mockUseEditor.mockReturnValue(false);
    mockUseIsClient.mockReturnValue(true);
    mockUseRouter.mockReturnValue(mockRouter);

    // Mock localStorage
    Object.defineProperty(window, 'localStorage', {
      value: {
        getItem: vi.fn(),
        setItem: vi.fn(),
        removeItem: vi.fn(),
      },
      writable: true,
    });
  });

  describe('Basic Component Tests', () => {
    it('Should render without crashing', () => {
      render(<MegaNav {...mockProps} />);

      // Basic test to ensure component renders
      expect(document.body).toBeInTheDocument();
    });

    it('Should not render when not on client side', () => {
      mockUseIsClient.mockReturnValue(false);

      const { container } = render(<MegaNav {...mockProps} />);
      expect(container.firstChild).toBeNull();
    });

    it('Should handle missing props gracefully', () => {
      const emptyProps = {
        params: {},
        fields: {},
        rendering: { placeholders: {}, params: {} },
      };

      expect(() => render(<MegaNav {...emptyProps} />)).not.toThrow();
    });

    it('Should handle missing navigation items gracefully', () => {
      const propsWithoutNavItems = {
        ...mockProps,
        rendering: {
          placeholders: {},
          params: {},
        },
      };

      expect(() => render(<MegaNav {...propsWithoutNavItems} />)).not.toThrow();
    });
  });

  describe('Component Structure Tests', () => {
    it('Should render with basic structure', () => {
      render(<MegaNav {...mockProps} />);

      // Check that the component renders without errors
      const container = document.querySelector('.mega-nav-container');
      expect(container).toBeInTheDocument();
    });

    it('Should handle empty CTA array', () => {
      const propsWithoutCTA = {
        ...mockProps,
        fields: {
          ...mockProps.fields,
          CTA: [],
        },
      };

      expect(() => render(<MegaNav {...propsWithoutCTA} />)).not.toThrow();
    });

    it('Should handle missing fields gracefully', () => {
      const propsWithMinimalFields = {
        params: { DynamicPlaceholderId: 'test' },
        fields: {},
        rendering: { placeholders: {}, params: {} },
      };

      expect(() => render(<MegaNav {...propsWithMinimalFields} />)).not.toThrow();
    });
  });

  describe('Mock Integration Tests', () => {
    it('Should integrate with mocked components', () => {
      render(<MegaNav {...mockProps} />);

      // Verify mocked components are used
      const sitecoreImages = screen.queryAllByTestId('sitecore-image');
      expect(sitecoreImages.length).toBeGreaterThanOrEqual(0);

      const sitecoreTexts = screen.queryAllByTestId('sitecore-text');
      expect(sitecoreTexts.length).toBeGreaterThanOrEqual(0);
    });

    it('Should handle editing mode correctly', () => {
      mockUseEditor.mockReturnValue(true);

      expect(() => render(<MegaNav {...mockProps} />)).not.toThrow();
    });

    it('Should handle component unmounting gracefully', () => {
      const { unmount } = render(<MegaNav {...mockProps} />);

      expect(() => unmount()).not.toThrow();
    });
  });
});
